import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Home, Calculator, X, Share } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { calculateEMI, formatCurrency, type EMIResult } from "@/lib/financial-utils";
import { useToast } from "@/hooks/use-toast";

const emiSchema = z.object({
  loanAmount: z.number().min(1000, "Loan amount must be at least ₹1,000"),
  interestRate: z.number().min(0.1, "Interest rate must be at least 0.1%").max(50, "Interest rate cannot exceed 50%"),
  tenure: z.number().min(1, "Tenure must be at least 1 year").max(30, "Tenure cannot exceed 30 years"),
});

type EMIFormData = z.infer<typeof emiSchema>;

export default function EMICalculator() {
  const [result, setResult] = useState<EMIResult | null>(null);
  const { toast } = useToast();
  
  const form = useForm<EMIFormData>({
    resolver: zodResolver(emiSchema),
    defaultValues: {
      loanAmount: undefined,
      interestRate: undefined,
      tenure: undefined,
    },
  });

  const onSubmit = (data: EMIFormData) => {
    try {
      const calculatedResult = calculateEMI(data.loanAmount, data.interestRate, data.tenure);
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
    
    const resultText = `EMI Calculation Results:\nMonthly EMI: ${formatCurrency(result.monthlyEMI)}\nTotal Interest: ${formatCurrency(result.totalInterest)}\nTotal Amount: ${formatCurrency(result.totalAmount)}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'EMI Calculation Results',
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
      <CardHeader className="bg-gradient-to-r from-primary-blue to-primary-blue-dark px-6 py-4">
        <div className="flex items-center space-x-2">
          <Home className="text-white text-xl" />
          <h3 className="text-xl font-semibold text-white">EMI Calculator</h3>
        </div>
        <p className="text-blue-100 text-sm mt-1">Calculate monthly installments</p>
      </CardHeader>

      <CardContent className="p-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <Input
                id="loan-amount"
                type="number"
                placeholder=" "
                className="peer floating-label-input focus:ring-primary-blue focus:border-primary-blue"
                data-testid="input-loan-amount"
                {...form.register("loanAmount", { valueAsNumber: true })}
              />
              <Label 
                htmlFor="loan-amount" 
                className="floating-label peer-focus:text-primary-blue"
              >
                Loan Amount (₹)
              </Label>
              <span className="text-xs text-gray-500 mt-1 block">Enter the principal loan amount</span>
              {form.formState.errors.loanAmount && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.loanAmount.message}</p>
              )}
            </div>

            <div className="relative">
              <Input
                id="interest-rate"
                type="number"
                step="0.1"
                placeholder=" "
                className="peer floating-label-input focus:ring-primary-blue focus:border-primary-blue"
                data-testid="input-interest-rate"
                {...form.register("interestRate", { valueAsNumber: true })}
              />
              <Label 
                htmlFor="interest-rate" 
                className="floating-label peer-focus:text-primary-blue"
              >
                Interest Rate (% per annum)
              </Label>
              <span className="text-xs text-gray-500 mt-1 block">Annual interest rate</span>
              {form.formState.errors.interestRate && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.interestRate.message}</p>
              )}
            </div>

            <div className="relative">
              <Input
                id="tenure"
                type="number"
                placeholder=" "
                className="peer floating-label-input focus:ring-primary-blue focus:border-primary-blue"
                data-testid="input-tenure"
                {...form.register("tenure", { valueAsNumber: true })}
              />
              <Label 
                htmlFor="tenure" 
                className="floating-label peer-focus:text-primary-blue"
              >
                Tenure (Years)
              </Label>
              <span className="text-xs text-gray-500 mt-1 block">Loan repayment period</span>
              {form.formState.errors.tenure && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.tenure.message}</p>
              )}
            </div>
          </div>

          <div className="flex space-x-3">
            <Button 
              type="submit" 
              className="flex-1 bg-primary-blue hover:bg-primary-blue-dark text-white font-semibold py-3 px-4"
              data-testid="button-calculate-emi"
            >
              <Calculator className="mr-2 h-4 w-4" />
              Calculate
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={clearForm}
              className="px-4 py-3"
              data-testid="button-clear-emi"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg" data-testid="emi-results">
            <h4 className="font-semibold text-gray-900 mb-3">EMI Calculation Results</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Monthly EMI:</span>
                <span className="font-semibold text-primary-blue" data-testid="text-monthly-emi">
                  {formatCurrency(result.monthlyEMI)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Interest:</span>
                <span className="font-semibold" data-testid="text-total-interest">
                  {formatCurrency(result.totalInterest)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Amount:</span>
                <span className="font-semibold text-gray-900" data-testid="text-total-amount">
                  {formatCurrency(result.totalAmount)}
                </span>
              </div>
            </div>
            <Button
              variant="ghost"
              onClick={shareResults}
              className="mt-3 text-sm text-primary-blue hover:text-primary-blue-dark font-medium"
              data-testid="button-share-emi"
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
