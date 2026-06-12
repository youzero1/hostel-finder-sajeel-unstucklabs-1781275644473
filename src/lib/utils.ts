import { clsx, type ClassValue } from 'clsx';

export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}

export function formatPrice(price: number, currency: string): string {
  const symbols: Record<string, string> = {
    EUR: '€',
    USD: '$',
    AUD: 'A$',
    JPY: '¥',
    BRL: 'R$',
    ZAR: 'R',
  };
  const symbol = symbols[currency] || currency + ' ';
  return `${symbol}${price}`;
}

export function getRatingColor(rating: number): string {
  if (rating >= 9.0) return 'bg-green-500';
  if (rating >= 8.0) return 'bg-lime-500';
  if (rating >= 7.0) return 'bg-yellow-500';
  return 'bg-orange-500';
}

export function getRatingLabel(rating: number): string {
  if (rating >= 9.5) return 'Exceptional';
  if (rating >= 9.0) return 'Superb';
  if (rating >= 8.5) return 'Fabulous';
  if (rating >= 8.0) return 'Very Good';
  return 'Good';
}
