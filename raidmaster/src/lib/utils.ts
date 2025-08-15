import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import type { Priority, ImpactCategories, Assessment } from "../types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function generateRAIDId(type: string, lastNumber: number = 0): string {
  const prefix = type.charAt(0).toUpperCase();
  const number = (lastNumber + 1).toString().padStart(3, '0');
  return `${prefix}-${number}`;
}

export function calculateAverageSeverity(categories: ImpactCategories): number {
  const values = Object.values(categories);
  const sum = values.reduce((acc, val) => acc + val, 0);
  return sum / values.length;
}

export function calculateRAIDLevel(probability: number, averageSeverity: number): number {
  return probability * averageSeverity;
}

export function getPriority(raidLevel: number): Priority {
  if (raidLevel <= 4) return 'Low';
  if (raidLevel <= 9) return 'Medium-Low';
  if (raidLevel <= 14) return 'Medium-High';
  if (raidLevel <= 20) return 'High';
  return 'Critical';
}

export function getPriorityColor(priority: Priority): string {
  const colors = {
    'Low': 'bg-green-100 text-green-800',
    'Medium-Low': 'bg-yellow-100 text-yellow-800',
    'Medium-High': 'bg-orange-100 text-orange-800',
    'High': 'bg-red-100 text-red-800',
    'Critical': 'bg-purple-100 text-purple-800'
  };
  return colors[priority];
}

export function formatDate(date: Date | string): string {
  const d = typeof date === 'string' ? new Date(date) : date;
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}
