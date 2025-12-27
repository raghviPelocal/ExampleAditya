import {ScrollView, View} from 'react-native';
import React, {useEffect, useMemo} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import LogoHeader from '@components/LogoHeader';
import StoryWidget from './Components/StoryWidget';
import LeadStatusWidget from './Components/LeadStatusWidget';
import ComponentHomeFooter from './Components/ComponentHomeFooter';
import ComponentHomeCarousel from './Components/ComponentHomeCarousel';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {
  fetchCarousels,
  fetchGetDashboard,
  fetchGetLeadCount,
  fetchStories,
} from './Redux/sliceGetLeadCount';
import {useIsFocused} from '@react-navigation/native';

function HomeScreen({navigation}) {
  const {colors} = useTheme();
  const {
    dataGetGetLeadCount,
    isLoadingGetLeadCount,
    isLoadingGetDashboard,
    dataGetDashboard,
    dataCarousels,
    isLoadingCarousels,
    dataStories,
    isLoadingStories,
  } = useSelector((state: rootState) => state.reducerGetLeadCount);

  const dispatch = useDispatch();
  const isFocussed = useIsFocused();

  useEffect(() => {
    dispatch(fetchGetDashboard());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (isFocussed) {
      // dispatch(fetchCarousels());
      // dispatch(fetchStories());
    }
  }, [isFocussed]);

  useEffect(() => {
    if (
      dataGetDashboard?.data?.user_data?.roleType === 'External' &&
      isFocussed
    ) {
      dispatch(fetchGetLeadCount());
    }
  }, [dataGetDashboard, isFocussed]);

  const styles = useMemo(() => getStyles(colors), [colors]);
  return (
    <View style={styles.mainContainer}>
      <LogoHeader navigation={navigation} />
      <ScrollView>
        <View style={styles.topView}>
          <StoryWidget
            isLoading={isLoadingStories}
            storyItems={dataStories?.data ?? []}
            navigation={navigation}
          />
          <View style={styles.divider} />
          <LeadStatusWidget
            navigation={navigation}
            data={dataGetGetLeadCount?.data}
            isLoading={isLoadingGetLeadCount}
            show={dataGetDashboard?.data?.user_data?.roleType === 'External'}
          />
          <ComponentHomeCarousel
            carouselData={dataCarousels}
            isLoading={isLoadingCarousels}
            navigation={navigation}
          />
          <ComponentHomeFooter
            navigation={navigation}
            data={dataGetDashboard?.data?.permission_list ?? []}
            isLoading={isLoadingGetDashboard}
          />
        </View>
      </ScrollView>
    </View>
  );
}
export default HomeScreen;
