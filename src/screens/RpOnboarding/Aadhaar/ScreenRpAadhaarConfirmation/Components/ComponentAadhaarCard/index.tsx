import {View, Text, ImageBackground} from 'react-native';
import React, {useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import {useLocale} from '@hooks/global/useLocale';
import {Images} from '@assets/Images';

type ComponentAadhaarCardProps = {
  name: string;
  dob: string;
  gender: string;
  address: string;
  aadhaarNo: string;
};

const ComponentAadhaarCard = (props: ComponentAadhaarCardProps) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const {name, dob, gender, address, aadhaarNo} = props;
  return (
    <View>
      <ImageBackground
        source={Images.aadhaarCardFront}
        resizeMode="contain"
        style={styles.aadhaarCardContainer}>
        <View style={styles.contentContainer}>
          <Text style={styles.text2} numberOfLines={1}>
            {name}
          </Text>
          <Text style={styles.text2} numberOfLines={1}>
            {dob}
          </Text>
          <Text style={styles.text2} numberOfLines={1}>
            {gender}
          </Text>
        </View>
        <View style={styles.aadhaarNumberContainer}>
          <Text style={styles.text4}>{aadhaarNo}</Text>
        </View>
      </ImageBackground>
      <ImageBackground
        source={Images.aadhaarCardBack}
        resizeMode="contain"
        style={styles.aadhaarCardContainer}>
        <View style={styles.contentContainer1}>
          <Text style={styles.text3}>{t('aadhaarItems.address')}</Text>
          <Text style={styles.text2}>{address}</Text>
        </View>
        <View style={styles.aadhaarNumberContainer}>
          <Text style={styles.text4}>{aadhaarNo}</Text>
        </View>
      </ImageBackground>
      {/* <Text style={styles.text1}>{t('aadharDetails.note')}</Text> */}
    </View>
  );
};

export default ComponentAadhaarCard;
