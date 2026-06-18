const { add, subtract, multiply, divide } = require("../src/calculator");

describe("calculator", () => {
  describe("addition", () => {
    test("adds two positive numbers", () => {
      expect(add(2, 3)).toBe(5);
    });

    test("adds negative numbers", () => {
      expect(add(-5, -3)).toBe(-8);
    });

    test("adds positive and negative numbers", () => {
      expect(add(10, -3)).toBe(7);
    });

    test("adds zero", () => {
      expect(add(5, 0)).toBe(5);
    });

    test("adds decimal numbers", () => {
      expect(add(2.5, 3.7)).toBeCloseTo(6.2);
    });
  });

  describe("subtraction", () => {
    test("subtracts two positive numbers", () => {
      expect(subtract(7, 2)).toBe(5);
    });

    test("subtracts negative numbers", () => {
      expect(subtract(-5, -3)).toBe(-2);
    });

    test("subtracts resulting in negative", () => {
      expect(subtract(3, 10)).toBe(-7);
    });

    test("subtracts zero", () => {
      expect(subtract(5, 0)).toBe(5);
    });

    test("subtracts from zero", () => {
      expect(subtract(0, 5)).toBe(-5);
    });
  });

  describe("multiplication", () => {
    test("multiplies two positive numbers", () => {
      expect(multiply(4, 3)).toBe(12);
    });

    test("multiplies by zero", () => {
      expect(multiply(10, 0)).toBe(0);
    });

    test("multiplies negative numbers", () => {
      expect(multiply(-4, -3)).toBe(12);
    });

    test("multiplies positive and negative", () => {
      expect(multiply(4, -3)).toBe(-12);
    });

    test("multiplies decimal numbers", () => {
      expect(multiply(2.5, 4)).toBeCloseTo(10);
    });
  });

  describe("division", () => {
    test("divides two positive numbers", () => {
      expect(divide(10, 2)).toBe(5);
    });

    test("divides negative numbers", () => {
      expect(divide(-10, 2)).toBe(-5);
    });

    test("divides resulting in decimal", () => {
      expect(divide(10, 3)).toBeCloseTo(3.33, 2);
    });

    test("throws when dividing by zero", () => {
      expect(() => divide(10, 0)).toThrow("Cannot divide by zero");
    });

    test("divides zero by number", () => {
      expect(divide(0, 5)).toBe(0);
    });
  });
});