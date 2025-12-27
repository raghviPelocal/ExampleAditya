import {
  Observable,
  catchError,
  debounceTime,
  filter,
  from,
  map,
  mergeMap,
  of,
  takeUntil,
} from 'rxjs';

import {makeGetRequest, makePostRequest} from '@services/network/interceptor';
import {
  InitiateAadharResponse,
  KycStatusResponse,
  SendAadharOtpRequest,
  SendAadharOtpResponse,
  VerifyAadharOtpRequest,
  VerifyAadharOtpResponse,
} from '../Constants/constants';

import {Configs} from '@services/network/Config';
import {
  RpAdhaarDetailsActions,
  errorSendAadharInitiate,
  errorSendAadharOtpDetails,
  errorSendKycStatus,
  errorVerifyAadharDetails,
  sendAadharInitiate,
  sendAadharOtp,
  sendKycStatus,
  sentAadharInitiate,
  sentAadharOtp,
  sentKycStatus,
  setVerifyAadharOtp,
  verifyAadharOtp,
} from './sliceRpAadharDetails';

// initiate e-kyc
async function _sendAdhaarInitiate(): Promise<InitiateAadharResponse> {
  const url = `${Configs.rpOnboarding.aadhar.initiateAadhar}`;
  console.log('URL------------->>>>',url);
  const result = await makeGetRequest<InitiateAadharResponse>(url);
  console.log('result.data-------------------->>',result.data);
  return result.data;
}
export const sendAdhaarInitiate = (
  action$: Observable<RpAdhaarDetailsActions>,
) =>
  action$.pipe(
    filter(sendAadharInitiate.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(_data => {
      return from(_sendAdhaarInitiate()).pipe(
        mergeMap((res: InitiateAadharResponse) => {
          if (res?.statusCode === 200) {
            return of(sentAadharInitiate(res));
          }
          return of(errorSendAadharInitiate(res));
        }),
        takeUntil(action$.pipe(filter(sendAadharInitiate.match))),
        catchError((error: InitiateAadharResponse) => {
          return of(errorSendAadharInitiate(error));
        }),
      );
    }),
  );

//Send Otp
async function _sendAdhaarOtp(
  data: SendAadharOtpRequest,
): Promise<SendAadharOtpResponse> {
  const url = `${Configs.rpOnboarding.aadhar.sendOtp}`;
  const result = await makePostRequest<SendAadharOtpResponse>(url, data);
  return result.data;
}

export const sendAdhaarOtp = (action$: Observable<RpAdhaarDetailsActions>) =>
  action$.pipe(
    filter(sendAadharOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_sendAdhaarOtp(data)).pipe(
        mergeMap((res: SendAadharOtpResponse) => {
          if (res?.statusCode === 200) {
            return of(sentAadharOtp(res));
          }
          return of(errorSendAadharOtpDetails(res));
        }),
        takeUntil(action$.pipe(filter(sentAadharOtp.match))),
        catchError((error: SendAadharOtpResponse) => {
          return of(errorSendAadharOtpDetails(error));
        }),
      );
    }),
  );

//Verify Otp
async function _verifyAdhaarOtp(
  data: VerifyAadharOtpRequest,
): Promise<VerifyAadharOtpResponse> {
  const url = `${Configs.rpOnboarding.aadhar.verifyOtp}`;

  const result = await makePostRequest<VerifyAadharOtpResponse>(url, data);
  return result.data;
}

export const verifyAdhaarOtp = (action$: Observable<RpAdhaarDetailsActions>) =>
  action$.pipe(
    filter(verifyAadharOtp.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(data => {
      return from(_verifyAdhaarOtp(data)).pipe(
        mergeMap((res: VerifyAadharOtpResponse) => {
          if (res?.statusCode === 200) {
            return of(setVerifyAadharOtp(res));
          }
          return of(errorVerifyAadharDetails(res));
        }),
        takeUntil(action$.pipe(filter(verifyAadharOtp.match))),
        catchError((error: VerifyAadharOtpResponse) => {
          return of(errorVerifyAadharDetails(error));
        }),
      );
    }),
  );

//kyc status

//Verify Otp
async function _getKycStatus(): Promise<KycStatusResponse> {
  const url = `${Configs.rpOnboarding.aadhar.getKycStatus}`;
  const result = await makeGetRequest<KycStatusResponse>(url);
  return result.data;
}

export const getKycStatus = (action$: Observable<RpAdhaarDetailsActions>) =>
  action$.pipe(
    filter(sendKycStatus.match),
    debounceTime(250),
    map(x => x.payload),
    mergeMap(_data => {
      return from(_getKycStatus()).pipe(
        mergeMap((res: KycStatusResponse) => {
          if (res?.statusCode === 200) {
            return of(sentKycStatus(res));
          }
          return of(errorSendKycStatus(res));
        }),
        takeUntil(action$.pipe(filter(sendKycStatus.match))),
        catchError((error: KycStatusResponse) => {
          return of(errorSendKycStatus(error));
        }),
      );
    }),
  );
