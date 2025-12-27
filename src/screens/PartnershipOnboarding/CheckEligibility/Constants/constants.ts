
// verify pan number

export interface VerifyPanCardDetailsRequest {
    leadId: number;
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
// verify pincode deatils
export interface VerifyPincodeDetailsRequest {
    pincode: number;
}

export interface VerifyPincodeDetailsResponse {
    statusCode: number;
    message: string;
    data: {
        status: boolean;
        [key: string]: any;
    };
}

export interface InitialStateVerifyPincodeDetails {
    isLoading: boolean;
    verificationData?: VerifyPincodeDetailsResponse;
    error?: string;
}
