import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {AxiosError} from 'axios';
import {
  abhflUserRequest,
  CreateUserAbhflResponse,
  initialStateLoadingScreen,
  RequestGetUserInfo,
  ResponseGetUserInfo,
} from '../Constants/constants';

const initialState: initialStateLoadingScreen = {
  isLoadingGetUserInfo: false,
  dataGetGetUserInfo: undefined,
  errorGetGetUserInfo: '',
  isCratingAbhflUser: false,
  abhflUserData: undefined,
  errorAbhflUserData: '',
  isLoadingGetUserInfoFinal: false,
  dataGetGetUserInfoFinal: undefined,
  errorGetGetUserInfoFinal: '',
};

const sliceLoadingScreen = createSlice({
  name: 'sliceLoadingScreen',
  initialState,
  reducers: {
    fetchGetUserInfo(state, _action: PayloadAction<RequestGetUserInfo>) {
      return {
        ...state,
        isLoadingGetUserInfo: true,
        errorGetUserInfo: '',
      };
    },
    fetchedGetUserInfo(state, action: PayloadAction<ResponseGetUserInfo>) {
      return {
        ...state,
        isLoadingGetUserInfo: false,
        dataGetGetUserInfo: action.payload,
      };
    },
    errorFetchingGetUserInfo(
      state,
      action: PayloadAction<AxiosError<ResponseGetUserInfo> | string>,
    ) {
      return {
        ...state,
        isLoadingGetUserInfo: false,
        errorGetUserInfo:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },

    fetchGetUserInfoFinal(state) {
      return {
        ...state,
        isLoadingGetUserInfoFinal: true,
        errorGetUserInfoFinal: '',
      };
    },
    fetchedGetUserInfoFinal(state, action: PayloadAction<ResponseGetUserInfo>) {
      return {
        ...state,
        isLoadingGetUserInfoFinal: false,
        dataGetGetUserInfoFinal: action.payload,
      };
    },
    errorFetchingGetUserInfoFinal(
      state,
      action: PayloadAction<AxiosError<ResponseGetUserInfo> | string>,
    ) {
      return {
        ...state,
        isLoadingGetUserInfoFinal: false,
        errorGetUserInfoFinal:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },

    clearGetUserInfoData(state) {
      return {
        ...state,
        isLoadingGetUserInfo: false,
        dataGetUserInfo: undefined,
        errorGetUserInfo: '',
        isLoadingGetUserInfoFinal: false,
        dataGetUserInfoFinal: undefined,
        errorGetUserInfoFinal: '',
      };
    },

    createAbhflUser(state, _action: PayloadAction<abhflUserRequest>) {
      return {
        ...state,
        isCratingAbhflUser: true,
        errorAbhflUserData: '',
      };
    },
    createdAbhflUser(state, action: PayloadAction<CreateUserAbhflResponse>) {
      return {
        ...state,
        isCratingAbhflUser: false,
        abhflUserData: action.payload,
      };
    },
    errorCreateAbhflUser(
      state,
      action: PayloadAction<AxiosError<CreateUserAbhflResponse> | string>,
    ) {
      return {
        ...state,
        isCratingAbhflUser: false,
        errorAbhflUserData:
          typeof action.payload === 'string' ? action.payload : '',
      };
    },
    clearAbhflUser(state) {
      return {
        ...state,
        isCratingAbhflUser: false,
        abhflUserData: undefined,
        errorAbhflUserData: '',
      };
    },
  },
});

export const reducerLoadingScreen = sliceLoadingScreen.reducer;
export const {
  fetchGetUserInfo,
  fetchedGetUserInfo,
  errorFetchingGetUserInfo,
  fetchGetUserInfoFinal,
  fetchedGetUserInfoFinal,
  errorFetchingGetUserInfoFinal,
  clearGetUserInfoData,
  createAbhflUser,
  createdAbhflUser,
  errorCreateAbhflUser,
  clearAbhflUser,
} = sliceLoadingScreen.actions;

export type ActionLoadingScreen =
  | ReturnType<typeof fetchGetUserInfo>
  | ReturnType<typeof fetchedGetUserInfo>
  | ReturnType<typeof errorFetchingGetUserInfo>
  | ReturnType<typeof clearGetUserInfoData>
  | ReturnType<typeof createAbhflUser>
  | ReturnType<typeof createdAbhflUser>
  | ReturnType<typeof errorCreateAbhflUser>
  | ReturnType<typeof fetchGetUserInfoFinal>
  | ReturnType<typeof fetchedGetUserInfoFinal>
  | ReturnType<typeof errorFetchingGetUserInfoFinal>
  | ReturnType<typeof clearAbhflUser>;
