"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { suggestFairPrice, type SuggestFairPriceOutput } from "@/ai/flows/suggest-fair-price";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Loader2, DollarSign, BarChart } from "lucide-react";

const formSchema = z.object({
  produceName: z.string().min(2, { message: "Produce name must be at least 2 characters." }),
  quantity: z.coerce.number().min(1, { message: "Quantity must be at least 1." }),
});

type FormSchema = z.infer<typeof formSchema>;

export function PriceSuggestionForm() {
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<SuggestFairPriceOutput | null>(null);
    const [error, setError] = useState<string | null>(null);

    const form = useForm<FormSchema>({
        resolver: zodResolver(formSchema),
        defaultValues: {
        produceName: "",
        quantity: 100,
        },
    });

    async function onSubmit(values: FormSchema) {
        setIsLoading(true);
        setResult(null);
        setError(null);
        try {
        const response = await suggestFairPrice(values);
        setResult(response);
        } catch (e) {
        setError("Failed to get price suggestion. Please try again.");
        console.error(e);
        } finally {
        setIsLoading(false);
        }
    }


  return (
    <>
      <Card className="w-full max-w-lg">
        <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
                <CardHeader>
                    <CardTitle>AI-Powered Price Suggestion</CardTitle>
                    <CardDescription>Enter your produce details to get a fair market price suggestion from our AI.</CardDescription>
                </CardHeader>
                <CardContent>
                <div className="space-y-4">
                    <FormField
                    control={form.control}
                    name="produceName"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Produce Name</FormLabel>
                        <FormControl>
                            <Input placeholder="e.g., Tomatoes" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                    <FormField
                    control={form.control}
                    name="quantity"
                    render={({ field }) => (
                        <FormItem>
                        <FormLabel>Quantity (in kg)</FormLabel>
                        <FormControl>
                            <Input type="number" placeholder="e.g., 100" {...field} />
                        </FormControl>
                        <FormMessage />
                        </FormItem>
                    )}
                    />
                </div>
                </CardContent>
                <CardFooter>
                    <Button type="submit" disabled={isLoading} className="w-full">
                        {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isLoading ? "Analyzing..." : "Get Suggestion"}
                    </Button>
                </CardFooter>
            </form>
        </Form>
      </Card>

      {error && <p className="text-destructive mt-4">{error}</p>}
      
      {result && (
        <Card className="w-full max-w-lg mt-8">
            <CardHeader>
                <CardTitle>Price Suggestion Result</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center space-x-4 p-4 bg-primary/10 rounded-lg">
                    <DollarSign className="h-8 w-8 text-primary"/>
                    <div>
                        <p className="text-sm text-muted-foreground">Suggested Price (per kg)</p>
                        <p className="text-3xl font-bold">${result.suggestedPrice.toFixed(2)}</p>
                    </div>
                </div>
                <div className="flex items-start space-x-4 p-4 border rounded-lg">
                    <BarChart className="h-8 w-8 text-muted-foreground mt-1"/>
                    <div>
                        <p className="text-sm font-bold">Market Summary</p>
                        <p className="text-muted-foreground">{result.marketDataSummary}</p>
                    </div>
                </div>
            </CardContent>
        </Card>
      )}
    </>
  );
}
