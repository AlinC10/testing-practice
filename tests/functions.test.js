import {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} from '../src/functions';

describe('capitalize', () => {
  test('returns a capitalized string', () => {
    expect(capitalize('dsad')).toBe('Dsad');
    expect(capitalize('dasfd dsa')).toBe('Dasfd dsa');
    expect(capitalize('.fafafd')).toBe('.fafafd');
  });
  test('empty string', () => {
    expect(() => capitalize('')).toThrow(Error);
    expect(() => capitalize(null)).toThrow(Error);
  });
});

describe('reverse string', () => {
  test('returns a reversed string', () => {
    expect(reverseString('Bear')).toBe('raeB');
    expect(reverseString('racecar')).toBe('racecar');
    expect(reverseString('123')).toBe('321');
  });
  test('empty string', () => {
    expect(() => reverseString(null)).toThrow('The paramenter is not a string');
  });
});

describe('calculator object', () => {
  test('run sum', () => {
    expect(calculator.add(2, 3)).toBe(5);
    expect(calculator.add('3', 2)).toBe(5);
  });
  test('error sum', () => {
    expect(() => calculator.add('b', 2)).toThrow('NaN');
    expect(() => calculator.add(NaN, 2)).toThrow('NaN');
  });

  test('run subtract', () => {
    expect(calculator.subtract(2, -3)).toBe(5);
  });

  test('run divide', () => {
    expect(calculator.divide(9, 3)).toBe(3);
  });
  test('error divide', () => {
    expect(() => calculator.divide(5, '0')).toThrow('b === 0');
  });

  test('multiply', () => {
    expect(calculator.multiply(0, 4)).toBe(0);
    expect(calculator.multiply(2, 3)).toBe(6);
  });
});

describe('caeser cipher', () => {
  test('basic test', () => {
    expect(caesarCipher('abc', 3)).toBe('def');
  });
  test('swap z to a', () => {
    expect(caesarCipher('xyz', 3)).toBe('abc');
  });
  test('case preservation', () => {
    expect(caesarCipher('HeLLo', 3)).toBe('KhOOr');
  });
  test('test punctuation', () => {
    expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
  });
});

describe('analyze array', () => {
  test('returns object', () => {
    expect(analyzeArray([1, 8, '3', 4, 2, 6])).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });
  test('throw error', () => {
    expect(() => analyzeArray([3, 'v', 3])).toThrow(
      'The array has elements that are not numbers',
    );
    expect(() => analyzeArray([undefined, 3])).toThrow(
      'The array has elements that are not numbers',
    );
    expect(() => analyzeArray(5)).toThrow("It's not an array");
  });
});
