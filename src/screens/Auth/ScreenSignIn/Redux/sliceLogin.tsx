import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  GetDashboardDataResponse,
  LoginResponse,
  RequestGetDashboardData,
  RequestGetLogin,
  ResponseGetToken,
  initialStateLogin,
} from '../Constants/constants';

const initialState: initialStateLogin = {
  isLoadingLogin: false,
  loginResponse: undefined,
  loginError: '',
  //
  isLoadingToken: false,
  tokenResponse: undefined,
  tokenError: '',
  getDashboardDataError: '',
  getDashboardDataResponse: undefined,
  isLoadingGetDashboardData: false,
};

const sliceLogin = createSlice({
  name: 'sliceLogin',
  initialState,
  reducers: {
    fetchToken(state) {
      return {
        ...state,
        isLoadingToken: true,
      };
    },
    fetchedToken(state, action: PayloadAction<ResponseGetToken>) {
      return {
        ...state,
        isLoadingToken: false,
        tokenResponse: action.payload,
      };
    },
    fetchedTokenError(state, _action: PayloadAction<ResponseGetToken>) {
      return {
        ...state,
        isLoadingToken: false,
        tokenError: 'Token Failed',
      };
    },
    //login
    fetchLogin(state, _action: PayloadAction<RequestGetLogin>) {
      return {
        ...state,
        isLoadingLogin: true,
      };
    },
    fetchedLogin(state, action: PayloadAction<LoginResponse>) {
      return {
        ...state,
        isLoadingLogin: false,
        loginResponse: action.payload,
      };
    },
    fetchedLoginError(state, action: PayloadAction<LoginResponse>) {
      return {
        ...state,
        isLoadingLogin: false,
        loginError: action.payload.message,
      };
    },
    //dashboard data
    fetchGetDashboardData(
      state,
      _action: PayloadAction<RequestGetDashboardData>,
    ) {
      return {
        ...state,
        isLoadingGetDashboardData: true,
      };
    },
    fetchedGetDashboardData(
      state,
      action: PayloadAction<GetDashboardDataResponse>,
    ) {
      return {
        ...state,
        isLoadingGetDashboardData: false,
        getDashboardDataResponse: action.payload,
      };
    },
    errorGetDashboardData(
      state,
      action: PayloadAction<GetDashboardDataResponse>,
    ) {
      return {
        ...state,
        isLoadingGetDashboardData: false,
        getDashboardDataError: action.payload.message,
      };
    },

    clearLoginData(state) {
      return {
        ...state,
        isLoadingLogin: false,
        loginResponse: undefined,
        loginError: '',
        getDashboardDataError: '',
        getDashboardDataResponse: undefined,
        isLoadingGetDashboardData: false,
        isLoadingToken: false,
        tokenError: '',
        tokenResponse: undefined,
      };
    },
  },
});

export const reducerLogin = sliceLogin.reducer;
export const {
  clearLoginData,
  fetchedLoginError,
  fetchedLogin,
  fetchLogin,
  fetchToken,
  fetchedToken,
  fetchedTokenError,
  errorGetDashboardData,
  fetchedGetDashboardData,
  fetchGetDashboardData,
} = sliceLogin.actions;

export type LoginActions =
  | ReturnType<typeof errorGetDashboardData>
  | ReturnType<typeof fetchedGetDashboardData>
  | ReturnType<typeof fetchGetDashboardData>
  | ReturnType<typeof fetchedTokenError>
  | ReturnType<typeof fetchedToken>
  | ReturnType<typeof fetchToken>
  | ReturnType<typeof clearLoginData>
  | ReturnType<typeof fetchedLoginError>
  | ReturnType<typeof fetchedLogin>
  | ReturnType<typeof fetchLogin>;
