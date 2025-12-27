import {
  FlatList,
  Image,
  Keyboard,
  SafeAreaView,
  Text,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {useTheme} from '@hooks/global/useTheme';
import {useLocale} from '@hooks/global/useLocale';
import getStyles from './style';
import LogoHeader from '@components/LogoHeader';
import CustomInputField from '@components/CustomInputField';
import {Images} from '@assets/Images';
import {SheetManager} from 'react-native-actions-sheet';
import {useDispatch, useSelector} from 'react-redux';
import {clearAddressList, fetchAddress} from './Redux/slicePinCode';
import {rootState} from '@services/redux/rootState';
import {useIsFocused} from '@react-navigation/native';
import {infoLog} from '@utils/LogUtils';

const TAG = 'ScreenPinCode';

interface AddressListProps {
  data: any;
  handlePress?: () => void;
}

const ComponentAddressList = (props: AddressListProps) => {
  const {data, handlePress} = props;
  const {addressTitle = '', addressSubTitle = ''} = data;
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  return (
    <ErrorBoundary tag="ComponentAddressList">
      <>
        <TouchableOpacity style={styles.listContainer} onPress={handlePress}>
          <View style={styles.listSubContainer}>
            <Image
              source={Images.mapIcon}
              resizeMode="contain"
              style={styles.mapIconStyle}
            />
            <View style={styles.listTextWrapper}>
              <Text style={styles.listTitle}>{addressTitle}</Text>
              <Text style={styles.listSubTitle}>{addressSubTitle}</Text>
            </View>
          </View>
        </TouchableOpacity>
        <View style={styles.listDivider} />
      </>
    </ErrorBoundary>
  );
};

const ScreenPinCode = ({navigation}) => {
  const isFocused = useIsFocused();
  const [listData, setListData] = useState<any>([]);
  const [show, setShow] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [text, setText] = useState<string>('');
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const dispatch = useDispatch();

  const {ceAddressList, isLoading} = useSelector(
    (state: rootState) => state.reducerCEPinCode,
  );

  useEffect(() => {
    if (text?.length >= 3) {
      const textRegex = /^[a-zA-Z0-9]+$/;
      if (!textRegex.test(text.charAt(0))) {
        setError('Enter Valid Input');
        return;
      }
      const requestAddressBody = {
        search_text: text,
      };
      dispatch(fetchAddress(requestAddressBody));
    } else if (text?.length < 3) {
      dispatch(clearAddressList());
      setListData([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  useEffect(() => {
    if (ceAddressList?.statusCode === 200 && text?.length >= 3) {
      if (ceAddressList?.data?.status) {
        if (ceAddressList?.data?.suggestedLocations?.length) {
          // Extracting placeName and placeAddress and setting it to listData
          const newData = ceAddressList?.data?.suggestedLocations?.map(
            (location: any) => ({
              addressTitle: location.placeName,
              addressSubTitle: location.placeAddress,
            }),
          );
          setListData(newData);
        }
      } else {
        setError(ceAddressList?.data?.message);
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ceAddressList]);

  useEffect(() => {
    if (listData?.length > 0) {
      setShow(true);
    } else if (listData?.length === 0) {
      setShow(false);
    }
  }, [listData]);

  useEffect(() => {
    return () => {
      infoLog(`Check Eligibility ${TAG}: Cleanup Function`);
      dispatch(clearAddressList());
      setListData([]);
      setText('');
      setError('');
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  useEffect(() => {
    if (error) {
      setError('');
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [text]);

  return (
    <ErrorBoundary tag={TAG}>
      <TouchableWithoutFeedback onPress={Keyboard.dismiss}>
        <SafeAreaView style={styles.mainContainer}>
          <LogoHeader
            title={t('pinCodeScreen.enterPin')}
            navigation={navigation}
            canGoBack={true}
          />
          <View style={styles.inputWrapper}>
            <CustomInputField
              setValue={setText}
              inputHeader={t('pinCodeScreen.searchAddress')}
              placeHolder={'Search for area, street name...'}
              value={text}
              autoFocus
              isLoading={isLoading}
              error={error}
            />
          </View>
          <View style={styles.mainContainer}>
            {show && (
              <FlatList
                keyboardShouldPersistTaps="always"
                data={listData}
                renderItem={({item}) => {
                  return (
                    <View style={styles.listMainWrapper}>
                      <ComponentAddressList
                        data={item}
                        handlePress={() =>
                          SheetManager.show('checkEligibilityAddress-sheet', {
                            payload: {data: item},
                          })
                        }
                      />
                    </View>
                  );
                }}
              />
            )}
          </View>
        </SafeAreaView>
      </TouchableWithoutFeedback>
    </ErrorBoundary>
  );
};

export default ScreenPinCode;
