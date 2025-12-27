import {getUniqueId} from 'react-native-device-info';

var deviceId: any;

export const getDeviceId = () => {
  if (!deviceId) {
    deviceId = getUniqueId();
  }
  // console.debug(`Device ID: ${deviceId}`);
  return deviceId;
};
