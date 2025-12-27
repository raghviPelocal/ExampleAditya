export interface LoginResponse {
  statusCode: number;
  message: string;
  data: RespData;
}

export interface Data {
  statusCode: number;
  data: RespData;
}

export interface RespData {
  idToken: string;
  accessToken: string;
}

export interface initialStateLogin {
  isLoadingLogin: boolean;
  loginResponse: LoginResponse | undefined;
  loginError: string;
  //
  isLoadingToken: boolean;
  tokenResponse: ResponseGetToken | undefined;
  tokenError: string;
  //
  isLoadingGetDashboardData: boolean;
  getDashboardDataResponse: GetDashboardDataResponse | undefined;
  getDashboardDataError: string;
}
export interface ResponseGetToken {
  _id: string;
}
export interface RequestGetLogin {
  code: string;
}

export interface RequestGetDashboardData {
  session_id: string;
  token: string;
}

export interface GetDashboardDataResponse {
  statusCode: number;
  message: string;
  data: Data;
}

export interface Data {
  status: boolean;
  responseCode: number;
  userData: UserData;
  //userInfo: UserInfo;
}

export interface UserData {
  id: number;
  mobile_otp: any;
  firstname: any;
  lastname: any;
  email: string;
  role_id: number;
  permissions: any[];
  token: string;
}

// export interface GetDashboardDataResponse {
//   statusCode: number;
//   message: string;
//   data: RespData;
// }

// export interface DataGetDashboardData {
//   statusCode: number;
//   data: RespGetDashboardData;
// }

// export interface RespGetDashboardData {
//   idToken: string;
//   accessToken: string;
// }
