import React, {useMemo} from 'react';
import {Image, View} from 'react-native';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import {Images} from '@assets/Images';

function SplashScreen() {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
    <View style={styles.container}>
      <Image resizeMode="contain" source={Images.launchScreen} />
    </View>
  );
}

export default SplashScreen;
