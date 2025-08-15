import Header from "@/components/layout/header";
import Footer from "@/components/layout/footer";
import LoanCalculator from "@/components/calculators/loan-calculator";

export default function LoanCalculatorPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Loan Calculator</h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Calculate loan payments, total interest, and create amortization schedules for various types of loans including home, auto, and personal loans.
          </p>
        </div>

        {/* Calculator */}
        <div className="max-w-4xl mx-auto">
          <LoanCalculator />
        </div>

        {/* Information Section */}
        <div className="max-w-4xl mx-auto mt-12">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Understanding Loans</h2>
            <div className="grid md:grid-cols-2 gap-6 text-sm text-gray-600">
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Types of Loans</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>Home Loans:</strong> Long-term, secured by property</li>
                  <li><strong>Auto Loans:</strong> Secured by vehicle, typically 3-7 years</li>
                  <li><strong>Personal Loans:</strong> Unsecured, higher interest rates</li>
                  <li><strong>Education Loans:</strong> For academic purposes</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Key Loan Terms</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li><strong>Principal:</strong> The initial loan amount</li>
                  <li><strong>Interest Rate:</strong> Cost of borrowing</li>
                  <li><strong>Term:</strong> Duration of the loan</li>
                  <li><strong>APR:</strong> Annual Percentage Rate</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Factors Affecting Interest Rates</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Credit score and history</li>
                  <li>Loan-to-value ratio</li>
                  <li>Income and employment stability</li>
                  <li>Market interest rates</li>
                  <li>Loan type and term</li>
                </ul>
              </div>
              <div>
                <h3 className="font-medium text-gray-900 mb-2">Loan Repayment Tips</h3>
                <ul className="list-disc list-inside space-y-1">
                  <li>Make extra principal payments</li>
                  <li>Consider bi-weekly payments</li>
                  <li>Refinance if rates drop</li>
                  <li>Avoid missing payments</li>
                  <li>Pay off high-interest loans first</li>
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