export interface PostBusinessLocationResponse {
  statusCode: number;
  message: string;
  data: object;
}

export interface BranchInfoResponse {
  pincode?: number;
  status?: string;
  within_geo_limit?: string;
  branchCodes?: string[];
  branchName: string;
  branchCity?: string;
  branchState?: string;
  error?: string;
}

export interface GetBusinessListResponse {
  statusCode: number;
  message: string;
  data: {
    resData: BranchInfoResponse;
  };
}

export interface initialStateBusinessLocation {
  isLoading: boolean;
  isPostingBusinessLocation: boolean;
  isFetchingSM: boolean;
  fetchSMError: string;
  postBusinessLocationData: PostBusinessLocationResponse | undefined;
  postBusinessLocationError: string;
  locationValue: GetBusinessListResponse | undefined;
  locationValueError: string;
  fetchSMData: any | undefined; 
}

export interface PostBusinessLocationRequest {
  business_location: string;
  employee_code: string;
}

export interface GetBusinessSMResponse {
  statusCode: number;
  message: string;
  data: BusinessSMResponse[];
}

export interface BusinessSMResponse {
  name?: number;
  abhfl_emp_id?: string;
  sf_profile?: string;
}