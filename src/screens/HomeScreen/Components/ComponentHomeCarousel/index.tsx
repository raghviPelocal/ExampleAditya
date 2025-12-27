import React, {useMemo, useRef, useState} from 'react';
import {View, TouchableOpacity, Image, ActivityIndicator} from 'react-native';
import Carousel, {Pagination} from 'react-native-snap-carousel';
import {useTheme} from '@hooks/global/useTheme';
import {screen} from '@utils/deviceUtils';
import getStyles from './style';
import {
  CarouselItems,
  CarouselResponse,
} from '@screens/HomeScreen/Constants/constants';
import {debugLog, infoLog} from '@utils/LogUtils';
import {Images} from '@assets/Images';
import {NavigationProp, ParamListBase} from '@react-navigation/native';
import {validateURL} from '@utils/ValidationUtil';

interface propsComponentHomeCarousel {
  carouselData: CarouselResponse | undefined;
  isLoading: boolean;
  navigation: NavigationProp<ParamListBase>;
}

const ComponentHomeCarousel = (props: propsComponentHomeCarousel) => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const carouselRef = useRef<Carousel<CarouselItems>>(null);
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {carouselData, isLoading} = props;

  //TODO remove this data with empty array after successful api deployment
  const data = [
    {
      id: 9,
      user_id: 1,
      user_name: '',
      title: 'Carousel Title3',
      img_mobile: 'https://picsum.photos/200/300',
      img_tablet: 'http://img_tablet.com',
      img_desktop: 'http://img_desktop.com',
      is_active: true,
      start_time: '',
      end_time: '',
      url: '',
    },
  ];

  const renderItem = ({item}: {item: CarouselItems}) => {
    const isValid = validateURL(item?.url);
    const onPressCarousel = () => {
      if (isValid) {
        props.navigation.navigate('WebViewScreen', {
          url: item?.url,
          title: item?.title,
        });
      } else {
        return infoLog('Invalid Carousel Url');
      }
    };

    if (isLoading) {
      debugLog(item.user_name);
      return (
        <View style={styles.carouselItemContainer}>
          <ActivityIndicator size={'small'} color={colors.primary.red} />
        </View>
      );
    }
    return (
      <TouchableOpacity
        onPress={onPressCarousel}
        // disabled={true}
        style={styles.carouselItemContainer}>
        {/* TODO remove this data with empty array after successful api deployment */}
        {carouselData?.data && carouselData?.data.length > 0 ? (
          <Image
            source={{uri: item?.img_mobile}}
            resizeMode="stretch"
            style={styles.carouselImage}
            defaultSource={Images.carouselDummyImgBirla}
          />
        ) : (
          <Image
            source={Images.carouselDummyImgBirla}
            resizeMode="cover"
            style={styles.carouselImage}
          />
        )}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <Carousel
        //TODO remove this data with empty array after successful api deployment
        data={
          carouselData?.data && carouselData?.data.length > 0
            ? carouselData?.data
            : data
        }
        ref={carouselRef}
        onSnapToItem={index => setActiveIndex(index)}
        sliderWidth={screen.w}
        itemWidth={screen.w * 0.9}
        layout="default"
        autoplay
        loop
        enableSnap
        inactiveSlideOpacity={0}
        inactiveSlideScale={0}
        renderItem={renderItem}
        vertical={false}
      />
      <Pagination
        dotsLength={
          carouselData?.data && carouselData?.data.length > 0
            ? carouselData?.data.length
            : data.length
        }
        activeDotIndex={activeIndex}
        containerStyle={styles.paginationContainer}
        dotStyle={styles.paginationDot}
        inactiveDotOpacity={0.4}
        inactiveDotScale={0.6}
      />
    </View>
  );
};

export default ComponentHomeCarousel;
