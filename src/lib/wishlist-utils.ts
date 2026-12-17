import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number | null | undefined): string {
  if (price === null || price === undefined) return 'Preço sob consulta';
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(price);
}

export function formatDate(date: string | Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  }).format(new Date(date));
}

export function formatDateTime(date: string | Date): string {
  return new Intl.DateTimeFormat('pt-BR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date));
}

export function slugify(text: string): string {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

export function truncate(text: string, length: number): string {
  if (text.length <= length) return text;
  return text.slice(0, length).trim() + '...';
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function generateId(): string {
  return crypto.randomUUID();
}

export function debounce<T extends (...args: unknown[]) => unknown>(
  fn: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
}

export function getCategoryColor(category: string): string {
  const colors: Record<string, string> = {
    livros: 'nb-badge-books',
    perfumes: 'nb-badge-perfumes',
    higiene: 'nb-badge-hygiene',
    mangas: 'nb-badge-manga',
    ferramentas: 'nb-badge-tools',
    diversos: 'nb-badge-misc',
  };
  return colors[category] || 'nb-badge-books';
}

export function getCategoryLabel(category: string): string {
  const labels: Record<string, string> = {
    livros: 'Livros',
    perfumes: 'Perfumes',
    higiene: 'Higiene e Autocuidado',
    mangas: 'Mangás',
    ferramentas: 'Ferramentas',
    diversos: 'Diversos',
  };
  return labels[category] || category;
}

export function getCategoryIcon(category: string): string {
  const icons: Record<string, string> = {
    livros: 'book-open',
    perfumes: 'spray-can',
    higiene: 'droplets',
    mangas: 'book-marked',
    ferramentas: 'wrench',
    diversos: 'gift',
  };
  return icons[category] || 'package';
}

export function getStatusColor(status: string): string {
  const colors: Record<string, string> = {
    available: 'nb-status-available',
    reserved: 'nb-status-reserved',
    gifted: 'nb-status-gifted',
  };
  return colors[status] || 'nb-status-available';
}

export function getStatusLabel(status: string): string {
  const labels: Record<string, string> = {
    available: 'Disponível',
    reserved: 'Reservado',
    gifted: 'Presenteado',
  };
  return labels[status] || status;
}