export const DISTRIBUTION_TYPE_OPTIONS = {
  REFERRAL_PARTNER: 'Referral Partner / Connector',
  DSA_DMA: 'DSA/DMA',
};

export interface DistributionTypeRequest {
  distribution_type: string;
  company_type: string;
}

export interface PostDistributionTypeResponse {
  statusCode: number;
  message: string | string[];
  data: object;
}

export interface initialStateDistributionType {
  isLoading: boolean;
  postDistributionTypeData: PostDistributionTypeResponse | undefined;
  postDistributionTypeError: string;
}
