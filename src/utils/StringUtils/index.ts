export function maskString(input: string): string {
  if (input.length <= 4) {
    return input; // Return input string if its length is less than or equal to 4
  }

  const lastFourChars = input.slice(-4); // Get the last four characters
  const maskedChars = '*'.repeat(input.length - 4); // Create the masked characters

  return maskedChars + lastFourChars; // Concatenate masked characters with last four characters
}

export function capitalizeFirstLetter(str: any): string {
  if (typeof str !== 'string' || !str) {
    return '';
  }

  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

export function getCibilLabel(cibilScore: number) {
  if (cibilScore >= -1 && cibilScore <= 549) {
    return 'Poor';
  }
  if (cibilScore >= 550 && cibilScore <= 649) {
    return 'Average';
  }
  if (cibilScore >= 650 && cibilScore <= 749) {
    return 'Good';
  }
  if (cibilScore >= 750 && cibilScore <= 900) {
    return 'Excellent';
  }
  return '';
}
