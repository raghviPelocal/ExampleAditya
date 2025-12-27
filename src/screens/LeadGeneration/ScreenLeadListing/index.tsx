import {
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
  View,
  Text,
  TouchableOpacity,
  FlatList,
  ActivityIndicator,
  Image,
} from 'react-native';
import React, {useEffect, useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import {useLocale} from '@hooks/global/useLocale';
import LogoHeader from '@components/LogoHeader';
import {Images} from '@assets/Images';
import {useDispatch, useSelector} from 'react-redux';
import {
  clearLeadListingData,
  fetchLeadListing,
  isNoListData,
  setPageNumber,
} from './Redux/sliceLeadListing';
import {rootState} from '@services/redux/rootState';
import moment from 'moment';
import {SheetManager} from 'react-native-actions-sheet';
import {
  clearLeadFilterData,
  fetchLeadFilterData,
  isNoFilterData,
  setFilterPageNumber,
  setInitialFilter,
} from './Redux/sliceLeadFilter';
import {useIsFocused} from '@react-navigation/native';
import {
  fetchLosSync,
  syncLeadStatus,
  updateLeadStatus,
} from './Redux/sliceLeadUpdateSync';
import {fetchLeadDetails} from '../ScreenLeadDetails/Redux/sliceLeadDetails';
import If from '@components/If';

const ScreenLeadListing = ({navigation, route}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const dispatch = useDispatch();
  const isFocused = useIsFocused();
  const leadFilter = route?.params?.filterApplied || false;
  const filterPayload = route?.params?.filterPayload || {};
  const {leadListingData, isPaginationApiStopped, noLeadData} = useSelector(
    (state: rootState) => state.reducerLeadListing,
  );
  const {leadFilterData, isFilterPagination, noFilterData} = useSelector(
    (state: rootState) => state.reducerLeadFilterData,
  );

  const {isUpdatingLeadStatus} = useSelector(
    (state: rootState) => state.reducerLeadUpdateSync,
  );
  const loadMoreData = () => {
    if (leadFilter) {
      if (leadFilterData.length >= 10 && !isFilterPagination) {
        dispatch(setFilterPageNumber());
        dispatch(fetchLeadFilterData(filterPayload));
      }
    } else {
      if (leadListingData.length >= 10 && !isPaginationApiStopped) {
        dispatch(setPageNumber());
        dispatch(fetchLeadListing());
      }
    }
  };

  useEffect(() => {
    if (isFocused) {
      if (!leadFilter) {
        dispatch(fetchLeadListing());
      }
      if (leadFilter) {
        dispatch(fetchLeadFilterData(filterPayload));
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leadFilter, isFocused]);

  useEffect(() => {
    dispatch(setInitialFilter({}));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    return () => {
      dispatch(clearLeadFilterData());
      dispatch(clearLeadListingData());
      dispatch(isNoListData(false));
      dispatch(isNoFilterData(false));
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  const renderFooter = () => {
    if (leadFilter ? !isFilterPagination : !isPaginationApiStopped) {
      return (
        <View style={styles.footerLoader}>
          <ActivityIndicator size="large" animating={true} />
        </View>
      );
    }
    return null;
  };
  const leadEmptyComponent = () => {
    if (leadFilter ? noFilterData : noLeadData) {
      return (
        <View style={styles.noDataContainer}>
          <Image
            resizeMode="contain"
            source={Images.noDataFound}
            style={styles.noDataImage}
          />
        </View>
      );
    }
  };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <LogoHeader
        title={t('newLeadForm.allLeads')}
        rightImage={Images.filterFunnel}
        canGoBack={true}
        navigation={navigation}
        backIconClickAction={() => navigation.navigate('Home')}
        onPressRightImage={() => {
          SheetManager.show('filterLeadListing-sheet');
        }}
      />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        {!isUpdatingLeadStatus ? (
          <FlatList
            keyboardShouldPersistTaps="handled"
            data={leadFilter ? leadFilterData : leadListingData}
            renderItem={({item, index}) => {
              return (
                <LeadsCard item={item} index={index} navigation={navigation} />
              );
            }}
            showsVerticalScrollIndicator={false}
            onEndReachedThreshold={0.2}
            keyExtractor={(item, _index) => `${item?.id?.toString()}_${_index}`}
            onEndReached={loadMoreData}
            ListFooterComponent={renderFooter}
            contentContainerStyle={styles.flatListContainer}
            ListEmptyComponent={leadEmptyComponent}
          />
        ) : (
          <View style={styles.noDataContainer}>
            <ActivityIndicator size={'large'} color={colors.primary.pinkRed} />
          </View>
        )}
      </TouchableWithoutFeedback>
    </SafeAreaView>
  );
};

const LeadsCard = ({item, index, navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const cardColor = index % 2 === 0 ? styles.white : styles.gray;
  const dispatch = useDispatch();
  const {leadUpdateData} = useSelector(
    (state: rootState) => state.reducerLeadUpdateSync,
  );
  useEffect(() => {
    if (leadUpdateData?.statusCode === 200) {
      dispatch(fetchLeadListing());
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leadUpdateData]);
  useEffect(() => {}, []);

  const onPressCard = () => {
    dispatch(fetchLeadDetails({leadId: item.id}));
    navigation.navigate('ScreenLeadDetails');
  };

  return (
    <TouchableOpacity
      style={[styles.cardContainer, cardColor]}
      // disabled={true}
      onPress={onPressCard}>
      <View style={[styles.rowStyle, styles.mt0]}>
        <View style={styles.flex}>
          <Text style={styles.text1}>{`${item.first_name || '-'} ${
            item.last_name || ''
          }`}</Text>
        </View>
        <View style={styles.imageContainer}>
          <If condition={item.salesforce_lead_id}>
            <TouchableOpacity
              style={styles.statusContainer}
              // disabled={!item.salesforce_lead_id}
              onPress={() => dispatch(updateLeadStatus({leadId: item.id}))}>
              <Image
                resizeMode="contain"
                source={Images.status}
                style={styles.image}
                tintColor={colors.primary.buttonPurple}
              />
              <Text style={styles.text3}>Status</Text>
            </TouchableOpacity>
          </If>
          <If condition={!item.salesforce_lead_id}>
            <TouchableOpacity
              style={styles.statusContainer}
              // disabled={
              //   !!item.salesforce_lead_id &&
              //   item.completed_steps <= 6 &&
              //   item.completed_steps > 0
              // }
              onPress={() => dispatch(syncLeadStatus({leadId: item.id}))}>
              <Image
                resizeMode="contain"
                source={Images.sync}
                style={styles.image1}
                tintColor={
                  // eslint-disable-next-line no-extra-boolean-cast
                  !!item.salesforce_lead_id
                    ? colors.primary.buttonGreenNew
                    : colors.primary.pinkRed
                }
              />
              <Text style={styles.text4}>Sync</Text>
            </TouchableOpacity>
          </If>
          <If
            condition={
              // item.diy && !!item?.salesforce_lead_id && !item?.crm_status
              item?.diy === true &&
              item?.salesforce_decoded_lead_id &&
              (!item?.crm_status || item?.crm_status === 'Failed')
            }>
            <TouchableOpacity
              style={styles.statusContainer}
              onPress={() => dispatch(fetchLosSync({leadId: item.id}))}>
              <Image
                resizeMode="contain"
                source={Images.sync}
                style={styles.image1}
                // tintColor={
                //   // eslint-disable-next-line no-extra-boolean-cast
                //   !!item.salesforce_lead_id
                //     ? colors.primary.buttonGreenNew
                //     : colors.primary.pinkRed
                // }
              />
              <Text style={styles.text4}>Los Sync</Text>
            </TouchableOpacity>
          </If>
        </View>
      </View>
      <View style={styles.rowStyle}>
        <View style={styles.flex}>
          <Text style={styles.text2}>{`Created: ${
            moment(item.created_at).format('DD MMM YYYY') || '-'
          }`}</Text>
        </View>
        <View style={styles.flex}>
          <Text style={styles.text3}>{`Status: ${item.status || '-'}`}</Text>
        </View>
      </View>
      <View style={styles.rowStyle1}>
        <View style={styles.flex}>
          <Text style={styles.text2}>{`Location: ${item.city || '-'}`}</Text>
        </View>
        <View style={styles.flex}>
          <Text style={styles.text3}>{`Loan Amount: ₹ ${
            item.loan_amount || '-'
          }`}</Text>
        </View>
      </View>
      <View style={styles.rowStyle1}>
        <View style={styles.flex}>
          <Text style={styles.text2}>{`RM Name: ${item?.rm_name || '-'}`}</Text>
        </View>
        <View style={styles.flex}>
          <Text
            selectable
            selectionColor={colors.primary.borderColorNew}
            style={styles.text3}>{`Salesforce ID: ${
            item.salesforce_decoded_lead_id || '-'
          }`}</Text>
        </View>
      </View>
      <View style={styles.rowStyle1}>
        <View style={styles.flex}>
          <Text style={styles.text2}>{`Finverse Status: ${
            item?.diy ? item?.crm_status : 'NA'
          }`}</Text>
        </View>
        <View style={styles.flex}>
          <Text
            selectable
            selectionColor={colors.primary.borderColorNew}
            style={styles.text3}>{`DIY: ${item?.diy || 'false'}`}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default ScreenLeadListing;
