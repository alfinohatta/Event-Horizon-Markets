'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { Wand2, Bot, Zap, TrendingUp, BrainCircuit } from 'lucide-react';
import type { z } from 'zod';

import { analysisSchema } from '@/lib/schemas';
import { handleAnalysis, type FormState } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

type AnalysisFormValues = z.infer<typeof analysisSchema>;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full bg-accent hover:bg-accent/90">
      {pending ? (
        <>
          <Bot className="mr-2 h-4 w-4 animate-spin" />
          Generating...
        </>
      ) : (
        <>
          <Wand2 className="mr-2 h-4 w-4" />
          Generate Analysis
        </>
      )}
    </Button>
  );
}

export default function PredictiveAnalysisTool() {
  const { toast } = useToast();
  const [state, formAction] = useFormState<FormState, FormData>(handleAnalysis, {
    success: false,
    message: '',
    data: null,
  });

  const form = useForm<AnalysisFormValues>({
    resolver: zodResolver(analysisSchema),
    defaultValues: {
      eventDescription: '',
      historicalData: '',
      currentTrends: '',
      expertOpinions: '',
    },
  });

  useEffect(() => {
    if (state.message && !state.success) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description: state.message,
      });
    }
    if (state.success) {
      form.reset();
    }
  }, [state, toast, form]);

  return (
    <div className="grid gap-8 md:grid-cols-2">
      <Form {...form}>
        <form action={form.handleSubmit(data => formAction(new FormData(document.getElementById('analysis-form') as HTMLFormElement)))} id="analysis-form" className="space-y-4">
          <FormField
            control={form.control}
            name="eventDescription"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Event Description</FormLabel>
                <FormControl>
                  <Input placeholder="e.g., 'Will the Fed raise interest rates in the next meeting?'" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="historicalData"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Historical Data</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., 'In the last 5 meetings, rates were held steady 4 times and raised once...'" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="currentTrends"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Current Trends</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., 'Recent inflation reports are higher than expected...'" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="expertOpinions"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Expert Opinions</FormLabel>
                <FormControl>
                  <Textarea placeholder="e.g., 'Analysts from Major Bank A predict a 70% chance of a rate hike...'" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <SubmitButton />
        </form>
      </Form>
      <div className="space-y-6">
        <h3 className="text-lg font-semibold">AI Generated Analysis</h3>
        {state.data ? (
          <Card className="bg-secondary">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                        <Zap className="h-6 w-6"/>
                    </div>
                    <div>
                        <CardTitle>Analysis Result</CardTitle>
                        <CardDescription>Confidence: {state.data.confidenceLevel}</CardDescription>
                    </div>
                </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2"><BrainCircuit className="h-4 w-4"/> Analysis</h4>
                <p className="text-sm text-muted-foreground">{state.data.analysis}</p>
              </div>
              <div>
                <h4 className="font-semibold mb-2 flex items-center gap-2"><TrendingUp className="h-4 w-4"/> Key Factors</h4>
                <p className="text-sm text-muted-foreground">{state.data.keyFactors}</p>
              </div>
            </CardContent>
          </Card>
        ) : (
          <Card className="flex items-center justify-center h-full border-dashed">
            <div className="text-center text-muted-foreground p-8">
              <Bot className="mx-auto h-12 w-12 mb-4" />
              <p>Your analysis results will appear here once generated.</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  );
}
