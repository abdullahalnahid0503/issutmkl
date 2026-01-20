import { useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, ArrowRight, Check, FileText, Camera, GraduationCap,
  BookOpen, Clock, CreditCard, FileSignature, AlertCircle, X,
  ChevronDown, ChevronUp, Loader2, CheckCircle2, HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Checkbox } from '@/components/ui/checkbox';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { toast } from 'sonner';
import UTMLogo from '@/components/UTMLogo';
import FileUploadZone from '@/components/FileUploadZone';
import { MobileStepIndicator, Step } from '@/components/StepIndicator';
import { 
  mockStudent, 
  getBaseChecklistItems, 
  getResearchChecklistItems, 
  getTaughtChecklistItems,
  getDeferChecklistItems,
  getFeeChecklistItems,
  importantNotes 
} from '@/lib/mockData';
import { ProgramType, DeferType, ChecklistItem, UploadedFile } from '@/types/application';
import { cn } from '@/lib/utils';

const STEPS = [
  { id: 'profile', title: 'Profile', icon: FileText },
  { id: 'universal', title: 'Documents', icon: Camera },
  { id: 'program', title: 'Program', icon: GraduationCap },
  { id: 'fees', title: 'Fees', icon: CreditCard },
  { id: 'agreement', title: 'Agreement', icon: FileSignature },
  { id: 'review', title: 'Review', icon: Check },
];

export const ApplicationWizard = () => {
  const navigate = useNavigate();
  const student = mockStudent;
  
  const [currentStep, setCurrentStep] = useState(0);
  const [programType, setProgramType] = useState<ProgramType>(student.programType);
  const [deferType, setDeferType] = useState<DeferType>('previous');
  const [isPhD, setIsPhD] = useState(student.isPhD);
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, UploadedFile[]>>({});
  const [agreementChecked, setAgreementChecked] = useState<Record<number, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Record<string, boolean>>({});

  const steps: Step[] = STEPS.map((step, index) => ({
    id: step.id,
    title: step.title,
    completed: index < currentStep,
    current: index === currentStep,
  }));

  const progress = ((currentStep) / (STEPS.length - 1)) * 100;

  const handleFilesChange = useCallback((category: string, files: UploadedFile[]) => {
    setUploadedFiles(prev => ({ ...prev, [category]: files }));
  }, []);

  const toggleExpanded = (id: string) => {
    setExpandedItems(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const getChecklistForProgram = (): ChecklistItem[] => {
    const baseItems = getBaseChecklistItems();
    let programItems: ChecklistItem[] = [];

    switch (programType) {
      case 'research':
        programItems = getResearchChecklistItems(isPhD);
        break;
      case 'taught':
        programItems = getTaughtChecklistItems();
        break;
      case 'defer':
        programItems = getDeferChecklistItems(deferType, isPhD);
        break;
    }

    return [...baseItems, ...programItems, ...getFeeChecklistItems()];
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0: return true; // Profile is pre-filled
      case 1: // Universal docs
        const universalFiles = (uploadedFiles['passport'] || []).length > 0 &&
                              (uploadedFiles['photo'] || []).length > 0 &&
                              (uploadedFiles['verification_letter'] || []).length > 0;
        return true; // For demo, allow proceeding
      case 2: return true; // Program docs - flexible for demo
      case 3: return true; // Fees
      case 4: // Agreement
        return importantNotes.every((_, i) => agreementChecked[i]);
      default: return true;
    }
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsSubmitting(false);
    toast.success('Application submitted successfully!');
    navigate('/dashboard');
  };

  const renderStepContent = () => {
    switch (currentStep) {
      case 0: // Profile
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-muted-foreground text-sm">Full Name</Label>
                <div className="p-3 bg-secondary rounded-lg font-medium">{student.name}</div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground text-sm">Passport Number</Label>
                <div className="p-3 bg-secondary rounded-lg font-mono font-medium">{student.passportNumber}</div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground text-sm">Phone Number</Label>
                <div className="p-3 bg-secondary rounded-lg">{student.phoneNumber}</div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground text-sm">Email</Label>
                <div className="p-3 bg-secondary rounded-lg">{student.email}</div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground text-sm">Faculty</Label>
                <div className="p-3 bg-secondary rounded-lg">{student.faculty}</div>
              </div>
              <div className="space-y-2">
                <Label className="text-muted-foreground text-sm">Student ID</Label>
                <div className="p-3 bg-secondary rounded-lg font-mono">{student.id}</div>
              </div>
            </div>

            <div className="border-t pt-6 space-y-4">
              <h3 className="font-semibold">Select Your Program Type</h3>
              <RadioGroup
                value={programType}
                onValueChange={(v) => setProgramType(v as ProgramType)}
                className="grid grid-cols-1 sm:grid-cols-3 gap-3"
              >
                {[
                  { value: 'research', label: 'Research Student', desc: 'PhD/Masters by Research' },
                  { value: 'taught', label: 'Taught Course', desc: 'Coursework Program' },
                  { value: 'defer', label: 'Defer Studies', desc: 'Deferring this semester' },
                ].map((option) => (
                  <Label
                    key={option.value}
                    htmlFor={option.value}
                    className={cn(
                      "flex flex-col p-4 rounded-lg border-2 cursor-pointer transition-all",
                      programType === option.value
                        ? "border-primary bg-primary/5"
                        : "border-border hover:border-primary/50"
                    )}
                  >
                    <RadioGroupItem value={option.value} id={option.value} className="sr-only" />
                    <span className="font-medium">{option.label}</span>
                    <span className="text-sm text-muted-foreground">{option.desc}</span>
                  </Label>
                ))}
              </RadioGroup>

              {(programType === 'research' || programType === 'defer') && (
                <div className="flex items-center gap-3 p-4 bg-secondary rounded-lg">
                  <Checkbox
                    id="isPhD"
                    checked={isPhD}
                    onCheckedChange={(c) => setIsPhD(!!c)}
                  />
                  <Label htmlFor="isPhD" className="cursor-pointer">
                    I am a <span className="font-semibold">PhD student</span>
                  </Label>
                </div>
              )}

              {programType === 'defer' && (
                <div className="space-y-3">
                  <Label className="text-sm font-medium">Deferment Period</Label>
                  <RadioGroup
                    value={deferType}
                    onValueChange={(v) => setDeferType(v as DeferType)}
                    className="grid grid-cols-2 gap-3"
                  >
                    <Label
                      htmlFor="defer-prev"
                      className={cn(
                        "flex flex-col p-4 rounded-lg border-2 cursor-pointer transition-all",
                        deferType === 'previous'
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <RadioGroupItem value="previous" id="defer-prev" className="sr-only" />
                      <span className="font-medium">Previous Semester</span>
                      <span className="text-sm text-muted-foreground">Deferred last semester</span>
                    </Label>
                    <Label
                      htmlFor="defer-curr"
                      className={cn(
                        "flex flex-col p-4 rounded-lg border-2 cursor-pointer transition-all",
                        deferType === 'current'
                          ? "border-primary bg-primary/5"
                          : "border-border hover:border-primary/50"
                      )}
                    >
                      <RadioGroupItem value="current" id="defer-curr" className="sr-only" />
                      <span className="font-medium">Current Semester</span>
                      <span className="text-sm text-muted-foreground">Deferring now</span>
                    </Label>
                  </RadioGroup>
                </div>
              )}
            </div>
          </div>
        );

      case 1: // Universal Documents
        return (
          <div className="space-y-6 animate-fade-in">
            <div className="p-4 bg-primary/5 rounded-lg border border-primary/20">
              <div className="flex items-start gap-3">
                <HelpCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                <p className="text-sm text-muted-foreground">
                  These documents are required for all applicants. Ensure your passport has more than 7 empty pages and 18+ months validity.
                </p>
              </div>
            </div>

            {getBaseChecklistItems().map((item) => (
              <Card key={item.id} variant="default">
                <button
                  onClick={() => toggleExpanded(item.id)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-secondary/50 transition-colors rounded-t-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center",
                      (uploadedFiles[item.id] || []).length > 0
                        ? "bg-success text-success-foreground"
                        : "bg-secondary text-muted-foreground"
                    )}>
                      {(uploadedFiles[item.id] || []).length > 0 ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <FileText className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{item.title}</p>
                      <p className="text-sm text-muted-foreground">{item.notes || ''}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {(uploadedFiles[item.id] || []).length > 0 && (
                      <Badge variant="success">{(uploadedFiles[item.id] || []).length} files</Badge>
                    )}
                    {expandedItems[item.id] ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </button>
                {expandedItems[item.id] && (
                  <CardContent className="pt-0 pb-4">
                    <div className="pt-4 border-t">
                      <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                      <FileUploadZone
                        title={`Upload ${item.title}`}
                        description="PDF, JPG, or PNG files"
                        category={item.id}
                        files={uploadedFiles[item.id] || []}
                        onFilesChange={(files) => handleFilesChange(item.id, files)}
                      />
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        );

      case 2: // Program-specific Documents
        const programItems = programType === 'research' 
          ? getResearchChecklistItems(isPhD)
          : programType === 'taught'
          ? getTaughtChecklistItems()
          : getDeferChecklistItems(deferType, isPhD);

        return (
          <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-2 mb-4">
              <Badge variant="gold">
                {programType === 'research' ? 'Research' : programType === 'taught' ? 'Taught Course' : 'Deferment'}
              </Badge>
              {isPhD && <Badge variant="secondary">PhD</Badge>}
            </div>

            {programItems.map((item) => (
              <Card key={item.id} variant="default">
                <button
                  onClick={() => toggleExpanded(item.id)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-secondary/50 transition-colors rounded-t-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center",
                      (uploadedFiles[item.id] || []).length > 0
                        ? "bg-success text-success-foreground"
                        : "bg-secondary text-muted-foreground"
                    )}>
                      {(uploadedFiles[item.id] || []).length > 0 ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <FileText className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{item.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {(uploadedFiles[item.id] || []).length > 0 && (
                      <Badge variant="success">{(uploadedFiles[item.id] || []).length} files</Badge>
                    )}
                    {expandedItems[item.id] ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </button>
                {expandedItems[item.id] && (
                  <CardContent className="pt-0 pb-4">
                    <div className="pt-4 border-t">
                      <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                      <FileUploadZone
                        title={`Upload ${item.title}`}
                        description="PDF, JPG, or PNG files"
                        category={item.id}
                        files={uploadedFiles[item.id] || []}
                        onFilesChange={(files) => handleFilesChange(item.id, files)}
                      />
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        );

      case 3: // Fees
        const feeItems = getFeeChecklistItems();
        return (
          <div className="space-y-6 animate-fade-in">
            <Card variant="bordered" className="border-warning bg-warning/5">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                  <div className="text-sm">
                    <p className="font-medium text-warning-foreground">Payment Instructions</p>
                    <p className="text-muted-foreground mt-1">
                      Admin fees (RM30) via <a href="https://payhub.utm.my" target="_blank" rel="noopener" className="text-primary underline">payhub.utm.my</a>. 
                      Email receipt to isckl@utm.my. Visa fees will be invoiced separately.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {feeItems.map((item) => (
              <Card key={item.id} variant="default">
                <button
                  onClick={() => toggleExpanded(item.id)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-secondary/50 transition-colors rounded-t-xl"
                >
                  <div className="flex items-center gap-3">
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center",
                      (uploadedFiles[item.id] || []).length > 0
                        ? "bg-success text-success-foreground"
                        : "bg-secondary text-muted-foreground"
                    )}>
                      {(uploadedFiles[item.id] || []).length > 0 ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <CreditCard className="w-4 h-4" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{item.title}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    {(uploadedFiles[item.id] || []).length > 0 && (
                      <Badge variant="success">{(uploadedFiles[item.id] || []).length} files</Badge>
                    )}
                    {expandedItems[item.id] ? (
                      <ChevronUp className="w-5 h-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-muted-foreground" />
                    )}
                  </div>
                </button>
                {expandedItems[item.id] && (
                  <CardContent className="pt-0 pb-4">
                    <div className="pt-4 border-t">
                      <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                      <FileUploadZone
                        title={`Upload ${item.title}`}
                        description="PDF, JPG, or PNG files"
                        category={item.id}
                        files={uploadedFiles[item.id] || []}
                        onFilesChange={(files) => handleFilesChange(item.id, files)}
                      />
                    </div>
                  </CardContent>
                )}
              </Card>
            ))}
          </div>
        );

      case 4: // Agreement
        return (
          <div className="space-y-6 animate-fade-in">
            <Card variant="bordered" className="border-destructive/30 bg-destructive/5">
              <CardHeader className="pb-2">
                <CardTitle className="text-lg flex items-center gap-2">
                  <AlertCircle className="w-5 h-5 text-destructive" />
                  Important Notes - Please Read Carefully
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {importantNotes.map((note, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <Checkbox
                      id={`note-${index}`}
                      checked={agreementChecked[index] || false}
                      onCheckedChange={(c) => setAgreementChecked(prev => ({ ...prev, [index]: !!c }))}
                    />
                    <Label htmlFor={`note-${index}`} className="text-sm cursor-pointer leading-relaxed">
                      {note}
                    </Label>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card variant="elevated">
              <CardContent className="p-6 text-center">
                <FileSignature className="w-12 h-12 mx-auto text-primary mb-4" />
                <h3 className="font-semibold text-lg mb-2">Electronic Signature</h3>
                <p className="text-sm text-muted-foreground mb-4">
                  By proceeding, you confirm that all information provided is accurate and you agree to the terms above.
                </p>
                <div className="p-4 bg-secondary rounded-lg">
                  <p className="font-serif text-xl">{student.name}</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    {new Date().toLocaleDateString('en-MY', { 
                      day: 'numeric', 
                      month: 'long', 
                      year: 'numeric' 
                    })}
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      case 5: // Review
        const allItems = getChecklistForProgram();
        const uploadedCount = Object.values(uploadedFiles).filter(f => f.length > 0).length;
        
        return (
          <div className="space-y-6 animate-fade-in">
            <Card variant="elevated" className="overflow-hidden">
              <div className="gradient-hero p-6 text-primary-foreground">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="w-10 h-10" />
                  <div>
                    <h3 className="font-serif text-xl font-bold">Ready to Submit</h3>
                    <p className="text-primary-foreground/80">Review your application before submitting</p>
                  </div>
                </div>
              </div>
              <CardContent className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <p className="text-3xl font-bold text-primary">{uploadedCount}</p>
                    <p className="text-sm text-muted-foreground">Documents Uploaded</p>
                  </div>
                  <div className="text-center p-4 bg-secondary rounded-lg">
                    <p className="text-3xl font-bold text-success">{allItems.length}</p>
                    <p className="text-sm text-muted-foreground">Required Items</p>
                  </div>
                </div>

                <div className="border-t pt-4 space-y-3">
                  <h4 className="font-medium">Application Summary</h4>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div>
                      <p className="text-muted-foreground">Name</p>
                      <p className="font-medium">{student.name}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Passport</p>
                      <p className="font-medium font-mono">{student.passportNumber}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Program Type</p>
                      <p className="font-medium capitalize">{programType}</p>
                    </div>
                    <div>
                      <p className="text-muted-foreground">Student Type</p>
                      <p className="font-medium">{isPhD ? 'PhD' : 'Masters'}</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button 
              variant="gold" 
              size="xl" 
              className="w-full"
              onClick={handleSubmit}
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  Submitting Application...
                </>
              ) : (
                <>
                  Submit Application
                  <Check className="w-5 h-5" />
                </>
              )}
            </Button>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={() => navigate('/dashboard')}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="hidden sm:block">
              <UTMLogo />
            </div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 text-sm">
              <span className="text-muted-foreground">Step {currentStep + 1} of {STEPS.length}</span>
              <span className="font-medium">{STEPS[currentStep].title}</span>
            </div>
            <Button variant="ghost" size="sm" onClick={() => navigate('/dashboard')}>
              <X className="w-4 h-4 mr-2" />
              Exit
            </Button>
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="border-b bg-card">
        <div className="container mx-auto px-4 py-4">
          <div className="md:hidden">
            <MobileStepIndicator steps={steps} />
          </div>
          <div className="hidden md:block">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">Application Progress</span>
              <span className="text-sm text-muted-foreground">{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} variant="gold" />
            <div className="flex justify-between mt-3">
              {STEPS.map((step, index) => {
                const Icon = step.icon;
                const isCompleted = index < currentStep;
                const isCurrent = index === currentStep;
                
                return (
                  <button
                    key={step.id}
                    onClick={() => index <= currentStep && setCurrentStep(index)}
                    disabled={index > currentStep}
                    className={cn(
                      "flex items-center gap-2 text-sm transition-colors",
                      isCompleted && "text-success cursor-pointer",
                      isCurrent && "text-primary font-medium",
                      !isCompleted && !isCurrent && "text-muted-foreground cursor-not-allowed"
                    )}
                  >
                    <div className={cn(
                      "w-8 h-8 rounded-full flex items-center justify-center border-2 transition-all",
                      isCompleted && "bg-success border-success text-success-foreground",
                      isCurrent && "border-primary bg-primary/10 text-primary",
                      !isCompleted && !isCurrent && "border-muted-foreground/30"
                    )}>
                      {isCompleted ? <Check className="w-4 h-4" /> : <Icon className="w-4 h-4" />}
                    </div>
                    <span className="hidden lg:inline">{step.title}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-3xl">
        <div className="mb-6">
          <h1 className="font-serif text-2xl md:text-3xl font-bold">{STEPS[currentStep].title}</h1>
          <p className="text-muted-foreground mt-1">
            {currentStep === 0 && 'Verify your personal information'}
            {currentStep === 1 && 'Upload required universal documents'}
            {currentStep === 2 && 'Upload program-specific documents'}
            {currentStep === 3 && 'Submit payment receipts'}
            {currentStep === 4 && 'Read and accept terms'}
            {currentStep === 5 && 'Review and submit your application'}
          </p>
        </div>

        {renderStepContent()}

        {/* Navigation */}
        {currentStep < 5 && (
          <div className="flex items-center justify-between mt-8 pt-6 border-t">
            <Button
              variant="outline"
              onClick={handleBack}
              disabled={currentStep === 0}
              className="gap-2"
            >
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
            <Button
              variant="hero"
              onClick={handleNext}
              disabled={!canProceed()}
              className="gap-2"
            >
              {currentStep === 4 ? 'Review Application' : 'Continue'}
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        )}
      </main>
    </div>
  );
};

export default ApplicationWizard;
