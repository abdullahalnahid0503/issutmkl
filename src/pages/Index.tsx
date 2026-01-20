import { useNavigate } from 'react-router-dom';
import { GraduationCap, Shield, Globe, Clock, ChevronRight, FileText, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import UTMLogo from '@/components/UTMLogo';

const Index = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Shield,
      title: 'Secure & Compliant',
      description: 'PDPA & GDPR compliant with 256-bit encryption',
    },
    {
      icon: FileText,
      title: 'Step-by-Step Guide',
      description: 'Follow the official 2024 renewal checklist',
    },
    {
      icon: Clock,
      title: 'Real-time Tracking',
      description: 'Monitor your application status anytime',
    },
    {
      icon: CheckCircle2,
      title: 'Document Validation',
      description: 'Instant verification of uploaded files',
    },
  ];

  return (
    <div className="min-h-screen gradient-hero relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-accent/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary-foreground/5 rounded-full blur-3xl translate-y-1/2 -translate-x-1/3" />
      </div>

      {/* Navigation */}
      <nav className="relative z-10 container mx-auto px-4 py-6 flex items-center justify-between">
        <UTMLogo />
        <div className="flex items-center gap-4">
          <Button variant="ghost" className="text-primary-foreground/80 hover:text-primary-foreground hover:bg-primary-foreground/10">
            Help
          </Button>
          <Button 
            variant="outline" 
            className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            onClick={() => navigate('/login')}
          >
            Sign In
          </Button>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 container mx-auto px-4 pt-12 pb-24">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-foreground/10 border border-primary-foreground/20 mb-8 animate-fade-in">
            <Globe className="w-4 h-4 text-accent" />
            <span className="text-sm text-primary-foreground/90">For UTM International Students Only</span>
          </div>

          {/* Headline */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary-foreground leading-tight animate-slide-up">
            Student Pass Renewal
            <span className="block text-gradient mt-2">Made Simple</span>
          </h1>

          <p className="text-lg md:text-xl text-primary-foreground/70 mt-6 max-w-2xl mx-auto animate-slide-up stagger-1">
            Submit your renewal application online with our secure, step-by-step portal. 
            Following the official 2024 checklist requirements.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10 animate-slide-up stagger-2">
            <Button 
              variant="gold" 
              size="xl"
              onClick={() => navigate('/login')}
              className="min-w-[200px]"
            >
              Start Application
              <ChevronRight className="w-5 h-5" />
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10"
            >
              View Checklist
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-12 text-primary-foreground/60 text-sm animate-fade-in stagger-3">
            <div className="flex items-center gap-2">
              <Shield className="w-4 h-4" />
              <span>256-bit Encrypted</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>PDPA Compliant</span>
            </div>
            <div className="flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              <span>Official UTM Portal</span>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-20 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={feature.title} 
              variant="glass"
              className="animate-slide-up bg-primary-foreground/5 border-primary-foreground/10 hover:bg-primary-foreground/10 transition-colors"
              style={{ animationDelay: `${0.3 + index * 0.1}s` }}
            >
              <CardContent className="p-6">
                <div className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-accent" />
                </div>
                <h3 className="font-semibold text-primary-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-primary-foreground/60">{feature.description}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Process Steps */}
        <div className="mt-24 max-w-3xl mx-auto animate-fade-in stagger-4">
          <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary-foreground text-center mb-12">
            How It Works
          </h2>
          <div className="relative">
            {/* Connection Line */}
            <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-primary-foreground/20 hidden md:block" />
            
            {[
              { step: 1, title: 'Sign In', desc: 'Use your my.utm.my credentials with MFA verification' },
              { step: 2, title: 'Upload Documents', desc: 'Follow the checklist to submit all required documents' },
              { step: 3, title: 'Pay Fees', desc: 'Complete admin fees via payhub.utm.my' },
              { step: 4, title: 'Track Status', desc: 'Monitor your application progress in real-time' },
            ].map((item, index) => (
              <div key={item.step} className="flex items-start gap-4 mb-8 last:mb-0 animate-slide-up" style={{ animationDelay: `${0.5 + index * 0.1}s` }}>
                <div className="w-12 h-12 rounded-full gradient-gold flex items-center justify-center text-accent-foreground font-bold flex-shrink-0 shadow-gold z-10">
                  {item.step}
                </div>
                <div className="pt-2">
                  <h3 className="font-semibold text-primary-foreground">{item.title}</h3>
                  <p className="text-primary-foreground/60 text-sm mt-1">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-primary-foreground/10 py-8">
        <div className="container mx-auto px-4 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © 2025 all rights reserved by{' '}
            <a 
              href="https://thelabthirteen.com/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-accent hover:text-accent/80 underline underline-offset-2 transition-colors"
            >
              The Lab Thirteen
            </a>
          </p>
          <p className="text-primary-foreground/50 text-xs mt-2">
            Contact: isckl@utm.my
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
