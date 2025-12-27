export interface CibilScoreResponse {
  statusCode: number;
  message: string;
  data: Data;
}

export interface Data {
  id: number;
  firstname: string;
  status: boolean;
  credit_score: string;
  completed_steps: number;
}

export interface initialStateCreditScore {
  isLoadingCreditScore: boolean;
  creditScoreResponse: CibilScoreResponse | undefined;
  creditScoreError: string;
}
