import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowRightLeft, Calculator, X, Share, Ruler, Weight, DollarSign } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  convertLength, 
  convertWeight, 
  convertCurrency, 
  formatConversionValue,
  type LengthResult,
  type WeightResult,
  type CurrencyResult
} from "@/lib/converter-utils";
import { useToast } from "@/hooks/use-toast";

const lengthSchema = z.object({
  value: z.number().min(0, "Value must be positive"),
  unit: z.string(),
});

const weightSchema = z.object({
  value: z.number().min(0, "Value must be positive"),
  unit: z.string(),
});

const currencySchema = z.object({
  value: z.number().min(0, "Value must be positive"),
  fromCurrency: z.string(),
  toCurrency: z.string(),
});

type LengthFormData = z.infer<typeof lengthSchema>;
type WeightFormData = z.infer<typeof weightSchema>;
type CurrencyFormData = z.infer<typeof currencySchema>;

export default function UnitConverter() {
  const [lengthResult, setLengthResult] = useState<LengthResult | null>(null);
  const [weightResult, setWeightResult] = useState<WeightResult | null>(null);
  const [currencyResult, setCurrencyResult] = useState<CurrencyResult | null>(null);
  const { toast } = useToast();

  const lengthForm = useForm<LengthFormData>({
    resolver: zodResolver(lengthSchema),
    defaultValues: {
      value: undefined,
      unit: "m",
    },
  });

  const weightForm = useForm<WeightFormData>({
    resolver: zodResolver(weightSchema),
    defaultValues: {
      value: undefined,
      unit: "kg",
    },
  });

  const currencyForm = useForm<CurrencyFormData>({
    resolver: zodResolver(currencySchema),
    defaultValues: {
      value: undefined,
      fromCurrency: "USD",
      toCurrency: "INR",
    },
  });

  const onLengthSubmit = (data: LengthFormData) => {
    try {
      const result = convertLength(data.value, data.unit as any);
      setLengthResult(result);
    } catch (error) {
      toast({
        title: "Conversion Error",
        description: "Please check your input values and try again.",
        variant: "destructive",
      });
    }
  };

  const onWeightSubmit = (data: WeightFormData) => {
    try {
      const result = convertWeight(data.value, data.unit as any);
      setWeightResult(result);
    } catch (error) {
      toast({
        title: "Conversion Error",
        description: "Please check your input values and try again.",
        variant: "destructive",
      });
    }
  };

  const onCurrencySubmit = (data: CurrencyFormData) => {
    try {
      const result = convertCurrency(data.value, data.fromCurrency as any, data.toCurrency as any);
      setCurrencyResult(result);
    } catch (error) {
      toast({
        title: "Conversion Error",
        description: "Please check your input values and try again.",
        variant: "destructive",
      });
    }
  };

  const clearLengthForm = () => {
    lengthForm.reset();
    setLengthResult(null);
  };

  const clearWeightForm = () => {
    weightForm.reset();
    setWeightResult(null);
  };

  const clearCurrencyForm = () => {
    currencyForm.reset();
    setCurrencyResult(null);
  };

  const shareResults = (type: string, result: any) => {
    let resultText = "";
    
    if (type === "length" && result) {
      resultText = `Length Conversion: ${result.value} ${result.unit}\nAll conversions:\n${result.conversions.map((c: any) => `${c.label}: ${formatConversionValue(c.value)} ${c.unit}`).join('\n')}`;
    } else if (type === "weight" && result) {
      resultText = `Weight Conversion: ${result.value} ${result.unit}\nAll conversions:\n${result.conversions.map((c: any) => `${c.label}: ${formatConversionValue(c.value)} ${c.unit}`).join('\n')}`;
    } else if (type === "currency" && result) {
      resultText = `Currency Conversion: ${result.value} ${result.fromCurrency} = ${result.convertedValue} ${result.toCurrency}\nExchange Rate: 1 ${result.fromCurrency} = ${result.rate} ${result.toCurrency}`;
    }
    
    if (navigator.share) {
      navigator.share({
        title: `${type.charAt(0).toUpperCase() + type.slice(1)} Conversion Results`,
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
      <CardHeader className="bg-gradient-to-r from-indigo-500 to-indigo-600 px-6 py-4">
        <div className="flex items-center space-x-2">
          <ArrowRightLeft className="text-white text-xl" />
          <h3 className="text-xl font-semibold text-white">Unit Converter</h3>
        </div>
        <p className="text-indigo-100 text-sm mt-1">Convert length, weight, and currency</p>
      </CardHeader>

      <CardContent className="p-6">
        <Tabs defaultValue="length" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="length" className="flex items-center space-x-1">
              <Ruler className="h-4 w-4" />
              <span>Length</span>
            </TabsTrigger>
            <TabsTrigger value="weight" className="flex items-center space-x-1">
              <Weight className="h-4 w-4" />
              <span>Weight</span>
            </TabsTrigger>
            <TabsTrigger value="currency" className="flex items-center space-x-1">
              <DollarSign className="h-4 w-4" />
              <span>Currency</span>
            </TabsTrigger>
          </TabsList>

          {/* Length Converter */}
          <TabsContent value="length" className="space-y-6">
            <form onSubmit={lengthForm.handleSubmit(onLengthSubmit)} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Input
                    id="length-value"
                    type="number"
                    step="any"
                    placeholder=" "
                    className="peer floating-label-input focus:ring-indigo-500 focus:border-indigo-500"
                    data-testid="input-length-value"
                    {...lengthForm.register("value", { valueAsNumber: true })}
                  />
                  <Label htmlFor="length-value" className="floating-label peer-focus:text-indigo-500">
                    Value
                  </Label>
                  {lengthForm.formState.errors.value && (
                    <p className="text-red-500 text-xs mt-1">{lengthForm.formState.errors.value.message}</p>
                  )}
                </div>

                <div>
                  <Label className="text-sm text-gray-600 mb-2 block">Unit</Label>
                  <Select
                    value={lengthForm.watch("unit")}
                    onValueChange={(value) => lengthForm.setValue("unit", value)}
                  >
                    <SelectTrigger className="w-full" data-testid="select-length-unit">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mm">Millimeter (mm)</SelectItem>
                      <SelectItem value="cm">Centimeter (cm)</SelectItem>
                      <SelectItem value="m">Meter (m)</SelectItem>
                      <SelectItem value="km">Kilometer (km)</SelectItem>
                      <SelectItem value="inch">Inch (in)</SelectItem>
                      <SelectItem value="ft">Foot (ft)</SelectItem>
                      <SelectItem value="yard">Yard (yd)</SelectItem>
                      <SelectItem value="mile">Mile (mi)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button 
                  type="submit" 
                  className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-4"
                  data-testid="button-convert-length"
                >
                  <Calculator className="mr-2 h-4 w-4" />
                  Convert
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearLengthForm}
                  className="px-4 py-3"
                  data-testid="button-clear-length"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </form>

            {lengthResult && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg" data-testid="length-results">
                <h4 className="font-semibold text-gray-900 mb-3">Conversion Results</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {lengthResult.conversions.map((conversion) => (
                    <div key={conversion.unit} className="flex justify-between p-2 bg-white rounded border">
                      <span className="text-gray-600">{conversion.label}:</span>
                      <span className="font-semibold">{formatConversionValue(conversion.value)} {conversion.unit}</span>
                    </div>
                  ))}
                </div>
                <Button
                  variant="ghost"
                  onClick={() => shareResults("length", lengthResult)}
                  className="mt-3 text-sm text-indigo-500 hover:text-indigo-600 font-medium"
                  data-testid="button-share-length"
                >
                  <Share className="mr-1 h-3 w-3" />
                  Share Results
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Weight Converter */}
          <TabsContent value="weight" className="space-y-6">
            <form onSubmit={weightForm.handleSubmit(onWeightSubmit)} className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="relative">
                  <Input
                    id="weight-value"
                    type="number"
                    step="any"
                    placeholder=" "
                    className="peer floating-label-input focus:ring-indigo-500 focus:border-indigo-500"
                    data-testid="input-weight-value"
                    {...weightForm.register("value", { valueAsNumber: true })}
                  />
                  <Label htmlFor="weight-value" className="floating-label peer-focus:text-indigo-500">
                    Value
                  </Label>
                  {weightForm.formState.errors.value && (
                    <p className="text-red-500 text-xs mt-1">{weightForm.formState.errors.value.message}</p>
                  )}
                </div>

                <div>
                  <Label className="text-sm text-gray-600 mb-2 block">Unit</Label>
                  <Select
                    value={weightForm.watch("unit")}
                    onValueChange={(value) => weightForm.setValue("unit", value)}
                  >
                    <SelectTrigger className="w-full" data-testid="select-weight-unit">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mg">Milligram (mg)</SelectItem>
                      <SelectItem value="g">Gram (g)</SelectItem>
                      <SelectItem value="kg">Kilogram (kg)</SelectItem>
                      <SelectItem value="ton">Metric Ton (t)</SelectItem>
                      <SelectItem value="oz">Ounce (oz)</SelectItem>
                      <SelectItem value="lb">Pound (lb)</SelectItem>
                      <SelectItem value="stone">Stone (st)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button 
                  type="submit" 
                  className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-4"
                  data-testid="button-convert-weight"
                >
                  <Calculator className="mr-2 h-4 w-4" />
                  Convert
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearWeightForm}
                  className="px-4 py-3"
                  data-testid="button-clear-weight"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </form>

            {weightResult && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg" data-testid="weight-results">
                <h4 className="font-semibold text-gray-900 mb-3">Conversion Results</h4>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  {weightResult.conversions.map((conversion) => (
                    <div key={conversion.unit} className="flex justify-between p-2 bg-white rounded border">
                      <span className="text-gray-600">{conversion.label}:</span>
                      <span className="font-semibold">{formatConversionValue(conversion.value)} {conversion.unit}</span>
                    </div>
                  ))}
                </div>
                <Button
                  variant="ghost"
                  onClick={() => shareResults("weight", weightResult)}
                  className="mt-3 text-sm text-indigo-500 hover:text-indigo-600 font-medium"
                  data-testid="button-share-weight"
                >
                  <Share className="mr-1 h-3 w-3" />
                  Share Results
                </Button>
              </div>
            )}
          </TabsContent>

          {/* Currency Converter */}
          <TabsContent value="currency" className="space-y-6">
            <form onSubmit={currencyForm.handleSubmit(onCurrencySubmit)} className="space-y-6">
              <div className="relative">
                <Input
                  id="currency-value"
                  type="number"
                  step="0.01"
                  placeholder=" "
                  className="peer floating-label-input focus:ring-indigo-500 focus:border-indigo-500"
                  data-testid="input-currency-value"
                  {...currencyForm.register("value", { valueAsNumber: true })}
                />
                <Label htmlFor="currency-value" className="floating-label peer-focus:text-indigo-500">
                  Amount
                </Label>
                {currencyForm.formState.errors.value && (
                  <p className="text-red-500 text-xs mt-1">{currencyForm.formState.errors.value.message}</p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm text-gray-600 mb-2 block">From Currency</Label>
                  <Select
                    value={currencyForm.watch("fromCurrency")}
                    onValueChange={(value) => currencyForm.setValue("fromCurrency", value)}
                  >
                    <SelectTrigger className="w-full" data-testid="select-from-currency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">US Dollar (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                      <SelectItem value="GBP">British Pound (GBP)</SelectItem>
                      <SelectItem value="INR">Indian Rupee (INR)</SelectItem>
                      <SelectItem value="JPY">Japanese Yen (JPY)</SelectItem>
                      <SelectItem value="CAD">Canadian Dollar (CAD)</SelectItem>
                      <SelectItem value="AUD">Australian Dollar (AUD)</SelectItem>
                      <SelectItem value="CHF">Swiss Franc (CHF)</SelectItem>
                      <SelectItem value="CNY">Chinese Yuan (CNY)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-sm text-gray-600 mb-2 block">To Currency</Label>
                  <Select
                    value={currencyForm.watch("toCurrency")}
                    onValueChange={(value) => currencyForm.setValue("toCurrency", value)}
                  >
                    <SelectTrigger className="w-full" data-testid="select-to-currency">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="USD">US Dollar (USD)</SelectItem>
                      <SelectItem value="EUR">Euro (EUR)</SelectItem>
                      <SelectItem value="GBP">British Pound (GBP)</SelectItem>
                      <SelectItem value="INR">Indian Rupee (INR)</SelectItem>
                      <SelectItem value="JPY">Japanese Yen (JPY)</SelectItem>
                      <SelectItem value="CAD">Canadian Dollar (CAD)</SelectItem>
                      <SelectItem value="AUD">Australian Dollar (AUD)</SelectItem>
                      <SelectItem value="CHF">Swiss Franc (CHF)</SelectItem>
                      <SelectItem value="CNY">Chinese Yuan (CNY)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex space-x-3">
                <Button 
                  type="submit" 
                  className="flex-1 bg-indigo-500 hover:bg-indigo-600 text-white font-semibold py-3 px-4"
                  data-testid="button-convert-currency"
                >
                  <Calculator className="mr-2 h-4 w-4" />
                  Convert
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={clearCurrencyForm}
                  className="px-4 py-3"
                  data-testid="button-clear-currency"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </form>

            {currencyResult && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg" data-testid="currency-results">
                <h4 className="font-semibold text-gray-900 mb-3">Conversion Results</h4>
                <div className="space-y-3">
                  <div className="flex justify-between items-center p-3 bg-white rounded border">
                    <span className="text-gray-600">Original Amount:</span>
                    <span className="font-semibold text-lg">{currencyResult.value} {currencyResult.fromCurrency}</span>
                  </div>
                  <div className="flex justify-between items-center p-3 bg-indigo-50 rounded border">
                    <span className="text-gray-600">Converted Amount:</span>
                    <span className="font-bold text-xl text-indigo-600">{currencyResult.convertedValue} {currencyResult.toCurrency}</span>
                  </div>
                  <div className="flex justify-between items-center p-2 bg-gray-100 rounded">
                    <span className="text-gray-600 text-sm">Exchange Rate:</span>
                    <span className="font-medium text-sm">1 {currencyResult.fromCurrency} = {currencyResult.rate} {currencyResult.toCurrency}</span>
                  </div>
                </div>
                <div className="mt-3 text-xs text-gray-500 text-center">
                  * Exchange rates are sample rates for demonstration purposes
                </div>
                <Button
                  variant="ghost"
                  onClick={() => shareResults("currency", currencyResult)}
                  className="mt-3 text-sm text-indigo-500 hover:text-indigo-600 font-medium"
                  data-testid="button-share-currency"
                >
                  <Share className="mr-1 h-3 w-3" />
                  Share Results
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}