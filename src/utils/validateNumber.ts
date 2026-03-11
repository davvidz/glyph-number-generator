export function validateNumber(value: string): string | null {
  if (value.trim() === "") {
    return "Please enter a number";
  }

  const num = Number(value);

  if (Number.isNaN(num)) {
    return "Invalid number";
  }

  if (!Number.isInteger(num)) {
    return "Number must be a natural number";
  }

  if (num < 1 || num > 9999) {
    return "Number must be between 1 and 9999";
  }

  return null;
}
