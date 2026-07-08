export interface UpiDetails {
  upiId: string;
  naam?: string;
  amount?: number;
  note?: string;
}

const UPI_ID_REGEX = /^[a-zA-Z0-9.\-_]{2,49}@[a-zA-Z][a-zA-Z0-9.\-]{1,64}$/;

export function isValidUpiId(upiId: string): boolean {
  return UPI_ID_REGEX.test(upiId.trim());
}

export function buildUpiLink({ upiId, naam, amount, note }: UpiDetails): string {
  const params = new URLSearchParams();
  params.set('pa', upiId.trim());
  if (naam && naam.trim()) params.set('pn', naam.trim());
  if (amount && amount > 0) params.set('am', amount.toFixed(2));
  params.set('cu', 'INR');
  if (note && note.trim()) params.set('tn', note.trim().slice(0, 80));
  return `upi://pay?${params.toString()}`;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('hi-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 2,
  }).format(amount);
}
