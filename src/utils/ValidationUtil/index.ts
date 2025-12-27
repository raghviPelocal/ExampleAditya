export function validatePanCard(panNumber: string): boolean {
  // Regular expression to match PAN card format
  const panRegex = /^([A-Z]){5}([0-9]){4}([A-Z]){1}?$/;

  // Check if the provided PAN number matches the format
  if (!panRegex.test(panNumber)) {
    return false;
  }
  return true;
}

export function convertMonthsToYears(months: string): string {
  if (months === '' || isNaN(Number(months))) {
    return '';
  }
  const monthsNumber = parseInt(months, 10);
  const decimalYears = monthsNumber / 12;
  const roundedYears = decimalYears.toFixed(1);
  const formattedYears = parseFloat(roundedYears).toString(); // Remove trailing decimal if it's .0
  return `${formattedYears} Years`;
}

export function validateURL(url) {
  const urlRegex =
    /^(https?:\/\/)?([a-zA-Z0-9_-]+(\.[a-zA-Z0-9_-]+)+)(:\d+)?(\/[a-zA-Z0-9._~-]*)*(\?[a-zA-Z0-9=&%_.-]*)?(#[-a-zA-Z0-9_]*)?$/;
  return urlRegex.test(url);
}
