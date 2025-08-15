import { Calculator } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Calculator className="text-2xl text-primary-blue" />
            <h1 className="text-2xl font-bold text-gray-900">Complete Digital Toolkit</h1>
          </div>
          <div className="hidden md:flex items-center space-x-4">
            <span className="text-sm text-gray-600">Calculators • Converters • Image Editor</span>
          </div>
        </div>
      </div>
    </header>
  );
}
