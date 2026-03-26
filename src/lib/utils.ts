import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatCurrency(amount: number, lang: 'en' | 'am') {
  if (lang === 'am') {
    return `${amount} ብር /ቀን`;
  }
  return `ETB ${amount} /day`;
}