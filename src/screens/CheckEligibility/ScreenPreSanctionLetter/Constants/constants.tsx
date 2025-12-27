export interface initialStatePreSanctionLetter {
  isLoading: boolean;
  preSanctionLetterData: PreSanctionLetterResponse | undefined;
  preSanctionLetterError: string;
}

export interface PreSanctionLetterResponse {
  statusCode: number;
  message: string;
  data: {
    date?: string;
    applied_loan_amount?: string;
    loan_eligibility?: string;
    tenure?: string;
    reference_number?: string;
    emi?: string;
    interest_rate?: string;
    credit_score?: string | null;
  };
}
