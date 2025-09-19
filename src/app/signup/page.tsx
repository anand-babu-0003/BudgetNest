
"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { AppLogo } from '@/components/app-logo';
import { auth } from '@/lib/firebase';
import { GoogleAuthProvider, signInWithPopup, RecaptchaVerifier, signInWithPhoneNumber, ConfirmationResult } from 'firebase/auth';
import { useToast } from '@/hooks/use-toast';
import { useState, useRef, useEffect } from 'react';
import { Loader2 } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { countries } from '@/lib/countries';

export default function SignupPage() {
  const router = useRouter();
  const { toast } = useToast();
  const [isLoading, setIsLoading] = useState(false);
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isPhoneLoading, setIsPhoneLoading] = useState(false);
  
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [otp, setOtp] = useState('');
  const [confirmationResult, setConfirmationResult] = useState<ConfirmationResult | null>(null);
  const recaptchaContainerRef = useRef<HTMLDivElement>(null);
  const recaptchaVerifierRef = useRef<RecaptchaVerifier | null>(null);

  const setupRecaptcha = () => {
    if (recaptchaContainerRef.current) {
      if (recaptchaVerifierRef.current) {
        recaptchaVerifierRef.current.clear();
      }
      const verifier = new RecaptchaVerifier(auth, recaptchaContainerRef.current, {
        'size': 'invisible',
        'callback': () => {
          // reCAPTCHA solved
        }
      });
      recaptchaVerifierRef.current = verifier;
    }
  };

  useEffect(() => {
    setupRecaptcha();
  }, []);

  const handleGoogleSignUp = async () => {
    setIsGoogleLoading(true);
    setIsLoading(true);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push('/dashboard');
    } catch (error: any) {
      if (error.code !== 'auth/popup-closed-by-user') {
        console.error("Error signing up with Google: ", error);
        toast({
          variant: "destructive",
          title: "Sign-up Failed",
          description: "Could not sign you up with Google. Please try again.",
        });
      }
    } finally {
        setIsGoogleLoading(false);
        setIsLoading(false);
    }
  };

  const handlePhoneSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsPhoneLoading(true);
    setIsLoading(true);
    if (!recaptchaVerifierRef.current) {
        toast({ variant: 'destructive', title: "reCAPTCHA not ready" });
        setIsPhoneLoading(false);
        setIsLoading(false);
        return;
    }
    try {
        const fullPhoneNumber = `${countryCode}${phone}`;
        const result = await signInWithPhoneNumber(auth, fullPhoneNumber, recaptchaVerifierRef.current);
        setConfirmationResult(result);
        toast({ title: 'OTP Sent', description: 'Please check your phone for the verification code.' });
    } catch (error) {
        console.error("Error sending OTP: ", error);
        toast({
            variant: "destructive",
            title: "Sign-up Failed",
            description: "Could not send OTP. Please check the phone number and try again.",
        });
        setupRecaptcha(); // Reset reCAPTCHA
    } finally {
        setIsPhoneLoading(false);
        setIsLoading(false);
    }
  };

  const handleOtpSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!confirmationResult) return;
    
    setIsLoading(true);
    try {
        await confirmationResult.confirm(otp);
        router.push('/dashboard');
    } catch (error) {
        console.error("Error verifying OTP: ", error);
        toast({
            variant: "destructive",
            title: "Verification Failed",
            description: "The OTP is incorrect. Please try again.",
        });
    } finally {
      setIsLoading(false);
    }
  };
  
  const resetPhoneSignUp = () => {
    setConfirmationResult(null);
    setPhone('');
    setOtp('');
    setupRecaptcha();
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-secondary">
      <Card className="mx-auto max-w-sm w-full">
        <CardHeader className="space-y-2 text-center">
          <AppLogo className="justify-center mb-4" />
          <CardTitle className="text-2xl">Create an account</CardTitle>
          <CardDescription>Get started with FinanceFlow today</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid gap-4">
            <Button onClick={handleGoogleSignUp} disabled={isLoading} className="w-full">
              {isGoogleLoading ? (
                <Loader2 className="animate-spin" />
              ) : (
                <>
                  <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                    <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 126 23.4 172.9 61.9l-76.2 64.5c-20.3-19.2-46.7-31-76.1-31-59.4 0-107.8 48.4-107.8 108s48.4 108 107.8 108c63.8 0 102.3-46.4 105.8-69.6H248v-85.3h236.1c2.3 12.7 3.9 26.9 3.9 41.4z"></path>
                  </svg>
                  Sign up with Google
                </>
              )}
            </Button>
            <div className="relative">
                <div className="absolute inset-0 flex items-center">
                    <span className="w-full border-t" />
                </div>
                <div className="relative flex justify-center text-xs uppercase">
                    <span className="bg-background px-2 text-muted-foreground">Or continue with</span>
                </div>
            </div>
            {!confirmationResult ? (
                <form onSubmit={handlePhoneSignUp} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="flex gap-2">
                           <Select value={`${countries.find(c => c.dial_code === countryCode)?.name}-${countryCode}`} onValueChange={(value) => setCountryCode(value.split('-')[1])}>
                             <SelectTrigger className="w-[100px]">
                                <SelectValue placeholder="Code" />
                             </SelectTrigger>
                             <SelectContent>
                                {countries.map((country) => (
                                    <SelectItem key={`${country.name}-${country.dial_code}`} value={`${country.name}-${country.dial_code}`}>{country.dial_code}</SelectItem>
                                ))}
                             </SelectContent>
                           </Select>
                           <Input 
                                id="phone" 
                                type="tel"
                                placeholder="555-555-5555"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                required
                            />
                        </div>
                    </div>
                    <Button type="submit" disabled={isLoading} className="w-full">
                        {isPhoneLoading ? <Loader2 className="animate-spin" /> : "Sign up with Phone"}
                    </Button>
                </form>
            ) : (
                <form onSubmit={handleOtpSubmit} className="space-y-4">
                     <div className="space-y-2">
                        <Label htmlFor="otp">Verification Code</Label>
                        <Input 
                            id="otp" 
                            type="text"
                            placeholder="Enter the 6-digit code"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            required
                        />
                    </div>
                    <Button type="submit" disabled={isLoading} className="w-full">
                         {isLoading ? <Loader2 className="animate-spin" /> : "Verify & Sign Up"}
                    </Button>
                     <Button variant="link" size="sm" className="w-full" onClick={resetPhoneSignUp}>
                        Use a different phone number
                    </Button>
                </form>
            )}
          </div>
           <div className="mt-4 text-center text-sm">
            Already have an account?{' '}
            <Link href="/login" className="underline">
              Log in
            </Link>
          </div>
        </CardContent>
      </Card>
      <div ref={recaptchaContainerRef}></div>
    </div>
  );
}
