import { describe, test, expect } from 'vitest';
import { checkEnglishWord } from '../../src/word-exist/js/string-validator.js';

describe('String Validator - checkEnglishWord()', () => {
  test('should return true when the word English is present in lowercase', () => {
    expect(checkEnglishWord('abcenglishdef')).toBe(true);
  });

  test('should return true when the word English has mixed case characters', () => {
    expect(checkEnglishWord('abceNglisHdef')).toBe(true);
  });

  test('should return false when characters are not in the correct order', () => {
    expect(checkEnglishWord('abcnEglishsef')).toBe(false);
  });

  test('should return false when the word English is not present at all', () => {
    expect(checkEnglishWord('hello world')).toBe(false);
  });
});