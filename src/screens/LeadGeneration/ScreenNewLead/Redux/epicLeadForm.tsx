// This is optional for just storing values, but often in flows you want to send this info to an API or process side-effects (e.g., when user clicks "Verify" after autofill).


// import { Observable, from, of } from 'rxjs';
// import { catchError, debounceTime, filter, map, mergeMap, takeUntil } from 'rxjs/operators';
// import { fetchMobileOtp, fetchedMobileOtp, errorFetchingMobileOtp } from './sliceMobileVerification';
// import { setLeadForm } from './sliceLeadForm';
// import { makePostRequest } from '@services/network/interceptor';
// import { MobileVerificationResponse, SendOtpRequest } from '../Constants/constants';

// // Async call to your OTP API
// async function _sendMobileOtp(data: SendOtpRequest): Promise<MobileVerificationResponse> {
//   const url = 'https://finversedev.adityabirlacapital.com/api/v1/partner-ship/mobile/send-otp';
//   const result = await makePostRequest<MobileVerificationResponse>(url, data);
//   return result.data;
// }

// // Epic to listen to fetchMobileOtp action, trigger API, store results
// export const epicFetchMobileOtp = (action$: Observable<any>) =>
//   action$.pipe(
//     filter(fetchMobileOtp.match),
//     debounceTime(250),
//     map(x => x.payload),
//     mergeMap(data =>
//       from(_sendMobileOtp(data)).pipe(
//         mergeMap((res: MobileVerificationResponse) => {
//           if (res?.statusCode === 200 && res.data?.status) {
//             return of(fetchedMobileOtp(res));
//           }
//           return of(errorFetchingMobileOtp(res.message || 'Failed to send OTP'));
//         }),
//         takeUntil(action$.pipe(filter(fetchMobileOtp.match))),
//         catchError((error: any) => {
//           return of(errorFetchingMobileOtp(error?.message || 'API Error'));
//         }),
//       )
//     )
//   );
