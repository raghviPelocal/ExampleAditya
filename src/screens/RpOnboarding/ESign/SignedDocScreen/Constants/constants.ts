export interface initialStateSignedDocScreen {
  isLoadingGetDocketInfo: boolean;
  dataGetDocketInfo: ResponseGetDocketInfo | undefined;
  errorGetDocketInfo: string;
}

export interface ResponseGetDocketInfo {
  statusCode: number;
  message: string;
  data: string;
}

export interface RequestGetDocketInfo {
  docket_id: string;
  document_id: string;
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
