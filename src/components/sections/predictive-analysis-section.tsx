import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import PredictiveAnalysisTool from "../predictive-analysis-tool";

export default function PredictiveAnalysisSection() {
    return (
        <section id="analysis" className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
            <div className="container grid items-center justify-center gap-4 px-4 text-center md:px-6">
                <div className="space-y-3">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">Predictive Analysis Tool</h2>
                    <p className="mx-auto max-w-[700px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
                        Leverage our powerful AI to get predictive analysis and insights on potential event outcomes. Make more informed trading decisions.
                    </p>
                </div>
            </div>
            <div className="container mt-12">
                <Card className="max-w-4xl mx-auto">
                    <CardHeader>
                        <CardTitle>Generate a New Prediction</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <PredictiveAnalysisTool />
                    </CardContent>
                </Card>
            </div>
        </section>
    );
}
