import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff, Mail, Lock, User, Fingerprint, Loader2, Shield, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import UTMLogo from '@/components/UTMLogo';

export const LoginPage = () => {
  const navigate = useNavigate();
  const [step, setStep] = useState<'credentials' | 'otp' | 'biometric'>('credentials');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [credentials, setCredentials] = useState({
    studentId: '',
    password: '',
    passportNumber: '',
  });
  const [otp, setOtp] = useState('');
  const [countdown, setCountdown] = useState(0);

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000);
      return () => clearTimeout(timer);
    }
  }, [countdown]);

  const handleCredentialsSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!credentials.studentId || !credentials.password) {
      toast.error('Please fill in all required fields');
      return;
    }

    setIsLoading(true);
    
    // Simulate SSO verification
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    setIsLoading(false);
    setStep('otp');
    setCountdown(60);
    toast.success('Verification code sent to your email');
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Demo mode: accept any 6-digit code or "123456"
    if (otp.length !== 6) {
      toast.error('Please enter a valid 6-digit code (demo: use 123456)');
      return;
    }

    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    setIsLoading(false);
    setStep('biometric');
    toast.success('Code verified!');
  };

  const handleBiometricVerify = async () => {
    setIsLoading(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsLoading(false);
    
    toast.success('Authentication successful!');
    navigate('/dashboard');
  };

  const resendOtp = () => {
    setCountdown(60);
    toast.success('New verification code sent');
  };

  return (
    <div className="min-h-screen gradient-hero flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-accent rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-foreground rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="w-full max-w-md relative z-10">
        {/* Logo */}
        <div className="text-center mb-8 animate-fade-in">
          <div className="inline-flex items-center justify-center mb-4">
            <UTMLogo className="scale-125" />
          </div>
          <h1 className="font-serif text-2xl font-bold text-primary-foreground mt-4">
            Student Pass Renewal Portal
          </h1>
          <p className="text-primary-foreground/70 text-sm mt-2">
            Secure login for international students
          </p>
        </div>

        {/* Login Card */}
        <Card variant="elevated" className="animate-slide-up">
          <CardHeader className="text-center pb-2">
            <CardTitle className="text-xl">
              {step === 'credentials' && 'Sign In'}
              {step === 'otp' && 'Verify Email'}
              {step === 'biometric' && 'Biometric Verification'}
            </CardTitle>
            <CardDescription>
              {step === 'credentials' && 'Use your my.utm.my credentials'}
              {step === 'otp' && 'Enter the 6-digit code sent to your email'}
              {step === 'biometric' && 'Take a selfie to verify your identity'}
            </CardDescription>
          </CardHeader>

          <CardContent className="pt-4">
            {step === 'credentials' && (
              <form onSubmit={handleCredentialsSubmit} className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Student ID</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="e.g., A21CS1234"
                      value={credentials.studentId}
                      onChange={(e) => setCredentials({ ...credentials, studentId: e.target.value })}
                      className="pl-10"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Password</label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type={showPassword ? 'text' : 'password'}
                      placeholder="Enter your password"
                      value={credentials.password}
                      onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                      className="pl-10 pr-10"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Passport Number</label>
                  <div className="relative">
                    <Shield className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                    <Input
                      type="text"
                      placeholder="e.g., A12345678"
                      value={credentials.passportNumber}
                      onChange={(e) => setCredentials({ ...credentials, passportNumber: e.target.value.toUpperCase() })}
                      className="pl-10 uppercase"
                    />
                  </div>
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full mt-6" disabled={isLoading}>
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    <>
                      Continue
                    </>
                  )}
                </Button>
              </form>
            )}

            {step === 'otp' && (
              <form onSubmit={handleOtpSubmit} className="space-y-4">
                <div className="flex items-center gap-3 p-3 bg-secondary rounded-lg mb-4">
                  <Mail className="w-5 h-5 text-primary" />
                  <p className="text-sm text-foreground">
                    Code sent to <span className="font-medium">a***@graduate.utm.my</span>
                  </p>
                </div>

                <div className="p-3 bg-accent/10 border border-accent/30 rounded-lg mb-4">
                  <p className="text-sm text-foreground">
                    <span className="font-semibold text-accent">Demo Mode:</span> Enter <code className="bg-muted px-1 rounded font-mono">123456</code> as the OTP
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-foreground">Verification Code</label>
                  <Input
                    type="text"
                    placeholder="123456"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    className="text-center text-2xl tracking-[0.5em] font-mono"
                    maxLength={6}
                  />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <button
                    type="button"
                    onClick={() => setStep('credentials')}
                    className="text-primary hover:underline"
                  >
                    ← Back
                  </button>
                  {countdown > 0 ? (
                    <span className="text-muted-foreground">Resend in {countdown}s</span>
                  ) : (
                    <button type="button" onClick={resendOtp} className="text-primary hover:underline">
                      Resend code
                    </button>
                  )}
                </div>

                <Button type="submit" variant="hero" size="lg" className="w-full" disabled={isLoading || otp.length !== 6}>
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Verifying...
                    </>
                  ) : (
                    'Verify Code'
                  )}
                </Button>
              </form>
            )}

            {step === 'biometric' && (
              <div className="space-y-6 text-center">
                <div className="relative w-48 h-48 mx-auto">
                  <div className="absolute inset-0 rounded-full border-4 border-dashed border-primary/30 animate-spin" style={{ animationDuration: '10s' }} />
                  <div className="absolute inset-4 rounded-full bg-secondary flex items-center justify-center">
                    <Fingerprint className="w-20 h-20 text-primary animate-pulse" />
                  </div>
                </div>

                <div className="space-y-2">
                  <p className="font-medium">Face Verification Required</p>
                  <p className="text-sm text-muted-foreground">
                    Position your face within the frame to match your passport photo
                  </p>
                </div>

                <div className="flex items-start gap-2 p-3 bg-warning/10 rounded-lg text-left">
                  <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-warning-foreground">
                    Ensure good lighting and remove any glasses or face coverings
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={() => setStep('otp')}>
                    Back
                  </Button>
                  <Button variant="hero" className="flex-1" onClick={handleBiometricVerify} disabled={isLoading}>
                    {isLoading ? (
                      <>
                        <Loader2 className="w-4 h-4 animate-spin" />
                        Verifying...
                      </>
                    ) : (
                      'Start Verification'
                    )}
                  </Button>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Security Notice */}
        <div className="mt-6 text-center text-primary-foreground/60 text-xs animate-fade-in stagger-3">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Shield className="w-4 h-4" />
            <span>Secured with 256-bit encryption</span>
          </div>
          <p>This portal is exclusively for UTM International Students</p>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
