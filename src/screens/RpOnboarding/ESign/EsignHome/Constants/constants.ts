export interface initialStateReqStampPaper {
  isLoadingGetSignedPdf: boolean;
  dataGetSignedPdf: ResponseGetSignedPdf | undefined;
  errorGetSignedPdf: string;
}

export interface ResponseGetSignedPdf {
  statusCode: number;
  message: string;
  data: {
    content: string;
    reference_id: number;
    pdf_url: string;
  };
}
