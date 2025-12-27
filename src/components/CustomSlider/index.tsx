import {SafeAreaView} from 'react-native';
import React, {useMemo} from 'react';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import {Slider, SliderProps} from '@rneui/themed';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import {Image} from 'react-native';
import {Images} from '@assets/Images';

const TAG = 'Slider';

const CustomSlider = (props: SliderProps) => {
  const {value, onValueChange, minimumValue, maximumValue, step, ...rest} =
    props;
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  return (
    <ErrorBoundary tag={TAG}>
      <SafeAreaView style={styles.mainContainer}>
        <Slider
          value={value}
          onValueChange={onValueChange}
          maximumValue={maximumValue}
          minimumValue={minimumValue}
          step={step}
          allowTouchTrack
          minimumTrackTintColor={colors.primary.parrotGreen}
          maximumTrackTintColor={colors.primary.fillGrey}
          trackStyle={styles.trackStyle}
          style={styles.sliderWrapper}
          thumbProps={{
            children: (
              <Image
                source={Images.rupeesIcon}
                resizeMode="contain"
                style={styles.trackImage}
              />
            ),
          }}
          {...rest}
        />
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default CustomSlider;
