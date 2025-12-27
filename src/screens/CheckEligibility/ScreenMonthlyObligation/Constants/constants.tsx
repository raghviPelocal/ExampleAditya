export interface initialStateCEMonthlyObligation {
  isLoading: boolean;
  ceMonthlyObligationData: CEMonthlyObligationResponse | undefined;
  ceMonthlyObligationError: string;
}

export interface CEMonthlyObligationRequest {
  lead_id: number;
  monthly_obligation: number;
}

export interface CEMonthlyObligationResponse {
  statusCode: number;
  message: string;
  data: object;
}
