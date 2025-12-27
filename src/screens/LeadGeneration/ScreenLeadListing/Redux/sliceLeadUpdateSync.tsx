import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  LeadStatusSyncRequest,
  LeadStatusUpdateRequest,
  LeadStatusUpdateResponse,
  LosSyncRequest,
  LosSyncResponse,
} from '../Constants/constants';

interface initialState {
  isUpdatingLeadStatus: boolean;
  leadUpdateData: LeadStatusUpdateResponse | undefined;
  leadUpdateError: string;
  isSyncingLeadStatus: boolean;
  leadSyncData: [];
  leadSyncError: string;
  //los Sync
  isLosSyncing: boolean;
  losSyncData: LosSyncResponse | undefined;
  losSyncError: string;
}

const initialState: initialState = {
  isUpdatingLeadStatus: false,
  leadUpdateData: undefined,
  leadUpdateError: '',
  isSyncingLeadStatus: false,
  leadSyncData: [],
  leadSyncError: '',
  //los Sync
  isLosSyncing: false,
  losSyncData: undefined,
  losSyncError: '',
};

const sliceLeadUpdateSync = createSlice({
  name: 'sliceLeadUpdateSync',
  initialState,
  reducers: {
    updateLeadStatus(state, _action: PayloadAction<LeadStatusUpdateRequest>) {
      return {
        ...state,
        isUpdatingLeadStatus: true,
        leadUpdateError: '',
      };
    },
    updatedLeadStatus(state, action: PayloadAction<LeadStatusUpdateResponse>) {
      return {
        ...state,
        isUpdatingLeadStatus: false,
        leadUpdateData: action.payload,
      };
    },
    errorUpdateLeadStatus(state, action: PayloadAction<any>) {
      return {
        ...state,
        isUpdatingLeadStatus: false,
        leadUpdateError: action.payload.message,
      };
    },
    syncLeadStatus(state, _action: PayloadAction<LeadStatusSyncRequest>) {
      return {
        ...state,
        isSyncingLeadStatus: true,
        leadSyncError: '',
      };
    },
    syncedLeadStatus(state, action: PayloadAction<any>) {
      return {
        ...state,
        isSyncingLeadStatus: false,
        leadSyncData: action.payload,
      };
    },
    errorSyncLeadStatus(state, action: PayloadAction<any>) {
      return {
        ...state,
        isSyncingLeadStatus: false,
        leadSyncError: action.payload.message,
      };
    },
    clearUpdateLeadStatus(state) {
      return {
        ...state,
        isUpdatingLeadStatus: false,
        leadUpdateData: undefined,
        leadUpdateError: '',
      };
    },
    clearSyncLeadStatus(state) {
      return {
        ...state,
        isSyncingLeadStatus: false,
        leadSyncData: [],
        leadSyncError: '',
      };
    },

    fetchLosSync(state, _action: PayloadAction<LosSyncRequest>) {
      return {
        ...state,
        isLosSyncing: true,
        losSyncError: '',
      };
    },
    fetchedLosSync(state, action: PayloadAction<LosSyncResponse>) {
      return {
        ...state,
        isLosSyncing: false,
        losSyncData: action.payload,
      };
    },
    errorFetchLosSync(state, action: PayloadAction<LosSyncResponse>) {
      return {
        ...state,
        isLosSyncing: false,
        losSyncError: action.payload.message,
      };
    },
    clearLosSync(state) {
      return {
        ...state,
        isLosSyncing: false,
        losSyncData: undefined,
        losSyncError: '',
      };
    },
  },
});

export const reducerLeadUpdateSync = sliceLeadUpdateSync.reducer;
export const {
  updateLeadStatus,
  updatedLeadStatus,
  errorUpdateLeadStatus,
  syncLeadStatus,
  syncedLeadStatus,
  errorSyncLeadStatus,
  clearUpdateLeadStatus,
  clearSyncLeadStatus,
  fetchLosSync,
  fetchedLosSync,
  errorFetchLosSync,
  clearLosSync,
} = sliceLeadUpdateSync.actions;

export type LeadUpdateSyncActions =
  | ReturnType<typeof updateLeadStatus>
  | ReturnType<typeof updatedLeadStatus>
  | ReturnType<typeof errorUpdateLeadStatus>
  | ReturnType<typeof syncLeadStatus>
  | ReturnType<typeof syncedLeadStatus>
  | ReturnType<typeof errorSyncLeadStatus>
  | ReturnType<typeof clearUpdateLeadStatus>
  | ReturnType<typeof clearSyncLeadStatus>
  | ReturnType<typeof fetchLosSync>
  | ReturnType<typeof fetchedLosSync>
  | ReturnType<typeof errorFetchLosSync>
  | ReturnType<typeof clearLosSync>;
