import { describe, expect, it } from 'vitest';

import { parseLabels, stringifyLabels } from '../utils/parsers';

describe('parseLabels', () => {
  it('должен преобразовать строку с разделителями в массив объектов', () => {
    const input = 'раз; два; три';
    const result = parseLabels(input);

    expect(result).toEqual([{ text: 'раз' }, { text: 'два' }, { text: 'три' }]);
  });

  it('должен обрезать пробелы', () => {
    const input = 'один ;  два  ;   три   ';
    const result = parseLabels(input);

    expect(result).toEqual([{ text: 'один' }, { text: 'два' }, { text: 'три' }]);
  });

  it('должен игнорировать пустые элементы', () => {
    const input = 'раз;;два;';
    const result = parseLabels(input);

    expect(result).toEqual([{ text: 'раз' }, { text: 'два' }]);
  });

  it('должен возвращать пустой массив для пустой строки', () => {
    expect(parseLabels('')).toEqual([]);
    expect(parseLabels('   ')).toEqual([]);
  });

  it('должен работать с одним элементом без разделителя', () => {
    expect(parseLabels('один')).toEqual([{ text: 'один' }]);
  });
});

describe('stringifyLabels', () => {
  it('должен преобразовать массив объектов в строку', () => {
    const input = [{ text: 'раз' }, { text: 'два' }, { text: 'три' }];
    expect(stringifyLabels(input)).toBe('раз; два; три');
  });

  it('должен возвращать пустую строку для null', () => {
    expect(stringifyLabels(null)).toBe('');
  });

  it('должен возвращать пустую строку для пустого массива', () => {
    expect(stringifyLabels([])).toBe('');
  });
});
