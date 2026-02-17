import { sortHeroesByHealth } from './index.js';

describe('sortHeroesByHealth', () => {
  test('Нулевое входное значение', () => {
    expect(sortHeroesByHealth(null)).toEqual([]);
  });

  test('Неопределенное входное значение', () => {
    expect(sortHeroesByHealth(undefined)).toEqual([]);
  });

  test('Пустой массив', () => {
    expect(sortHeroesByHealth([])).toEqual([]);
  });

  test('Сортировка в порядке убывания', () => {
    const heroes = [
      { name: 'мечник', health: 10 },
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
    ];
    const expected = [
      { name: 'маг', health: 100 },
      { name: 'лучник', health: 80 },
      { name: 'мечник', health: 10 },
    ];
    expect(sortHeroesByHealth(heroes)).toEqual(expected);
  });

  test('Не изменяет исходный массив', () => {
    const original = [
      { name: 'маг', health: 100 },
      { name: 'мечник', health: 10 },
    ];
    const copy = [...original];
    sortHeroesByHealth(original);
    expect(original).toEqual(copy);
  });

  test('Один герой', () => {
    const heroes = [{ name: 'всадник', health: 50 }];
    expect(sortHeroesByHealth(heroes)).toEqual(heroes);
  });

  test('Одинаковое значение здоровья', () => {
    const heroes = [
      { name: 'герой1', health: 75 },
      { name: 'герой2', health: 75 },
    ];
    const sorted = sortHeroesByHealth(heroes);
    expect(sorted).toEqual(heroes);
  });
});
