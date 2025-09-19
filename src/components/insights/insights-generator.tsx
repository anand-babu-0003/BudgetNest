'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';
import { getPersonalizedInsights } from '@/lib/actions';
import { useToast } from '@/hooks/use-toast';
import Image from 'next/image';
import { placeholderImages } from '@/lib/placeholder-images';

export function InsightsGenerator() {
  const [insights, setInsights] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  const insightImage = placeholderImages.find(p => p.id === 'insights');

  const handleGenerate = async () => {
    setIsLoading(true);
    setInsights(null);
    try {
      const result = await getPersonalizedInsights();
      if (result.insights) {
        setInsights(result.insights);
      } else {
        toast({
          variant: 'destructive',
          title: 'Error',
          description: result.error || 'Failed to generate insights.',
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'An unexpected error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card className="min-h-[400px] flex flex-col">
      <CardHeader>
        <CardTitle>Your Personal Finance Report</CardTitle>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col items-center justify-center text-center">
        {!insights && !isLoading && (
          <div className="space-y-4">
             {insightImage && <div className="relative w-48 h-48 mx-auto">
              <Image
                src={insightImage.imageUrl}
                alt={insightImage.description}
                fill
                className="object-contain"
                data-ai-hint={insightImage.imageHint}
              />
            </div>}
            <p className="text-muted-foreground">Click the button to generate your personalized financial insights.</p>
            <Button onClick={handleGenerate}>
              <Sparkles className="mr-2 h-4 w-4" />
              Generate My Insights
            </Button>
          </div>
        )}

        {isLoading && (
          <div className="space-y-4">
            <Loader2 className="h-12 w-12 animate-spin text-primary" />
            <p className="text-muted-foreground">Analyzing your data...</p>
          </div>
        )}
        
        {insights && !isLoading && (
          <div className="text-left w-full prose prose-sm max-w-none">
            <div dangerouslySetInnerHTML={{ __html: insights.replace(/\n/g, '<br />') }} />
            <Button onClick={handleGenerate} className="mt-6">
              <Sparkles className="mr-2 h-4 w-4" />
              Regenerate Insights
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
