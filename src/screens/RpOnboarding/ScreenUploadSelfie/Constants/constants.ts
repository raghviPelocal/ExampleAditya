export interface initialStateUploadSelfie {
  isLoadingUploadSelfie: boolean;
  dataUploadSelfie: UploadSelfieResponse | undefined;
  errorUploadSelfie: string;
}

export interface UploadSelfieResponse {
  statusCode: number;
  message: string;
  data: {
    profile_photo: string;
    completed_steps: number;
    id: number;
  };
}

export interface UploadSelfieRequest {
  user_profile: FileType;
}

export interface FileType {
  uri: string;
  name: string;
  type: string;
}
