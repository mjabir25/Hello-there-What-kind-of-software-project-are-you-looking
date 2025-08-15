import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import EMICalculatorPage from "@/pages/emi-calculator";
import GSTCalculatorPage from "@/pages/gst-calculator";
import LoanCalculatorPage from "@/pages/loan-calculator";
import ConvertersPage from "@/pages/converters";
import ImageCropperPage from "@/pages/image-cropper";
import ImageResizerPage from "@/pages/image-resizer";
import ImageCompressorPage from "@/pages/image-compressor";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      
      {/* Calculator Routes */}
      <Route path="/emi-calculator" component={EMICalculatorPage} />
      <Route path="/gst-calculator" component={GSTCalculatorPage} />
      <Route path="/loan-calculator" component={LoanCalculatorPage} />
      
      {/* Converter Routes */}
      <Route path="/converters" component={ConvertersPage} />
      
      {/* Image Editor Routes */}
      <Route path="/image-cropper" component={ImageCropperPage} />
      <Route path="/image-resizer" component={ImageResizerPage} />
      <Route path="/image-compressor" component={ImageCompressorPage} />
      
      {/* Fallback */}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Router />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
