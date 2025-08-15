import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import UnitConverter from "@/components/converters/unit-converter";
import FileConverter from "@/components/converters/file-converter";

export default function ConvertersPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Converters</h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto">
            Powerful conversion tools for units, currencies, and file formats. Convert between different measurements and transform your files with ease.
          </p>
        </div>

        {/* Converters */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <UnitConverter />
          <FileConverter />
        </div>

        {/* Information Section */}
        <div className="mt-16">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8">
            <h2 className="text-2xl font-semibold text-gray-900 mb-6 text-center">Conversion Features</h2>
            <div className="grid md:grid-cols-2 gap-8 text-sm text-gray-600">
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <span className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center mr-3 text-blue-600 font-bold text-sm">1</span>
                  Unit Converter
                </h3>
                <div className="space-y-3 ml-11">
                  <div>
                    <h4 className="font-medium text-gray-900">Length Conversion</h4>
                    <p>Convert between metric and imperial units: millimeters, centimeters, meters, kilometers, inches, feet, yards, and miles.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Weight Conversion</h4>
                    <p>Convert between different weight units: grams, kilograms, ounces, pounds, stones, and metric tons.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Currency Conversion</h4>
                    <p>Real-time currency exchange rates for major world currencies including USD, EUR, GBP, JPY, and more.</p>
                  </div>
                </div>
              </div>
              
              <div>
                <h3 className="text-lg font-medium text-gray-900 mb-4 flex items-center">
                  <span className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mr-3 text-green-600 font-bold text-sm">2</span>
                  File Converter
                </h3>
                <div className="space-y-3 ml-11">
                  <div>
                    <h4 className="font-medium text-gray-900">Document Conversion</h4>
                    <p>Convert PDF documents to Word format for easy editing and collaboration.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Image Format Conversion</h4>
                    <p>Convert between popular image formats: JPEG, PNG, WebP, and BMP with quality preservation.</p>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Drag & Drop Interface</h4>
                    <p>Simple drag-and-drop functionality for quick file uploads and conversions.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-gray-200">
              <h3 className="text-lg font-medium text-gray-900 mb-3">Why Use Our Converters?</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="text-center">
                  <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-blue-600 font-bold">⚡</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Fast</h4>
                  <p className="text-xs">Instant conversions</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-green-600 font-bold">✓</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Accurate</h4>
                  <p className="text-xs">Precise calculations</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-purple-600 font-bold">🔒</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Secure</h4>
                  <p className="text-xs">Privacy protected</p>
                </div>
                <div className="text-center">
                  <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-orange-600 font-bold">📱</span>
                  </div>
                  <h4 className="font-medium text-gray-900">Mobile</h4>
                  <p className="text-xs">Works on all devices</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}