import { Shield, Smartphone, BarChart3 } from "lucide-react";
import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import EMICalculator from "@/components/calculators/emi-calculator";
import GSTCalculator from "@/components/calculators/gst-calculator";
import LoanCalculator from "@/components/calculators/loan-calculator";
import UnitConverter from "@/components/converters/unit-converter";
import FileConverter from "@/components/converters/file-converter";
import ImageEditor from "@/components/image-editor/image-editor";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Introduction */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">Complete Digital Toolkit</h2>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto">
            Professional financial calculators, powerful unit converters, file conversion tools, and advanced image editing capabilities. Everything you need in one place.
          </p>
        </div>

        {/* Financial Calculators */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Financial Calculators</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <EMICalculator />
            <GSTCalculator />
            <LoanCalculator />
          </div>
        </div>

        {/* Converters & Tools */}
        <div className="mb-12">
          <h3 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Converters & Tools</h3>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
            <UnitConverter />
            <FileConverter />
            <ImageEditor />
          </div>
        </div>

        {/* Feature Section */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 text-center mb-8">Why Choose Our Tools?</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Shield className="text-2xl text-primary-blue" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Accurate Results</h4>
              <p className="text-gray-600 text-sm">Precision-engineered formulas and conversion factors ensure accurate results every time.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Smartphone className="text-2xl text-primary-green" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Mobile Friendly</h4>
              <p className="text-gray-600 text-sm">Optimized for all devices with responsive design and intuitive touch interface.</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <BarChart3 className="text-2xl text-primary-purple" />
              </div>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Comprehensive Toolkit</h4>
              <p className="text-gray-600 text-sm">Financial calculators, unit converters, file conversion, and image editing tools all in one place.</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
