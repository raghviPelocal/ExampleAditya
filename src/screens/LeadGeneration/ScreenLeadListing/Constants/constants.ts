export interface initialStateLeadListing {
  isLoadingLeadListing: boolean;
  loadingMore: boolean;
  leadListingData: Lead[];
  leadListingError: string;
  moreListError: string;
  loaderType: string;
  pageNumber: number;
  isPaginationApiStopped: boolean;
  noLeadData: boolean;
}

export interface LeadListingResponse {
  statusCode: number;
  message: string;
  data: {
    leads: Lead[];
    record_count: number;
  };
}
export interface LeadListingRequest {
  page: number;
}

export interface Lead {
  id: number;
  name: string;
  mobile_no: string;
  email: string;
  product: {
    id: number;
    product_name: string;
  };
  varient: {
    id: number;
    varient_name: string;
  };
  sub_varient: {
    id: number;
    sub_varient_name: string;
    push_to: string;
  };
  pincode: number;
  city: string;
  disbursement_date: string;
  proprty_identified: boolean;
  status: string;
  created_at: string;
  updated_at: string;
  is_deleted: boolean;
  loan_amount: string;
  salesforce_lead_id: string;
  rm_name: string;
}

export interface initialStateLeadFilter {
  isLoadingLeadFilter: boolean;
  leadFilterData: Lead[];
  leadFilterError: string;
  pageNumber: number;
  isFilterPagination: boolean;
  noFilterData: boolean;
  initialFilters: {
    iStatus: string;
    iSDate: Date | undefined;
    iEndDate: Date | undefined;
    iSearchString: string;
  };
}
export interface LeadFilterRequest {
  status?: string;
  date?: string;
  searchStr?: string;
}

export interface initialStateLeadStatus {
  isLoadingLeadStatus: boolean;
  leadStatusData: string[];
  leadStatusError: string;
}
export interface LeadStatusResponse {
  statusCode: number;
  message: string;
  data: string[];
}
export interface LeadStatusUpdateResponse {
  statusCode: number;
  message: string;
  data: any;
}
export interface LeadStatusSyncResponse {
  statusCode: number;
  message: string;
  data: any;
}
export interface LeadStatusUpdateRequest {
  leadId: number;
}
export interface LeadStatusSyncRequest {
  leadId: number;
}

export interface LosSyncResponse {
  statusCode: number;
  message: string;
  data: any;
}
export interface LosSyncRequest {
  leadId: number;
}
