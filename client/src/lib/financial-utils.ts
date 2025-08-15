export interface EMIResult {
  monthlyEMI: number;
  totalInterest: number;
  totalAmount: number;
}

export interface GSTResult {
  baseAmount: number;
  gstAmount: number;
  totalAmount: number;
}

export interface LoanResult {
  monthlyPayment: number;
  totalInterest: number;
  totalPayable: number;
}

export function calculateEMI(
  principal: number,
  annualInterestRate: number,
  tenureYears: number
): EMIResult {
  const monthlyInterestRate = annualInterestRate / (12 * 100);
  const totalMonths = tenureYears * 12;
  
  if (monthlyInterestRate === 0) {
    const monthlyEMI = principal / totalMonths;
    return {
      monthlyEMI,
      totalInterest: 0,
      totalAmount: principal,
    };
  }
  
  const monthlyEMI = 
    (principal * monthlyInterestRate * Math.pow(1 + monthlyInterestRate, totalMonths)) /
    (Math.pow(1 + monthlyInterestRate, totalMonths) - 1);
  
  const totalAmount = monthlyEMI * totalMonths;
  const totalInterest = totalAmount - principal;
  
  return {
    monthlyEMI: Math.round(monthlyEMI),
    totalInterest: Math.round(totalInterest),
    totalAmount: Math.round(totalAmount),
  };
}

export function calculateGST(
  amount: number,
  gstRate: number,
  isInclusive: boolean
): GSTResult {
  if (isInclusive) {
    // GST is included in the amount
    const baseAmount = amount / (1 + gstRate / 100);
    const gstAmount = amount - baseAmount;
    return {
      baseAmount: Math.round(baseAmount * 100) / 100,
      gstAmount: Math.round(gstAmount * 100) / 100,
      totalAmount: Math.round(amount * 100) / 100,
    };
  } else {
    // GST is exclusive
    const gstAmount = (amount * gstRate) / 100;
    const totalAmount = amount + gstAmount;
    return {
      baseAmount: Math.round(amount * 100) / 100,
      gstAmount: Math.round(gstAmount * 100) / 100,
      totalAmount: Math.round(totalAmount * 100) / 100,
    };
  }
}

export function calculateLoan(
  principal: number,
  annualInterestRate: number,
  tenureYears: number,
  compoundingFrequency: 'monthly' | 'quarterly' | 'annually' = 'monthly'
): LoanResult {
  const frequencies = {
    monthly: 12,
    quarterly: 4,
    annually: 1,
  };
  
  const n = frequencies[compoundingFrequency];
  const r = annualInterestRate / 100;
  const t = tenureYears;
  const totalPeriods = n * t;
  const periodicRate = r / n;
  
  if (periodicRate === 0) {
    const monthlyPayment = principal / (tenureYears * 12);
    return {
      monthlyPayment: Math.round(monthlyPayment),
      totalInterest: 0,
      totalPayable: principal,
    };
  }
  
  const periodicPayment = 
    (principal * periodicRate * Math.pow(1 + periodicRate, totalPeriods)) /
    (Math.pow(1 + periodicRate, totalPeriods) - 1);
  
  const monthlyPayment = compoundingFrequency === 'monthly' 
    ? periodicPayment 
    : periodicPayment * (n / 12);
    
  const totalPayable = periodicPayment * totalPeriods;
  const totalInterest = totalPayable - principal;
  
  return {
    monthlyPayment: Math.round(monthlyPayment),
    totalInterest: Math.round(totalInterest),
    totalPayable: Math.round(totalPayable),
  };
}

export function formatCurrency(amount: number, currency: string = '₹'): string {
  return `${currency}${amount.toLocaleString('en-IN')}`;
}

export function formatNumber(number: number): string {
  return number.toLocaleString('en-IN');
}
