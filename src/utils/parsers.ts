import type { LabelItem } from '@/types/account.types';

/**
 * Преобразует строку с разделителями ; в массив объектов { text: string }
 * Пример: "раз;два;три" → [{ text: "раз" }, { text: "два" }, { text: "три" }]
 */
export function parseLabels(labels: string): LabelItem[] {
  if (!labels || !labels.trim()) return [];

  return labels
    .split(';')
    .map((label) => label.trim())
    .filter((label) => label.length > 0)
    .map((label) => ({ text: label }));
}

/**
 * Преобразует массив меток обратно в строку для отображения
 */
export function stringifyLabels(labels: LabelItem[] | null): string {
  if (!labels || labels.length === 0) return '';
  return labels.map((item) => item.text).join('; ');
}

/**
 * Валидация длины метки (макс 50 символов)
 */
export function validateLabelInput(valie: string): string | null {
  if (valie.length > 50) {
    return 'Максимум 50 символов';
  }
  return null;
}
