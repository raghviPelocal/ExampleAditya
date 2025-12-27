export interface initialStatePDFViewer {
  isLoadingGetSignedDocument: boolean;
  dataGetSignedDocument: ResponseGetSignedDocument | undefined;
  errorGetSignedDocument: string;
}

export interface ResponseGetSignedDocument {
  statusCode: number;
  message: string;
  data: Data;
}
export interface Data {
  status: string;
  message: string;
  docket_id: string;
  signer_info: SignerInfo[];
  api_response_id: string;
  response_time_stamp: string;
}

export interface SignerInfo {
  signer_ref_id: string;
  signer_id: string;
  document_id: string;
  reference_doc_id: string;
  invitation_link: string;
}

export interface RequestGetSignedDocument {
  reference_id: number;
  stamp_paper_number: string;
  pdf_url: string;
  content: string;
}

// export interface ReqStampPaperResponse {
//   statusCode: number;
//   message: string;
//   data: ReqStampPaperData;
// }

// export interface ReqStampPaperData {
//   status: string;
//   message: string;
//   error_code: string;
//   reference_id: number;
//   transaction_id: string;
//   order_id: string;
// }

// {
//     "statusCode": 200,
//     "message": "Request success",
//     "data": {
//       "status": "success",
//       "message": "Your stamp paper request will be accepted once the payment is done.",
//       "error_code": "ds-152",
//       "reference_id": 1711621507469,
//       "transaction_id": "TXNM1ELLDJU3H",
//       "order_id": "ABFL23391288"
//     }
//   }
