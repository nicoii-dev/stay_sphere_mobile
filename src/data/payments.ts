export interface TransactionData {
  id: string;
  label: string;
  amount: string;
  date: string;
  type: 'payment' | 'charge' | 'refund';
}

export interface PaymentMethodData {
  id: string;
  type: 'visa' | 'mastercard' | 'amex' | 'cash';
  label: string;
  lastFour: string;
  expDate: string;
  isDefault: boolean;
}

export const rentTransactions: TransactionData[] = [
  { id: '1', label: 'Rent', amount: '$2,299.00', date: 'Apr 1, 2026', type: 'charge' },
  { id: '2', label: 'Storage Unit', amount: '$350.00', date: 'Apr 1, 2026', type: 'charge' },
  { id: '3', label: 'Waste', amount: '$25.00', date: 'Apr 1, 2026', type: 'charge' },
  { id: '4', label: 'Pest Control', amount: '$30.00', date: 'Apr 1, 2026', type: 'charge' },
  { id: '5', label: 'Water', amount: '$85.00', date: 'Apr 1, 2026', type: 'charge' },
  { id: '6', label: 'Electricity', amount: '$110.00', date: 'Apr 1, 2026', type: 'charge' },
  { id: '7', label: 'Gas', amount: '$95.00', date: 'Apr 1, 2026', type: 'charge' },
  { id: '8', label: 'Pet Fee', amount: '$150.00', date: 'Apr 1, 2026', type: 'charge' },
];

export const transactionHistory: TransactionData[] = [
  { id: '9', label: 'Rent Payment', amount: '-$2,299.00', date: '18 Mar 2026', type: 'payment' },
  { id: '10', label: 'Rent Payment', amount: '-$2,299.00', date: '18 Feb 2026', type: 'payment' },
  { id: '11', label: 'Rent Payment', amount: '-$2,299.00', date: '18 Jan 2026', type: 'payment' },
  { id: '12', label: 'Refund - Overpayment', amount: '+$150.00', date: '15 Jan 2026', type: 'refund' },
  { id: '13', label: 'Rent Payment', amount: '-$2,299.00', date: '18 Dec 2025', type: 'payment' },
];

export const paymentMethods: PaymentMethodData[] = [
  { id: '1', type: 'cash', label: 'Cash', lastFour: '', expDate: '', isDefault: true },
  { id: '2', type: 'mastercard', label: 'Mastercard', lastFour: '8354', expDate: '12/26', isDefault: false },
  { id: '3', type: 'visa', label: 'Debit or Credit Card', lastFour: '4242', expDate: '08/27', isDefault: false },
  { id: '4', type: 'amex', label: 'American Express', lastFour: '1000', expDate: '03/28', isDefault: false },
];

export const paymentOptions = [
  { value: 'cash', label: 'Cash' },
  { value: 'mastercard', label: 'Mastercard', detail: '8354' },
  { value: 'card', label: 'Debit or Credit Card' },
];
