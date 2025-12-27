import React, {useMemo} from 'react';
import {ActivityIndicator, Modal, View} from 'react-native';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';

type LoaderProps = {
  show: boolean;
};

export function Loader({show}: LoaderProps) {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  return show ? (
    <Modal
      transparent
      animationType="none"
      visible={show}
      onRequestClose={() => null}>
      <View style={styles.modalBackground}>
        <View style={styles.activityIndicatorWrapper}>
          <ActivityIndicator size="large" color="#000" />
        </View>
      </View>
    </Modal>
  ) : null;
}
