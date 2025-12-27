export interface initialStateCEPinCode {
  isLoading: boolean;
  ceAddressList: FetchAddressResponse | undefined;
  ceAddressListError: string;
  isLoadingSaveAddress: boolean;
  postAddressData: PostAddressResponse | undefined;
  postAddressError: string;
}

export interface FetchAddressRequest {
  search_text: string;
}

export interface SuggestedLocation {
  type?: string;
  placeAddress: string;
  eLoc?: string;
  placeName: string;
  alternateName?: string;
  keywords?: string[];
  orderIndex?: number;
  suggester?: string;
}

export interface FetchAddressResponse {
  statusCode: number;
  message: string;
  data: {
    suggestedLocations: SuggestedLocation[];
    status: boolean;
    responseCode: number;
    message: string;
  };
}

export interface PostAddressResponse {
  statusCode: number;
  message: string;
  data: object;
}

export interface PostAddressRequest {
  lead_id: number;
  address: string;
}
