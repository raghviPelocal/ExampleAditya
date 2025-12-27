import {createSlice, PayloadAction} from '@reduxjs/toolkit';

export interface initialStateType {
  isLoading: boolean;
  isSignedIn: boolean;
}

const initialState: initialStateType = {
  isLoading: false,
  isSignedIn: false,
};

const sliceEx = createSlice({
  name: 'sliceEx',
  initialState,
  reducers: {
    sendOtp(state) {
      return {
        ...state,
        isLoading: true,
      };
    },
    setIsLoggedIn(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        isSignedIn: action.payload,
      };
    },
    // resetAuthState(state) {
    //   console.log("Redux Reset Called!");
    //   return initialState; // <--- Fully reset state when needed
    // },
  },
});

export const reducerEx = sliceEx.reducer;
export const {sendOtp, setIsLoggedIn} = sliceEx.actions;

export type ExActions =
  | ReturnType<typeof sendOtp>
  | ReturnType<typeof setIsLoggedIn>;
