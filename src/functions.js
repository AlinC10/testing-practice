export function capitalize(str) {
  if (typeof str !== 'string' || !str.length)
    throw new Error('The parameter is not a string');

  str = str.split('');
  str[0] = str[0].toLocaleUpperCase();
  str = str.join('');
  return str;
}

export function reverseString(str) {
  if (typeof str !== 'string' || !str.length)
    throw new Error('The paramenter is not a string');

  return str.split('').reverse().join('');
}

export const calculator = {
  checkType(arr) {
    arr.forEach((num) => {
      if (typeof +num !== 'number' || isNaN(num)) throw new Error('NaN');
    });
  },

  add(a, b) {
    this.checkType([a, b]);

    return +a + +b;
  },

  subtract(a, b) {
    this.checkType([a, b]);

    return +a - +b;
  },

  divide(a, b) {
    this.checkType([a, b]);
    if (+b === 0) throw new Error('b === 0');

    return +a / +b;
  },

  multiply(a, b) {
    this.checkType([a, b]);

    return +a * +b;
  },
};

export function caesarCipher(str, shift) {
  function isUpperCase(char) {
    return char === char.toUpperCase();
  }

  function shiftChar(char, shift, letterType) {
    const numberOfLetters = 26;
    const letterIndex = char.toLowerCase().charCodeAt(0) - 'a'.charCodeAt(0);
    const newLetterCode =
      ((letterIndex + shift) % numberOfLetters) + 'a'.charCodeAt(0);

    return String.fromCharCode(newLetterCode)[letterType]();
  }

  const punctuation = /[./?![\](){}\\,><;'":\s]/;

  str = str.split('');
  for (let i = 0; i < str.length; i++) {
    const char = str[i];
    if (punctuation.test(char) || /\d/.test(char)) continue;

    str[i] = shiftChar(
      char,
      shift,
      isUpperCase(char) ? 'toUpperCase' : 'toLowerCase',
    );
  }

  str = str.join('');
  return str;
}

export function analyzeArray(arr) {
  if (!Array.isArray(arr)) throw new Error("It's not an array");
  if (arr.some((elem) => typeof +elem !== 'number' || isNaN(+elem)))
    throw new Error('The array has elements that are not numbers');

  return {
    average: arr.reduce((total, num) => total + +num, 0) / arr.length,
    min: Math.min(...arr),
    max: Math.max(...arr),
    length: arr.length,
  };
}
