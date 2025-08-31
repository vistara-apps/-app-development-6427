import { type ClassValue, clsx } from "clsx";

export function cn(...inputs: ClassValue[]) {
  return clsx(inputs);
}

export function formatPrice(price: number, currency: string = 'USDC'): string {
  return `${price.toLocaleString()} ${currency}`;
}

export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

export function truncateAddress(address: string): string {
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
}