
"use client"

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Wallet, PieChart, Target, Bot } from 'lucide-react';
import { AppLogo } from '@/components/app-logo';
import { placeholderImages } from '@/lib/placeholder-images';
import { useAuth } from '@/context/auth-context';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

const features = [
  {
    icon: <Wallet className="h-8 w-8 text-primary" />,
    title: 'Track Everything',
    description: 'Effortlessly log your income and expenses to see where your money goes.',
  },
  {
    icon: <PieChart className="h-8 w-8 text-primary" />,
    title: 'Smart Budgeting',
    description: 'Create monthly budgets for different categories and stay on track.',
  },
  {
    icon: <Target className="h-8 w-8 text-primary" />,
    title: 'Set & Crush Goals',
    description: 'Define your financial goals and monitor your progress towards achieving them.',
  },
  {
    icon: <Bot className="h-8 w-8 text-primary" />,
    title: 'AI-Powered Insights',
    description: 'Get personalized recommendations to improve your financial habits.',
  },
];

export default function LandingPage() {
  const heroImage = placeholderImages.find(p => p.id === 'hero');
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      router.push('/dashboard');
    }
  }, [user, isLoading, router]);

  if (isLoading || (!isLoading && user)) {
    return (
        <div className="flex h-screen items-center justify-center">
            <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-primary"></div>
        </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <header className="container mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <AppLogo />
        <nav className="flex items-center gap-4">
          <Button variant="ghost" asChild>
            <Link href="/login">Log In</Link>
          </Button>
          <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
            <Link href="/signup">Get Started Free</Link>
          </Button>
        </nav>
      </header>

      <main className="flex-grow">
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 text-center">
          <div className="max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-6xl font-bold text-foreground tracking-tighter">
              Master Your Money, Effortlessly
            </h1>
            <p className="mt-6 text-lg md:text-xl text-muted-foreground">
              FinanceFlow is the all-in-one app to track spending, create budgets, and achieve your financial goals with the power of AI.
            </p>
            <div className="mt-8 flex justify-center gap-4">
              <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                <Link href="/signup">Sign Up for Free</Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#features">Learn More</Link>
              </Button>
            </div>
          </div>
        </section>

        {heroImage && (
          <section className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="relative aspect-[16/9] md:aspect-[2/1] lg:aspect-[2.4/1] w-full max-w-6xl mx-auto rounded-xl shadow-2xl overflow-hidden -mb-16 md:-mb-24 z-10">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                data-ai-hint={heroImage.imageHint}
                priority
              />
               <div className="absolute inset-0 bg-gradient-to-t from-background/50 to-transparent" />
            </div>
          </section>
        )}

        <section id="features" className="bg-secondary pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                All The Tools You Need
              </h2>
              <p className="mt-4 text-muted-foreground">
                From tracking every penny to getting smart insights, FinanceFlow provides a complete toolkit for your financial journey.
              </p>
            </div>
            <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center">
                  <CardHeader className="items-center">
                    <div className="bg-secondary rounded-full p-3">
                      {feature.icon}
                    </div>
                    <CardTitle className="mt-4">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="text-3xl md:text-4xl font-bold text-foreground">Ready to take control?</h2>
                    <p className="mt-4 text-lg text-muted-foreground">Start your journey to financial freedom today. It's free to get started.</p>
                    <div className="mt-8">
                        <Button size="lg" asChild className="bg-primary hover:bg-primary/90 text-primary-foreground">
                            <Link href="/signup">Create Your Account</Link>
                        </Button>
                    </div>
                </div>
            </div>
        </section>
      </main>

      <footer className="bg-secondary">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row justify-between items-center">
          <AppLogo />
          <p className="text-sm text-muted-foreground mt-4 sm:mt-0">
            © {new Date().getFullYear()} FinanceFlow. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
