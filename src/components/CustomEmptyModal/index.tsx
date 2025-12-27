import {useTheme} from '@hooks/global/useTheme';
import React, {useMemo} from 'react';
import {Modal, View} from 'react-native';
import getStyles from './style';

interface CustomModalProps {
  visible: boolean;

  children?: any;
}

const CustomEmptyModal = ({visible, children}: CustomModalProps) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  return (
    <Modal animationType="fade" transparent={true} visible={visible}>
      <View style={styles.centeredView}>
        <View style={styles.modalView}>{children}</View>
      </View>
    </Modal>
  );
};

export default CustomEmptyModal;
