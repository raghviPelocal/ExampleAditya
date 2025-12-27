import ActionSheet, {
  SheetManager,
  SheetProps,
} from 'react-native-actions-sheet';
import {View, Text,Platform} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import Checkbox from '@components/Checkbox';
import {useLocale} from '@hooks/global/useLocale';
import CustomButton from '@components/CustomButton';
import {consoleDebug, screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import {
  useNavigation,
  ParamListBase,
  NavigationProp,
} from '@react-navigation/native';
import {Images} from '@assets/Images';
import {useDispatch, useSelector} from 'react-redux';
import {
  clearRpPhoneVerificationData,
  fetchOtp,
} from '../Redux/slicePhoneVerification';
import Toast from 'react-native-toast-message';
import {rootState} from '@services/redux/rootState';
import {ToastError} from '@utils/ToastUtil';

const TnCSheet = (props: SheetProps<'tncRpPhoneVerification-sheet'>) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [checkSelected, setCheckSelected] = useState<boolean>(true);
  const {translate: t} = useLocale();
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const dispatch = useDispatch();
  const mobileNumber = props.payload?.mobNumber || 0;
  const company_type = props.payload?.company_type || '';
  const checkBoxStatus = props?.payload?.whatsapp_notification;
  const {otpData, isLoading} = useSelector(
    (state: rootState) => state.reducerPhoneVerification,
  );

  useEffect(() => {
    if (otpData?.data?.status) {
      SheetManager.hide('tncRpPhoneVerification-sheet');
      setTimeout(() => {
        navigation.navigate('ScreenRpPhoneOtp', {
          mobile: mobileNumber,
          company_type,
        });
      }, 250);
    } else {
      if (otpData?.message !== '') {
        if (otpData?.data?.responseCode === 104) {
          SheetManager.hide('tncRpPhoneVerification-sheet');
        }
        ToastError(otpData?.message ?? '');
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [otpData]);

  useEffect(() => {
    return () => {
      consoleDebug({tag: 'ScreenRpPhoneVerification Cleanup Function'});
      dispatch(clearRpPhoneVerificationData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <ActionSheet containerStyle={styles.actionContainer} id={props.sheetId}>
      <View>
        <Text style={styles.text1}>{t('tncModule.headerText')}</Text>
        <View style={styles.content}>
          <View style={styles.checkBoxContainer}>
            <Checkbox
              isSelected={checkSelected}
              setSelected={setCheckSelected}
              checkedBox={Images.greenChecked}
              uncheckedBox={Images.greenUnchecked}
              // containerStyle={{alignItems: 'flex-end',backgroundColor: 'red'}}
            />
          </View>
          <View style={styles.contentText}>
            <Text style={styles.text2}>
              {t('tncModule.text1')}
              <Text style={styles.text3}>{t('tncModule.text2')}</Text>
              {t('tncModule.text4')}
              <Text style={styles.text3}>{t('tncModule.text5')}</Text>
              {t('tncModule.text6')}
              <Text style={styles.text3}>{t('tncModule.text7')}</Text>
              {t('tncModule.text8')}
              <Text style={styles.text3}>{t('tncModule.text9')}</Text>
              {t('tncModule.text10')}
              <Text style={styles.text3}>{t('tncModule.text11')}</Text>
            </Text>
          </View>
        </View>
        <View style={styles.btnContainer}>
          <CustomButton
            isLoading={isLoading}
            title={t('tncModule.btnText1')}
            buttonWidth={screen.w * 0.85}
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonPurple}
            handleButtonPress={() => {
              if (!checkSelected) {
                Toast.show({
                  type: 'error',
                  text1: 'You must agree with the terms and conditions',
                  position: 'top',
                  topOffset: 70,
                });
              } else {
                const requestBody = {
                  mobile: mobileNumber,
                  whatsapp_notification: checkBoxStatus,
                  access_from: Platform.OS === 'android' ? 'android' : 'ios',
                };
                dispatch(fetchOtp(requestBody));
              }
            }}
          />
        </View>
      </View>
    </ActionSheet>
  );
};

export default TnCSheet;
