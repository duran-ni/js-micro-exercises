import { checkEnglishWord } from './word-exist/string-validator.js';

// Selección de los nodos del DOM por su identificador único
const validatorInput = document.getElementById('validator-input');
const validatorBtn = document.getElementById('validator-btn');
const validatorResult = document.getElementById('validator-result');

/**
 * Handles the application logic during user interaction with the interface.
 */
function handleValidation() {
  const textToValidate = validatorInput.value;

  // Ejecutar el algoritmo validado mediante la suite de tests
  const isValid = checkEnglishWord(textToValidate);

  // Limpieza de modificadores de estado previos de BEM
  validatorResult.classList.remove('c-validator__result--success', 'c-validator__result--error');

  // Renderizado condicional del feedback e inyección de estilos de estado
  if (isValid) {
    validatorResult.textContent = 'Success! The text contains the complete word "English".';
    validatorResult.classList.add('c-validator__result--success');
  } else {
    validatorResult.textContent = 'Error: The word "English" was not detected in the correct order.';
    validatorResult.classList.add('c-validator__result--error');
  }
}

// Declaración del escuchador de eventos en lugar de usar onclick en el HTML
validatorBtn.addEventListener('click', handleValidation);