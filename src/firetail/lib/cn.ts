import { clsx, type ClassValue } from 'clsx';

/** Joins conditional class names (thin wrapper around clsx). */
export function cn(...inputs: ClassValue[]): string {
  return clsx(inputs);
}
