import {
  ActivityIndicator,
  FlatList,
  Image,
  TouchableOpacity,
  View
} from 'react-native';
import React, { useEffect, useMemo, useState } from 'react';
import getStyles from './style';
import { useTheme } from '@hooks/global/useTheme';
import { NavigationProp, ParamListBase } from '@react-navigation/native';
import { DashboardItem } from '@screens/HomeScreen/Constants/constants';
import { Images } from '@assets/Images';
import { useSelector } from 'react-redux';
import { rootState } from '@services/redux/rootState';

type ComponentHomeFooterProps = {
  navigation: NavigationProp<ParamListBase>;
  data: DashboardItem[];
  isLoading: boolean;
};

function ComponentHomeFooter(props: ComponentHomeFooterProps) {
  const { navigation, data, isLoading } = props;
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const [dashboardData, setDashboardData] = useState<DashboardItem[]>(data);
  const { dataGetDashboard } = useSelector(
    (state: rootState) => state.reducerGetLeadCount,
  );
  const excludingIds = [1, 14, 15, 16];
  useEffect(() => {
    if (data.length > 0) {
      const tempArr = data.filter(_i => !excludingIds.includes(_i.id));
      setDashboardData(tempArr);
    }
  }, [data]);

  const getIcon = id => {
    switch (id) {
      case 2:
        return Images.leadIconDB;
      case 3:
        return Images.checkEligibilityIconDB;
      case 4:
        return Images.payOutIconDB;
      case 5:
        return Images.abhflLogoPartner;
      // return Images.custOnboarding;
      case 6:
        return Images.rcuIconDB;
      case 7:
        return Images.homeverseIconDB;
      case 8:
        return Images.collectionIconDB;
      // return Images.creditNirvana;
      case 9:
        // return Images.constructionFinanceDB;
        return Images.customerOnboardDB;
      // return Images.constFinance;
      case 10:
        return Images.sapDevUat_DB;
      // return Images.sapLogo;
      case 11:
        return Images.sapDevUat_DB;
      // return Images.sapLogo;
      case 12:
        return Images.sapTRIconDB;
      // return Images.sapLogo;
      case 13:
        return Images.mAssistIconDB;
      // return Images.faq;
      case 17:
        return Images.salesForceIconDB;
      default:
        return Images.abhflLogoPartner;
    }
  };

  const onPressIcon = (items: DashboardItem) => {
    switch (items.id) {
      case 2:
        if (dataGetDashboard?.data?.user_data?.roleType === 'External') {
          navigation.navigate('ScreenLeadListing');
        }
        break;
      case 3:
        //ToastInformation('Coming Soon!');
        navigation.navigate('ConsentScreen');
        break;
        case 5:
        //ToastInformation('Coming Soon!');
        navigation.navigate('ScreenNewLead');
        break;
        case 22:
        navigation.navigate('ScreenLeadListing');
        break;
        case 25:
        navigation.navigate('ScreenNewLead');
        break;
      default:
        navigation.navigate('WebViewScreen', {
          url: items?.route?.replaceAll(' ', ''),
          title: items?.literal,
        });
    }
  };
  return (
    <View style={styles.mainContainer}>
      {isLoading ? (
        <ActivityIndicator
          size={'large'}
          color={colors.primary.pinkRed}
          style={styles.loaderStyle}
        />
      ) : (
        <View style={styles.flatListContainer}>
          <FlatList
            keyboardShouldPersistTaps="handled"
            data={dashboardData}
            numColumns={3}
            scrollEnabled={false}
            renderItem={({ item }) => (
              <TouchableOpacity
                style={styles.gridStyle}
                onPress={() => {
                  onPressIcon(item);
                }}>
                <View style={styles.btnContainer}>
                  <View style={styles.imageContainer}>
                    <Image
                      resizeMode="contain"
                      source={getIcon(item.id)}
                      style={styles.image}
                    />
                  </View>
                  {/* <Text style={styles.text1}>{item.literal}</Text> */}
                </View>
              </TouchableOpacity>
            )}
            showsHorizontalScrollIndicator={false}
          // keyExtractor={(item, index) => item.id + index}
          />
        </View>
      )}
    </View>
  );
}

export default ComponentHomeFooter;
