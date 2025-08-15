import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Percent, Calculator, X, Share } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { calculateGST, formatCurrency, type GSTResult } from "@/lib/financial-utils";
import { useToast } from "@/hooks/use-toast";

const gstSchema = z.object({
  amount: z.number().min(0.01, "Amount must be greater than 0"),
  gstRate: z.number(),
  type: z.enum(["exclusive", "inclusive"]),
});

type GSTFormData = z.infer<typeof gstSchema>;

export default function GSTCalculator() {
  const [result, setResult] = useState<GSTResult | null>(null);
  const { toast } = useToast();
  
  const form = useForm<GSTFormData>({
    resolver: zodResolver(gstSchema),
    defaultValues: {
      amount: undefined,
      gstRate: 18,
      type: "exclusive",
    },
  });

  const onSubmit = (data: GSTFormData) => {
    try {
      const calculatedResult = calculateGST(data.amount, data.gstRate, data.type === "inclusive");
      setResult(calculatedResult);
    } catch (error) {
      toast({
        title: "Calculation Error",
        description: "Please check your input values and try again.",
        variant: "destructive",
      });
    }
  };

  const clearForm = () => {
    form.reset();
    setResult(null);
  };

  const shareResults = () => {
    if (!result) return;
    
    const resultText = `GST Calculation Results:\nBase Amount: ${formatCurrency(result.baseAmount)}\nGST Amount: ${formatCurrency(result.gstAmount)}\nTotal Amount: ${formatCurrency(result.totalAmount)}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'GST Calculation Results',
        text: resultText,
      });
    } else {
      navigator.clipboard.writeText(resultText);
      toast({
        title: "Results Copied",
        description: "Results have been copied to clipboard",
      });
    }
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary-green to-primary-green-dark px-6 py-4">
        <div className="flex items-center space-x-2">
          <Percent className="text-white text-xl" />
          <h3 className="text-xl font-semibold text-white">GST Calculator</h3>
        </div>
        <p className="text-green-100 text-sm mt-1">Calculate GST inclusive/exclusive</p>
      </CardHeader>

      <CardContent className="p-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <Input
                id="amount"
                type="number"
                step="0.01"
                placeholder=" "
                className="peer floating-label-input focus:ring-primary-green focus:border-primary-green"
                data-testid="input-gst-amount"
                {...form.register("amount", { valueAsNumber: true })}
              />
              <Label 
                htmlFor="amount" 
                className="floating-label peer-focus:text-primary-green"
              >
                Amount (₹)
              </Label>
              {form.formState.errors.amount && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.amount.message}</p>
              )}
            </div>

            <div>
              <Label className="text-sm text-gray-600 mb-2 block">GST Rate</Label>
              <Select
                value={form.watch("gstRate")?.toString()}
                onValueChange={(value) => form.setValue("gstRate", parseInt(value))}
              >
                <SelectTrigger className="w-full" data-testid="select-gst-rate">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5% GST</SelectItem>
                  <SelectItem value="12">12% GST</SelectItem>
                  <SelectItem value="18">18% GST</SelectItem>
                  <SelectItem value="28">28% GST</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-sm text-gray-600 mb-2 block">Calculation Type</Label>
              <RadioGroup
                value={form.watch("type")}
                onValueChange={(value) => form.setValue("type", value as "exclusive" | "inclusive")}
                className="flex space-x-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem 
                    value="exclusive" 
                    id="exclusive" 
                    className="text-primary-green focus:ring-primary-green" 
                    data-testid="radio-exclusive"
                  />
                  <Label htmlFor="exclusive" className="text-sm font-medium cursor-pointer">Exclusive</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem 
                    value="inclusive" 
                    id="inclusive" 
                    className="text-primary-green focus:ring-primary-green"
                    data-testid="radio-inclusive"
                  />
                  <Label htmlFor="inclusive" className="text-sm font-medium cursor-pointer">Inclusive</Label>
                </div>
              </RadioGroup>
            </div>
          </div>

          <div className="flex space-x-3">
            <Button 
              type="submit" 
              className="flex-1 bg-primary-green hover:bg-primary-green-dark text-white font-semibold py-3 px-4"
              data-testid="button-calculate-gst"
            >
              <Calculator className="mr-2 h-4 w-4" />
              Calculate
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={clearForm}
              className="px-4 py-3"
              data-testid="button-clear-gst"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg" data-testid="gst-results">
            <h4 className="font-semibold text-gray-900 mb-3">GST Calculation Results</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Base Amount:</span>
                <span className="font-semibold" data-testid="text-base-amount">
                  {formatCurrency(result.baseAmount)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">GST Amount:</span>
                <span className="font-semibold text-primary-green" data-testid="text-gst-amount">
                  {formatCurrency(result.gstAmount)}
                </span>
              </div>
              <div className="flex justify-between border-t pt-2">
                <span className="text-gray-600 font-medium">Total Amount:</span>
                <span className="font-bold text-gray-900" data-testid="text-gst-total">
                  {formatCurrency(result.totalAmount)}
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              onClick={shareResults}
              className="mt-3 text-sm text-primary-green hover:text-primary-green-dark font-medium"
              data-testid="button-share-gst"
            >
              <Share className="mr-1 h-3 w-3" />
              Share Results
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
