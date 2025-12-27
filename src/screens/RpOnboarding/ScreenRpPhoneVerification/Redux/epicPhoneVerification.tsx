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

import {makePostRequest} from '@services/network/interceptor';
import {OtpResponse, RpPhoneVerifyRequest} from '../Constants/constants';
import {
  PhoneVerificationActions,
  errorFetchingOtp,
  fetchOtp,
  fetchedOtp,
  setCaptchaImage,
} from './slicePhoneVerification';
import {Configs} from '@services/network/Config';

async function _fetchOtp(data: RpPhoneVerifyRequest): Promise<OtpResponse> {
  const url = `${Configs.rpOnboarding.mobile.sendOtp}`;
  const body = {
    mobile: data?.mobile,
    whatsapp_notification: data?.whatsapp_notification,
    access_from: data?.access_from,

  };
  const result = await makePostRequest<OtpResponse>(url, body);
  return result.data;
}


// when to call the API
// When it hears “fetchOtp”, it uses _fetchOtp to actually make the call.
export const epicFetchOtp = (action$: Observable<PhoneVerificationActions>) =>
  action$.pipe(
// This is a special function that watches all the actions happening in your app.
    filter(fetchOtp.match),
    // Only react to “fetchOtp” actions (ignore all others).
    debounceTime(250),
    // Wait 250 milliseconds to avoid responding to “fetchOtp” too quickly or too many times (helps if the user taps the button fast).
    map(x => x.payload),
    // Grab the data (mobile number, etc.) sent with the action.
    mergeMap(data => {
      console.log('data inside epic----->>',data);
      return from(_fetchOtp(data)).pipe(
        // Start the API request to get the OTP, using the given data.
        mergeMap((res: OtpResponse) => {
          if (res?.statusCode === 200) {
            return of(
              fetchedOtp(res),
              setCaptchaImage(res?.data?.captcha_image),
            );
          }
          return of(errorFetchingOtp(res));
        }),
        takeUntil(action$.pipe(filter(fetchOtp.match))),
        // If a new “fetchOtp” action is fired while this one is still running, cancel the old request (so you don’t process outdated results).
        catchError((error: OtpResponse) => {
          return of(errorFetchingOtp(error));
          // If the API call fails (maybe no internet, server down, etc.):
          // Tell Redux there was an error (errorFetchingOtp(error)).
        }),
      );
    }),
  );
