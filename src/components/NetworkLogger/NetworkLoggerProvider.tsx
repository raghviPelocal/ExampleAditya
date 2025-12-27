import React, {useCallback, useEffect, useState, createContext} from 'react';
import ButtonInterceptor from './ButtonInterceptor';
import Config from 'react-native-config';
import {infoLog} from '@utils/LogUtils';

export const NetworkLoggerContext = createContext({});

const TAG = 'NetworkLoggerProvider: ';

const NetworkLoggerProvider = ({children}) => {
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    infoLog(TAG + `logger status -> ${isOpen}`);
  }, [isOpen]);

  const toggleInterceptor = useCallback(() => {
    setOpen(!isOpen);
  }, [isOpen]);

  const mProps = {
    toggleInterceptor,
    isOpen,
  };
  return (
    <NetworkLoggerContext.Provider value={mProps}>
      {children}
      <ButtonInterceptor show={Config.REACT_APP_USE_INTERCEPTOR === 'true'} />
    </NetworkLoggerContext.Provider>
  );
};

export default NetworkLoggerProvider;
