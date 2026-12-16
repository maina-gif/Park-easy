import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateCharge, getAvailability, normalizePlate, formatPlate } from '../src/parking.js';

test('normaliza e formata placas sem perder os caracteres úteis', () => {
  assert.equal(normalizePlate('abc-1d23'), 'ABC1D23');
  assert.equal(formatPlate('abc1d23'), 'ABC-1D23');
});

test('cobra dez reais até uma hora', () => {
  const result = calculateCharge(0, 60 * 60 * 1000);
  assert.deepEqual(result, { hours: 1, amount: 10 });
});

test('cobra cinco reais por cada hora adicional', () => {
  const result = calculateCharge(0, 3 * 60 * 60 * 1000 + 1);
  assert.deepEqual(result, { hours: 4, amount: 25 });
});

test('calcula vagas ocupadas e disponíveis', () => {
  const result = getAvailability([{ plate: 'ABC1234' }, { plate: 'XYZ9876' }], 20);
  assert.deepEqual(result, { occupied: 2, available: 18, isFull: false });
});

test('identifica estacionamento lotado', () => {
  const vehicles = Array.from({ length: 3 }, (_, index) => ({ plate: `PLACA${index}` }));
  assert.deepEqual(getAvailability(vehicles, 3), { occupied: 3, available: 0, isFull: true });
});
