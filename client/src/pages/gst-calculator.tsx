import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import GSTCalculator from "@/components/calculators/gst-calculator";

export default function GSTCalculatorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">GST Calculator</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Calculate GST (Goods and Services Tax) for your products and services. Add or remove GST from any amount with accurate tax breakdowns.
          </p>
        </div>

        {/* Calculator */}
        <div className="max-w-4xl mx-auto">
          <GSTCalculator />
        </div>

        {/* Information Section */}
        <div className="max-w-4xl mx-auto mt-12">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About GST</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">What is GST?</h3>
                <p>
                  GST (Goods and Services Tax) is an indirect tax levied on the supply of goods and services. It has replaced multiple cascading taxes levied by the central and state governments.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">GST Calculation Formula</h3>
                <p>
                  <strong>Add GST:</strong> Final Amount = Amount + (Amount × GST Rate / 100)<br/>
                  <strong>Remove GST:</strong> Original Amount = Final Amount / (1 + GST Rate / 100)
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">GST Rates in India</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>0% - Essential commodities</li>
                  <li>5% - Household necessities</li>
                  <li>12% - Standard goods</li>
                  <li>18% - Most goods and services</li>
                  <li>28% - Luxury items</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">GST Components</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>CGST - Central GST</li>
                  <li>SGST - State GST</li>
                  <li>IGST - Integrated GST</li>
                  <li>UTGST - Union Territory GST</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}