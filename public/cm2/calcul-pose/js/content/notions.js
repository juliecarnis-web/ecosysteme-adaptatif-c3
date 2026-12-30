// Les 10 notions de la progression « Calcul posé CM2 » (numéros 0 à 9 ; le manuel les numérote 14 à 23).
// preset : réglages du générateur proposés quand on part de cette notion.
export const NOTIONS = [
  { id: '0', n: 0, title: 'Addition et soustraction d’entiers', short: 'Addition et soustraction d’entiers', manuel: 14, preset: { op: 'add', types: ['int'], exp: 4 } },
  { id: '1', n: 1, title: 'Additionner des entiers à un décimal', short: 'Additionner des entiers à un décimal', manuel: 15, preset: { op: 'add', types: ['mix'], decs: 2, exp: 3 } },
  { id: '2', n: 2, title: 'Additionner des décimaux', short: 'Additionner des décimaux', manuel: 16, preset: { op: 'add', types: ['dec'], decs: 2, exp: 3 } },
  { id: '3', n: 3, title: 'Soustraire des décimaux sans retenue et avec retenue', short: 'Soustraire des décimaux', manuel: 17, preset: { op: 'sub', types: ['dec', 'mix'], decs: 2, exp: 3 } },
  { id: '4', n: 4, title: 'Multiplier deux entiers', short: 'Multiplier deux entiers', manuel: 18, preset: { op: 'mul', types: ['int'], mulDigits: 2, exp: 4 } },
  { id: '5', n: 5, title: 'Multiplier un nombre décimal par un entier', short: 'Multiplier un décimal par un entier', manuel: 19, preset: { op: 'mul', types: ['mix'], mulDigits: 1, decs: 2, exp: 3 } },
  { id: '6', n: 6, title: 'Multiplier deux nombres décimaux', short: 'Multiplier deux décimaux', manuel: 20, preset: { op: 'mul', types: ['dec'], mulDigits: 2, decs: 2, exp: 2 } },
  { id: '7', n: 7, title: 'Estimer le résultat d’une division', short: 'Estimer le résultat d’une division', manuel: 21, preset: { op: 'div', divMode: 'reste', exp: 2 } },
  { id: '8', n: 8, title: 'Diviser par un nombre à 1 chiffre (1)', short: 'Diviser par un nombre à 1 chiffre', manuel: 22, preset: { op: 'div', divMode: 'reste', exp: 4 } },
  { id: '9', n: 9, title: 'Division décimale par un diviseur à 1 chiffre (2)', short: 'Division décimale (diviseur à 1 chiffre)', manuel: 23, preset: { op: 'div', divMode: 'decimal', decs: 2, exp: 3 } },
];
export const byId = Object.fromEntries(NOTIONS.map((n) => [n.id, n]));
