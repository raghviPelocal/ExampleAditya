export interface initialStateCENetMonthSalary {
  isLoading: boolean;
  ceNetMonthSalaryData: CENetMonthSalaryResponse | undefined;
  ceNetMonthSalaryError: string;
}

export interface CENetMonthSalaryRequest {
  lead_id: number;
  monthly_salary: number;
}

export interface CENetMonthSalaryResponse {
  statusCode: number;
  message: string;
  data: object;
}
