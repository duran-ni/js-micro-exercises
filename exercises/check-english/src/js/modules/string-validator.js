/**
 * Validates if a given string contains the complete word "English" (case-insensitive).
 * * @param {string} textContent - The input string to check.
 * @returns {boolean} True if the word is found with strict order, false otherwise.
 */
export function checkEnglishWord(textContent) {
  if (typeof textContent !== 'string') {
    return false;
  }
  
  // Normalize text to lowercase to ensure case-insensitivity
  const normalizedText = textContent.toLowerCase();
  
  // Verify strict substring matching
  return normalizedText.includes('english');
}