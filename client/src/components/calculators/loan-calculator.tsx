import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { TrendingUp, Calculator, X, Share, Table } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { calculateLoan, formatCurrency, type LoanResult } from "@/lib/financial-utils";
import { useToast } from "@/hooks/use-toast";

const loanSchema = z.object({
  principal: z.number().min(1000, "Principal amount must be at least ₹1,000"),
  interestRate: z.number().min(0.1, "Interest rate must be at least 0.1%").max(50, "Interest rate cannot exceed 50%"),
  tenure: z.number().min(1, "Tenure must be at least 1 year").max(30, "Tenure cannot exceed 30 years"),
  frequency: z.enum(["monthly", "quarterly", "annually"]),
});

type LoanFormData = z.infer<typeof loanSchema>;

export default function LoanCalculator() {
  const [result, setResult] = useState<LoanResult | null>(null);
  const { toast } = useToast();
  
  const form = useForm<LoanFormData>({
    resolver: zodResolver(loanSchema),
    defaultValues: {
      principal: undefined,
      interestRate: undefined,
      tenure: undefined,
      frequency: "monthly",
    },
  });

  const onSubmit = (data: LoanFormData) => {
    try {
      const calculatedResult = calculateLoan(data.principal, data.interestRate, data.tenure, data.frequency);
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
    
    const resultText = `Loan Analysis Results:\nMonthly Payment: ${formatCurrency(result.monthlyPayment)}\nTotal Interest: ${formatCurrency(result.totalInterest)}\nTotal Payable: ${formatCurrency(result.totalPayable)}`;
    
    if (navigator.share) {
      navigator.share({
        title: 'Loan Analysis Results',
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

  const viewSchedule = () => {
    toast({
      title: "Feature Coming Soon",
      description: "Payment schedule view will be available in the next update.",
    });
  };

  return (
    <Card className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary-purple to-primary-purple-dark px-6 py-4">
        <div className="flex items-center space-x-2">
          <TrendingUp className="text-white text-xl" />
          <h3 className="text-xl font-semibold text-white">Loan Calculator</h3>
        </div>
        <p className="text-purple-100 text-sm mt-1">Detailed loan analysis</p>
      </CardHeader>

      <CardContent className="p-6">
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <Input
                id="principal-amount"
                type="number"
                placeholder=" "
                className="peer floating-label-input focus:ring-primary-purple focus:border-primary-purple"
                data-testid="input-principal-amount"
                {...form.register("principal", { valueAsNumber: true })}
              />
              <Label 
                htmlFor="principal-amount" 
                className="floating-label peer-focus:text-primary-purple"
              >
                Principal Amount (₹)
              </Label>
              {form.formState.errors.principal && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.principal.message}</p>
              )}
            </div>

            <div className="relative">
              <Input
                id="loan-interest-rate"
                type="number"
                step="0.1"
                placeholder=" "
                className="peer floating-label-input focus:ring-primary-purple focus:border-primary-purple"
                data-testid="input-loan-interest-rate"
                {...form.register("interestRate", { valueAsNumber: true })}
              />
              <Label 
                htmlFor="loan-interest-rate" 
                className="floating-label peer-focus:text-primary-purple"
              >
                Interest Rate (% per annum)
              </Label>
              {form.formState.errors.interestRate && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.interestRate.message}</p>
              )}
            </div>

            <div className="relative">
              <Input
                id="loan-tenure"
                type="number"
                placeholder=" "
                className="peer floating-label-input focus:ring-primary-purple focus:border-primary-purple"
                data-testid="input-loan-tenure"
                {...form.register("tenure", { valueAsNumber: true })}
              />
              <Label 
                htmlFor="loan-tenure" 
                className="floating-label peer-focus:text-primary-purple"
              >
                Tenure (Years)
              </Label>
              {form.formState.errors.tenure && (
                <p className="text-red-500 text-xs mt-1">{form.formState.errors.tenure.message}</p>
              )}
            </div>

            <div>
              <Label className="text-sm text-gray-600 mb-2 block">Compounding Frequency</Label>
              <Select
                value={form.watch("frequency")}
                onValueChange={(value) => form.setValue("frequency", value as "monthly" | "quarterly" | "annually")}
              >
                <SelectTrigger className="w-full" data-testid="select-compound-frequency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="monthly">Monthly</SelectItem>
                  <SelectItem value="quarterly">Quarterly</SelectItem>
                  <SelectItem value="annually">Annually</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          <div className="flex space-x-3">
            <Button 
              type="submit" 
              className="flex-1 bg-primary-purple hover:bg-primary-purple-dark text-white font-semibold py-3 px-4"
              data-testid="button-calculate-loan"
            >
              <Calculator className="mr-2 h-4 w-4" />
              Calculate
            </Button>
            <Button
              type="button"
              variant="outline"
              onClick={clearForm}
              className="px-4 py-3"
              data-testid="button-clear-loan"
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-gray-50 rounded-lg" data-testid="loan-results">
            <h4 className="font-semibold text-gray-900 mb-3">Loan Analysis</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Monthly Payment:</span>
                <span className="font-semibold text-primary-purple" data-testid="text-monthly-payment">
                  {formatCurrency(result.monthlyPayment)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Interest:</span>
                <span className="font-semibold" data-testid="text-loan-total-interest">
                  {formatCurrency(result.totalInterest)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Total Payable:</span>
                <span className="font-semibold text-gray-900" data-testid="text-total-payable">
                  {formatCurrency(result.totalPayable)}
                </span>
              </div>
            </div>
            <div className="mt-4 pt-3 border-t">
              <Button
                variant="ghost"
                onClick={viewSchedule}
                className="text-sm text-primary-purple hover:text-primary-purple-dark font-medium mr-4"
                data-testid="button-view-schedule"
              >
                <Table className="mr-1 h-3 w-3" />
                View Schedule
              </Button>
              <Button
                variant="ghost"
                onClick={shareResults}
                className="text-sm text-primary-purple hover:text-primary-purple-dark font-medium"
                data-testid="button-share-loan"
              >
                <Share className="mr-1 h-3 w-3" />
                Share Results
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
