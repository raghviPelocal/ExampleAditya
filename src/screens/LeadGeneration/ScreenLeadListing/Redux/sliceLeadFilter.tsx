import {createSlice, PayloadAction} from '@reduxjs/toolkit';
import {
  initialStateLeadFilter,
  Lead,
  LeadFilterRequest,
  LeadListingResponse,
} from '../Constants/constants';

const initialState: initialStateLeadFilter = {
  isLoadingLeadFilter: false,
  leadFilterData: [],
  leadFilterError: '',
  pageNumber: 1,
  isFilterPagination: false,
  noFilterData: false,
  //
  initialFilters: {
    iStatus: '',
    iSDate: undefined,
    iEndDate: undefined,
    iSearchString: '',
  },
};

const sliceLeadFilter = createSlice({
  name: 'sliceLeadFilter',
  initialState,
  reducers: {
    setInitialFilter(state, action: PayloadAction<any>) {
      return {
        ...state,
        initialFilters: action.payload,
      };
    },
    fetchLeadFilterData(state, action: PayloadAction<LeadFilterRequest>) {
      return {
        ...state,
        isLoadingLeadFilter: true,
        leadFilterError: '',
        filterPayLoad: action.payload,
      };
    },
    fetchedLeadFilterData(state, action: PayloadAction<Lead[]>) {
      return {
        ...state,
        isLoadingLeadFilter: false,
        leadFilterData: action.payload,
      };
    },
    setFilterPageNumber(state) {
      return {
        ...state,
        pageNumber: state.pageNumber + 1,
      };
    },
    isFilterPaginationEnd(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        isFilterPagination: action.payload,
      };
    },
    isNoFilterData(state, action: PayloadAction<boolean>) {
      return {
        ...state,
        noFilterData: action.payload,
      };
    },
    errorFetchLeadFilterData(
      state,
      action: PayloadAction<LeadListingResponse>,
    ) {
      return {
        ...state,
        isLoadingLeadFilter: false,
        leadFilterError: action.payload.message,
        isFilterPagination: false,
      };
    },
    clearLeadFilterData() {
      return initialState;
    },
  },
});

export const reducerLeadFilterData = sliceLeadFilter.reducer;
export const {
  fetchLeadFilterData,
  fetchedLeadFilterData,
  errorFetchLeadFilterData,
  clearLeadFilterData,
  setFilterPageNumber,
  isFilterPaginationEnd,
  isNoFilterData,
  setInitialFilter,
} = sliceLeadFilter.actions;

export type LeadFilterDataActions =
  | ReturnType<typeof fetchLeadFilterData>
  | ReturnType<typeof fetchedLeadFilterData>
  | ReturnType<typeof clearLeadFilterData>
  | ReturnType<typeof setFilterPageNumber>
  | ReturnType<typeof isFilterPaginationEnd>
  | ReturnType<typeof isNoFilterData>
  | ReturnType<typeof setInitialFilter>
  | ReturnType<typeof errorFetchLeadFilterData>;
