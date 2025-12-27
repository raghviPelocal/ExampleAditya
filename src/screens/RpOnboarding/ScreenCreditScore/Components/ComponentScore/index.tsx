import {View, Text, Image, DimensionValue} from 'react-native';
import React, {useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import {useLocale} from '@hooks/global/useLocale';
import {Images} from '@assets/Images';
import {screen} from '@utils/deviceUtils';

interface ComponentScoreProps {
  score: number;
}

const ComponentScore = (props: ComponentScoreProps) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const {score} = props;
  const sliderWidth = screen.w - screen.w * 0.24;
  const arrowWidth = sliderWidth - sliderWidth * 0.9;
  const scorePercent = ((score - 300) / 600) * 100;
  let left: DimensionValue;
  if (score <= 300) {
    left = '-1.5%';
  } else if (score >= 900) {
    left = '93%';
  } else {
    left = (sliderWidth * scorePercent) / 100 - arrowWidth / 2;
  }

  left = left;
  return (
    <View style={styles.scoreContainer}>
      <Text style={styles.scoreText}>{t('creditScore.scoreIs')}</Text>
      <Text style={styles.scoreText1}>{score}</Text>
      <View style={styles.imageContainer}>
        <Image
          source={Images.scoreScale}
          resizeMode="contain"
          style={styles.image}
        />
        <Image
          resizeMode="contain"
          source={Images.scoreArrow}
          style={[styles.imageArrow, {left: left}]}
        />
        <View style={styles.scoreTextContainer}>
          <Text style={styles.scoreText2}>{'300'}</Text>
          <Text style={styles.scoreText2}>{'400'}</Text>
          <Text style={styles.scoreText2}>{'500'}</Text>
          <Text style={styles.scoreText2}>{'600'}</Text>
          <Text style={styles.scoreText2}>{'700'}</Text>
          <Text style={styles.scoreText2}>{'800'}</Text>
          <Text style={styles.scoreText2}>{'900'}</Text>
        </View>
      </View>
    </View>
  );
};

export default ComponentScore;
