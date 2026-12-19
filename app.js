import { engToGauss, gaussToEng } from './translation.js';

let settings = {
  "etg": {
      "translate_numbers": true,
      "append_trailing_dash_single_words": false,
  },
  "gte": {
      "smart_punctuation": false,
      "include_untranslated_numbers": false,
      "exclude_numbers": false,
  },
  "global": {
      "extra_encouragement": false,
  }
}

function translateToGauss() {
  const inputText = document.getElementById('input-text').value;
  const translatedText = engToGauss(inputText, settings);
  document.getElementById('translated-text').innerText = translatedText;
}
window.translateToGauss = translateToGauss;

function translateToEnglish() {
  const inputText = document.getElementById('input-text').value;
  const engCharacterOptions = gaussToEng(inputText, settings);
  console.log(engCharacterOptions);
  if (!engCharacterOptions.length){
    document.getElementById('translated-text').innerText = 'Not able to translate (check your spelling?)'
  } else {
    document.getElementById('translated-text').innerText = engCharacterOptions.join('\n');
  }
}
window.translateToEnglish = translateToEnglish;

function easterEgg() {
  const header = document.getElementById('header');
  if (header.innerText === 'Gausslandian Translator') {
    header.innerText = '(4=424) (9=-4 ) +! (1//+4) (9=2=2)';
  } else {
    header.innerText = 'Gausslandian Translator';
  }
}
window.easterEgg = easterEgg;