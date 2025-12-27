import {useLocale} from '@hooks/global/useLocale';
import {useTheme} from '@hooks/global/useTheme';
import React, {useMemo} from 'react';
import {
  Image,
  ImageSourcePropType,
  ImageStyle,
  Modal,
  Text,
  TextStyle,
  View,
} from 'react-native';
import getStyles from './style';
import {Images} from '@assets/Images';
import CustomButton from '@components/CustomButton';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import {screen} from '@utils/deviceUtils';

interface CustomModalProps {
  visible: boolean;
  noImage?: boolean;
  onClose: () => void;
  modalText: string;
  image?: ImageSourcePropType;
  customImageStyle?: ImageStyle;
  customTextStyle?: TextStyle;
  modalButtonTitle?: string;
  children?: any;
}

const CustomModal = ({
  visible,
  onClose,
  modalText = '',
  image,
  customImageStyle,
  customTextStyle,
  modalButtonTitle,
  noImage,
  children,
}: CustomModalProps) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  return (
    <Modal animationType="fade" transparent={true} visible={visible}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          {!noImage ? (
            <Image
              source={image || Images.checkMarkAnimated}
              style={[styles.imageStyle, customImageStyle]}
              resizeMode="contain"
            />
          ) : null}
          <Text style={[styles.modalText, customTextStyle]}>{modalText}</Text>
          <View style={styles.closeButton}>
            <CustomButton
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              title={modalButtonTitle || t('rpDocReadyInfo.continueLabel')}
              buttonWidth="85%"
              buttonColor={colors.primary.buttonPurple}
              handleButtonPress={onClose}
              buttonHeight={screen.h * 0.06}
              customButtonTextStyle={styles.buttonTextStyle}
            />
          </View>
          {children}
        </View>
      </View>
    </Modal>
  );
};

export default CustomModal;
