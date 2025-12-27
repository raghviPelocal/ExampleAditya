import {View, Text, ImageBackground, Image} from 'react-native';
import React, {useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import {useLocale} from '@hooks/global/useLocale';
import {Images} from '@assets/Images';

interface PanCardProps {
  panNumber: string;
  name: string;
  fatherName: string;
  dob: string;
}

const ComponentPanCard = (props: PanCardProps) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const {panNumber, name, fatherName, dob} = props;
  return (
    <View>
      <ImageBackground
        source={Images.panCard}
        resizeMode="contain"
        style={styles.panCardContainer}>
        <View style={styles.contentContainer}>
          <Text style={styles.text1}>{t('panCardItems.text1')}</Text>
          <Text style={styles.text1}>{t('panCardItems.text2')}</Text>
          <Text style={[styles.text2, styles.marVertical5]}>{panNumber}</Text>
          <Text style={styles.text3}>
            {t('panCardItems.text3')}
            <Text style={styles.text4}>{t('panCardItems.text4')}</Text>
          </Text>
          <Text style={[styles.text1, styles.marVertical5]}>{name}</Text>
          <Text style={styles.text3}>
            {t('panCardItems.text5')}
            <Text style={styles.text4}>{t('panCardItems.text6')}</Text>
          </Text>
          <Text style={[styles.text1, styles.marVertical5]}>{fatherName}</Text>

          <Text style={styles.text3}>
            {t('panCardItems.text7')}
            <Text style={styles.text4}>{t('panCardItems.text8')}</Text>
          </Text>
          <Text style={[styles.text1, styles.marVertical5]}>{dob}</Text>
          <View style={styles.signContainer}>
            <Image
              source={Images.sampleSign}
              resizeMode="contain"
              style={styles.signImage}
            />
            <Text style={styles.text3}>
              {t('panCardItems.text9')}
              <Text style={styles.text4}>{t('panCardItems.text10')}</Text>
            </Text>
          </View>
        </View>
      </ImageBackground>
      {/* <Text style={styles.text5}>{t('panDetails.note')}</Text> */}
    </View>
  );
};

export default ComponentPanCard;
