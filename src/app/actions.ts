'use server';

import { generateAnalysis, type GenerateAnalysisInput } from '@/ai/flows/generate-predictive-analysis';

export type FormState = {
    success: boolean;
    message: string;
    data?: {
        analysis: string;
        confidenceLevel: string;
        keyFactors: string;
    } | null;
}

export async function handleAnalysis(prevState: FormState, formData: FormData): Promise<FormState> {
    const input: GenerateAnalysisInput = {
        eventDescription: formData.get('eventDescription') as string,
        historicalData: formData.get('historicalData') as string,
        currentTrends: formData.get('currentTrends') as string,
        expertOpinions: formData.get('expertOpinions') as string,
    };

    try {
        const result = await generateAnalysis(input);
        return { success: true, message: "Analysis generated successfully.", data: result };
    } catch (error) {
        console.error(error);
        return { success: false, message: 'An unexpected error occurred. Please try again.', data: null };
    }
}
