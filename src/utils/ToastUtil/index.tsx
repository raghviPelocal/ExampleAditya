import {heightPixel} from '@utils/deviceUtils';
import Toast from 'react-native-toast-message';

export function ToastSuccess(message: string) {
  if (message !== '') {
    Toast.show({
      type: 'success',
      text1: message,
      position: 'top',
      topOffset: heightPixel(70),
    });
  }
}

export function ToastError(message: string) {
  if (message !== '') {
    Toast.show({
      type: 'error',
      text1: message,
      position: 'top',
      topOffset: heightPixel(70),
    });
  }
}

export function ToastInformation(message: string) {
  if (message !== '') {
    Toast.show({
      type: 'info',
      text1: message,
      position: 'top',
      topOffset: heightPixel(70),
    });
  }
}
