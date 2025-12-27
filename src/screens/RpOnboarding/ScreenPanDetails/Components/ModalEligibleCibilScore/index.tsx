import {useLocale} from '@hooks/global/useLocale';
import {useTheme} from '@hooks/global/useTheme';
import React, {useMemo} from 'react';
import {Image, Modal, Text, View} from 'react-native';
import getStyles from './style';
import {Images} from '@assets/Images';
import CustomButton from '@components/CustomButton';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';

interface CustomModalProps {
  visible: boolean;
  onClose: () => void;
}

const ModalEligibleCibilScore = ({visible, onClose}: CustomModalProps) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  return (
    <Modal animationType="fade" transparent={true} visible={visible}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>
          <View style={styles.headerContent}>
            <Text style={styles.modalText}>
              {t('eligibleCibilScore.text1')}
            </Text>
            <Image
              source={Images.cibilScore}
              style={styles.imageStyle}
              resizeMode="contain"
            />
          </View>
          <Text style={styles.scoreText}>{t('eligibleCibilScore.text2')}</Text>
          <Text style={styles.minText}>{t('eligibleCibilScore.text3')}</Text>
          <View style={styles.closeButton}>
            <CustomButton
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              title={t('eligibleCibilScore.exit')}
              buttonWidth="85%"
              buttonColor={colors.primary.buttonPurple}
              handleButtonPress={onClose}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export default ModalEligibleCibilScore;
