export interface initialStateCePanDetails {
  isLoadingCePanDetails: boolean;
  panDetails: PanDetailsResponse | undefined;
  panDetailsError: string;
}
export interface PanDetailsRequest {
  leadId: number;
  firstName: string;
  panNumber: string;
}

export interface PanDetailsResponse {
  statusCode: number;
  message: string;
  data: Data;
}

export interface Data {
  requestId: string;
  result: Result;
  statusCode: number;
}

export interface Result {
  pan: string;
  name: string;
  firstName: string;
  middleName: string;
  lastName: string;
  gender: string;
  dob: string;
  aadhaarLinked: boolean;
  address: Address;
  mobileNo: string;
  emailId: string;
  profileMatch: ProfileMatch[];
  aadhaarMatch: any;
  isSalaried: boolean;
  isDirector: boolean;
  isSoleProp: boolean;
  status: string;
  issueDate: any;
}

export interface Address {
  buildingName: string;
  locality: string;
  streetName: string;
  pinCode: string;
  city: string;
  state: string;
  country: string;
}

export interface ProfileMatch {
  parameter: string;
  matchScore: number;
  matchResult: boolean;
}
