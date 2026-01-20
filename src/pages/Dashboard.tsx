import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, Clock, FileText, AlertTriangle, CheckCircle2, 
  ChevronRight, LogOut, User, Bell, HelpCircle, FileWarning,
  Shield, Plane
} from 'lucide-react';
import { format, differenceInDays, addMonths } from 'date-fns';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from 'sonner';
import UTMLogo from '@/components/UTMLogo';
import { mockStudent, importantNotes } from '@/lib/mockData';

export const Dashboard = () => {
  const navigate = useNavigate();
  const student = mockStudent;
  
  const daysUntilExpiry = differenceInDays(student.studentPassExpiry, new Date());
  const isUrgent = daysUntilExpiry <= 45;
  const needsSpecialPass = daysUntilExpiry <= 45;
  const applicationProgress = 0; // Will be calculated based on submitted docs

  const handleLogout = () => {
    toast.success('Logged out successfully');
    navigate('/');
  };

  const getExpiryStatus = () => {
    if (daysUntilExpiry <= 30) return { color: 'destructive', text: 'Critical' };
    if (daysUntilExpiry <= 45) return { color: 'warning', text: 'Urgent' };
    if (daysUntilExpiry <= 90) return { color: 'default', text: 'Due Soon' };
    return { color: 'success', text: 'Valid' };
  };

  const expiryStatus = getExpiryStatus();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-card/95 backdrop-blur-sm shadow-sm">
        <div className="container mx-auto px-4 h-16 flex items-center justify-between">
          <UTMLogo />
          
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-destructive rounded-full" />
            </Button>
            <Button variant="ghost" size="icon">
              <HelpCircle className="w-5 h-5" />
            </Button>
            <div className="h-6 w-px bg-border" />
            <Button variant="ghost" size="sm" onClick={handleLogout} className="gap-2">
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Welcome Section */}
        <div className="mb-8 animate-fade-in">
          <h1 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
            Welcome back, {student.name.split(' ')[0]}
          </h1>
          <p className="text-muted-foreground">
            Manage your Student Pass renewal application
          </p>
        </div>

        {/* Urgent Warning Banner */}
        {isUrgent && (
          <Card variant="bordered" className="mb-6 border-warning bg-warning/5 animate-slide-up">
            <CardContent className="p-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-warning/20 flex items-center justify-center flex-shrink-0">
                <AlertTriangle className="w-5 h-5 text-warning" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-warning-foreground">Urgent Action Required</h3>
                <p className="text-sm text-muted-foreground mt-1">
                  Your visa expires in {daysUntilExpiry} days. Documents submitted less than 1.5 months from expiry require a Special Pass (RM153).
                </p>
              </div>
              <Button variant="gold" size="sm" onClick={() => navigate('/apply')}>
                Start Now
              </Button>
            </CardContent>
          </Card>
        )}

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Student ID Card */}
          <Card variant="elevated" className="animate-slide-up stagger-1">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <Badge variant="secondary">{student.id}</Badge>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">Full Name</p>
                <p className="font-semibold truncate">{student.name}</p>
              </div>
            </CardContent>
          </Card>

          {/* Passport Card */}
          <Card variant="elevated" className="animate-slide-up stagger-2">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">Passport Number</p>
                <p className="font-semibold font-mono">{student.passportNumber}</p>
              </div>
            </CardContent>
          </Card>

          {/* Expiry Card */}
          <Card variant="elevated" className="animate-slide-up stagger-3">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-primary" />
                </div>
                <Badge variant={expiryStatus.color as any}>{expiryStatus.text}</Badge>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">Pass Expires</p>
                <p className="font-semibold">{format(student.studentPassExpiry, 'dd MMM yyyy')}</p>
              </div>
            </CardContent>
          </Card>

          {/* Days Remaining Card */}
          <Card variant="elevated" className="animate-slide-up stagger-4">
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Clock className="w-5 h-5 text-primary" />
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm text-muted-foreground">Days Remaining</p>
                <p className={`text-2xl font-bold ${daysUntilExpiry <= 45 ? 'text-warning' : daysUntilExpiry <= 30 ? 'text-destructive' : 'text-foreground'}`}>
                  {daysUntilExpiry}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Application Card */}
          <div className="lg:col-span-2 space-y-6">
            <Card variant="elevated" className="animate-slide-up stagger-5">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Renewal Application</CardTitle>
                    <CardDescription className="mt-1">
                      Submit your student pass renewal documents
                    </CardDescription>
                  </div>
                  <Badge variant="outline" className="text-xs">
                    {student.programType === 'research' ? 'Research Student' : 'Taught Course'}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium">Application Progress</span>
                      <span className="text-sm text-muted-foreground">{applicationProgress}%</span>
                    </div>
                    <Progress value={applicationProgress} variant="gold" />
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <FileText className="w-4 h-4" />
                      <span>0/8 Documents</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>0 Verified</span>
                    </div>
                  </div>

                  <Button 
                    variant="hero" 
                    size="lg" 
                    className="w-full mt-4"
                    onClick={() => navigate('/apply')}
                  >
                    {applicationProgress > 0 ? 'Continue Application' : 'Start Application'}
                    <ChevronRight className="w-5 h-5" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card variant="default" className="animate-slide-up stagger-5 hover:shadow-card-lg transition-shadow cursor-pointer group">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <FileText className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <p className="font-medium">View Checklist</p>
                    <p className="text-sm text-muted-foreground">Download PDF guide</p>
                  </div>
                </CardContent>
              </Card>

              <Card variant="default" className="animate-slide-up stagger-5 hover:shadow-card-lg transition-shadow cursor-pointer group">
                <CardContent className="p-5 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-secondary flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                    <HelpCircle className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div>
                    <p className="font-medium">Get Help</p>
                    <p className="text-sm text-muted-foreground">Chat with support</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Important Notes */}
            <Card variant="bordered" className="animate-slide-up stagger-4 border-primary/20">
              <CardHeader className="pb-3">
                <div className="flex items-center gap-2">
                  <FileWarning className="w-5 h-5 text-primary" />
                  <CardTitle className="text-lg">Important Notes</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                {importantNotes.slice(0, 4).map((note, index) => (
                  <div key={index} className="flex items-start gap-2 text-sm">
                    <span className="w-5 h-5 rounded-full bg-secondary text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                      {index + 1}
                    </span>
                    <p className="text-muted-foreground leading-relaxed">{note}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Travel Warning */}
            <Card className="animate-slide-up stagger-5 gradient-hero text-primary-foreground">
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-lg bg-primary-foreground/20 flex items-center justify-center flex-shrink-0">
                    <Plane className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold">Travel Advisory</p>
                    <p className="text-sm text-primary-foreground/80 mt-1">
                      Do NOT make travel plans until your application is fully approved.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Contact */}
            <Card variant="default" className="animate-slide-up stagger-5">
              <CardContent className="p-5 text-center">
                <p className="text-sm text-muted-foreground">Need assistance?</p>
                <p className="font-medium text-primary mt-1">isckl@utm.my</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
