import {View, Text, TouchableOpacity} from 'react-native';
import React, {useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import {useLocale} from '@hooks/global/useLocale';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';

export type ComponentSalutationType = {
  gender: string;
};

const ComponentSalutation = (props: ComponentSalutationType) => {
  const {gender} = props;
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();

  return (
    <ErrorBoundary tag={'ComponentSalutation'}>
      <View style={styles.mainContainer}>
        {/*   <TouchableOpacity style={[styles.btnContainer, styles.activeBtn]}>
          <Text>{t('salutations.ms')}</Text>
        </TouchableOpacity> */}
        <TouchableOpacity
          disabled
          style={[
            styles.btnContainer,
            gender === 'male' ? styles.activeBtn : styles.inactiveBtn,
          ]}>
          <Text>{t('salutations.mr')}</Text>
        </TouchableOpacity>
        <TouchableOpacity
          disabled
          style={[
            styles.btnContainer,
            gender === 'female' ? styles.activeBtn : styles.inactiveBtn,
          ]}>
          <Text>{t('salutations.ms')}</Text>
        </TouchableOpacity>
      </View>
    </ErrorBoundary>
  );
};

export default ComponentSalutation;
