// Utility functions for the KROS platform

export const formatCurrency = (value: number, currency = 'KES'): string => {
  const formatter = new Intl.NumberFormat('en-KE', {
    style: 'currency',
    currency: currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
  return formatter.format(value);
};

export const formatDate = (date: Date | string): string => {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-KE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export const calculateAffordability = (
  monthlyIncome: number,
  monthlyHousingCost: number,
): { ratio: number; status: 'healthy' | 'tight' | 'unaffordable' } => {
  const ratio = monthlyHousingCost / monthlyIncome;
  let status: 'healthy' | 'tight' | 'unaffordable';

  if (ratio < 0.35) {
    status = 'healthy';
  } else if (ratio < 0.5) {
    status = 'tight';
  } else {
    status = 'unaffordable';
  }

  return { ratio, status };
};

export const generatePropertyScore = (
  priceMatch: number,
  areaScore: number,
  documentQuality: number,
): number => {
  return Math.round(priceMatch * 0.4 + areaScore * 0.4 + documentQuality * 0.2);
};

export const calculateMortgage = (
  loanAmount: number,
  annualRate: number,
  years: number,
): number => {
  const monthlyRate = annualRate / 100 / 12;
  const numberOfPayments = years * 12;
  if (monthlyRate === 0) return loanAmount / numberOfPayments;
  return (loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, numberOfPayments))) / (Math.pow(1 + monthlyRate, numberOfPayments) - 1);
};

export const generateUUID = (): string => {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
};
