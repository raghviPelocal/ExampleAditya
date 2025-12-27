import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateLeadListing,
  Lead,
  //   LeadListingRequest,
  LeadListingResponse,
} from '../Constants/constants';

const initialState: initialStateLeadListing = {
  isLoadingLeadListing: false,
  leadListingData: [],
  leadListingError: '',
  moreListError: '',
  loadingMore: false,
  pageNumber: 1,
  loaderType: '',
  isPaginationApiStopped: false,
  noLeadData: false,
};

const sliceLeadListing = createSlice({
  name: 'sliceLeadListing',
  initialState,
  reducers: {
    fetchLeadListing(state) {
      return {
        ...state,
        isLoadingLeadListing: true,
        leadListingError: '',
      };
    },
    fetchedLeadListing(state, action: PayloadAction<Lead[]>) {
      return {
        ...state,
        isLoadingLeadListing: false,
        leadListingData: action.payload,
      };
    },
    errorFetchLeadListing(state, action: PayloadAction<LeadListingResponse>) {
      return {
        ...state,
        isLoadingLeadListing: false,
        leadListingError: action.payload.message,
        isPaginationApiStopped: false,
      };
    },
    setPageNumber(state) {
      return {
        ...state,
        pageNumber: state.pageNumber + 1,
      };
    },
    stopPaginationApi(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        isPaginationApiStopped: action.payload,
      };
    },
    isNoListData(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        noLeadData: action.payload,
      };
    },
    clearLeadListingData() {
      return initialState;
    },
  },
});

export const reducerLeadListing = sliceLeadListing.reducer;
export const {
  fetchLeadListing,
  fetchedLeadListing,
  errorFetchLeadListing,
  clearLeadListingData,
  setPageNumber,
  stopPaginationApi,
  isNoListData,
} = sliceLeadListing.actions;

export type LeadListingActions =
  | ReturnType<typeof fetchLeadListing>
  | ReturnType<typeof fetchedLeadListing>
  | ReturnType<typeof clearLeadListingData>
  | ReturnType<typeof setPageNumber>
  | ReturnType<typeof stopPaginationApi>
  | ReturnType<typeof isNoListData>
  | ReturnType<typeof errorFetchLeadListing>;
