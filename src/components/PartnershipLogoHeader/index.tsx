import {
  Image,
  ImageSourcePropType,
  ImageStyle,
  Text,
  TextStyle,
  TouchableOpacity,
  View,
  ViewStyle,
  StyleProp,
} from 'react-native';
import React, {memo, useMemo} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import {Images} from '@assets/Images';
import If from '@components/If';
import {NavigationProp, ParamListBase} from '@react-navigation/native';

type LogoHeaderProps = {
  title?: string;
  rightImageText?: string;
  rightImage?: ImageSourcePropType;
  customRightImageContainer?: StyleProp<ViewStyle>;
  customRightImageStyle?: StyleProp<ImageStyle>;
  customRightImageTextStyle?: StyleProp<TextStyle>;
  navigation: NavigationProp<ParamListBase>;
  backIconClickAction?: () => void;
  onPressRightImage?: () => void;
  canGoBack?: boolean;
};

const PartnershipLogoHeader = (props: LogoHeaderProps) => {
  const {
    title,
    rightImage,
    rightImageText,
    customRightImageContainer,
    customRightImageStyle,
    customRightImageTextStyle,
    navigation,
    backIconClickAction,
    onPressRightImage,
    canGoBack,
  } = props;
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
    <View style={styles.mainContainer}>
      <View style={styles.container}>
        <View style={styles.logoContainer}>
          <Image
            source={Images.abhflLogoHeader}
            style={styles.logo}
            resizeMode='contain'
          />
        </View>
        <View style={styles.profileContainer}>
          <Image
            source={Images.dummyUser}
            style={styles.profileImage}
            resizeMode="contain"
          />
        </View>
      </View>
      <If condition={!!title}>
        <View style={styles.titleContainer}>
          <TouchableOpacity
            onPress={() => {
              !backIconClickAction
                ? navigation.goBack()
                : backIconClickAction?.();
            }}>
            {canGoBack ? (
              <Image
                resizeMode="contain"
                source={Images.backCircle}
                tintColor={colors.primary.black}
                style={styles.backImage}
              />
            ) : null}
          </TouchableOpacity>
          <Text style={styles.titleText}>{title}</Text>
          <If condition={!!rightImage}>
            <TouchableOpacity
              style={[styles.rightImageBtn, customRightImageContainer]}
              onPress={onPressRightImage}>
              <Image
                source={rightImage ?? Images.checkMark}
                resizeMode="contain"
                style={[styles.rightImage, customRightImageStyle]}
              />
              <If condition={!!rightImageText}>
                <Text
                  style={[styles.rightImageText, customRightImageTextStyle]}>
                  {rightImageText || ''}
                </Text>
              </If>
            </TouchableOpacity>
          </If>
          <If condition={!rightImage}>
            <View style={styles.empty} />
          </If>
        </View>
        <View style={styles.bottomBorder} />
      </If>
    </View>
  );
};

export default memo(PartnershipLogoHeader);
