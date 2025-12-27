// verify pan number

export interface VerifyPanCardDetailsRequest {
    leadId: number;
    ca_id: number;
    firstName: string;
    panNumber: string;
}

export interface VerifyPanCardDetailsResponse {
    statusCode: number;
    message: string;
    data: any; // Adjust to your actual response structure
}

export interface InitialStateVerifyPanCardDetails {
    isLoading: boolean;
    verificationData?: VerifyPanCardDetailsResponse;
    error?: string;
}