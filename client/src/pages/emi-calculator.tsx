import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import EMICalculator from "@/components/calculators/emi-calculator";

export default function EMICalculatorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">EMI Calculator</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Calculate your Equated Monthly Installment (EMI) for home loans, car loans, and personal loans with detailed breakdowns and payment schedules.
          </p>
        </div>

        {/* Calculator */}
        <div className="max-w-4xl mx-auto">
          <EMICalculator />
        </div>

        {/* Information Section */}
        <div className="max-w-4xl mx-auto mt-12">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">About EMI Calculation</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">What is EMI?</h3>
                <p>
                  EMI (Equated Monthly Installment) is a fixed payment amount made by a borrower to a lender at a specified date each calendar month. EMIs consist of both principal and interest components.
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">EMI Formula</h3>
                <p>
                  EMI = [P × R × (1+R)^N] / [(1+R)^N-1]<br/>
                  Where P = Principal, R = Monthly interest rate, N = Number of monthly installments
                </p>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Factors Affecting EMI</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Principal loan amount</li>
                  <li>Interest rate</li>
                  <li>Loan tenure</li>
                  <li>Type of interest rate (fixed/floating)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Tips to Reduce EMI</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Make a higher down payment</li>
                  <li>Choose longer tenure (increases total interest)</li>
                  <li>Compare interest rates from different lenders</li>
                  <li>Consider making prepayments</li>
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