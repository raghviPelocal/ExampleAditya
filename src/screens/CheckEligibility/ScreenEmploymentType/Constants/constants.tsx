export interface initialStateEmploymentType {
  isLoading: boolean;
  employmentTypeData: EmploymentTypeResponse | undefined;
  employmentTypeError: string;
}

export interface EmploymentTypeVerifyRequest {
  lead_id: number;
  employment_type: string;
}

export interface EmploymentTypeResponse {
  statusCode: number;
  message: string;
  data: object;
}
