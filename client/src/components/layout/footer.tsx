import { Calculator } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Calculator className="text-xl" />
            <span className="text-lg font-semibold">Complete Digital Toolkit</span>
          </div>
          <p className="text-gray-400 text-sm mb-4">
            Financial calculators, unit converters, file conversion tools, and image editing capabilities.
          </p>
          <div className="flex justify-center space-x-6 text-sm text-gray-400">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Contact Us</a>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-800 text-xs text-gray-500">
            © 2024 Financial Calculator Suite. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
