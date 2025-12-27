import {
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
  View,
  Text,
  FlatList,
  ActivityIndicator,
} from 'react-native';
import React, {useEffect, useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './styles';
import LogoHeader from '@components/LogoHeader';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {useIsFocused} from '@react-navigation/native';
import {clearLeadDetails} from '../ScreenLeadDetails/Redux/sliceLeadDetails';

const ScreenLeadDetails = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const dispatch = useDispatch();
  const isFocused = useIsFocused();

  const {isLoadingLeadDetails, leadDetailsData} = useSelector(
    (state: rootState) => state.reducerLeadDetails,
  );
  const detailsData = [
    {label: 'First Name:', value: leadDetailsData?.data?.first_name || 'NA'},
    {label: 'Last Name:', value: leadDetailsData?.data?.last_name || 'NA'},
    {label: 'Email:', value: leadDetailsData?.data?.email || 'NA'},
    {label: 'Phone:', value: leadDetailsData?.data?.mobile_no || 'NA'},
    {label: 'Pan No:', value: leadDetailsData?.data?.pan_number || 'NA'},
    {
      label: 'Product:',
      value: leadDetailsData?.data?.product?.product_name || 'NA',
    },
    {
      label: 'Varient:',
      value: leadDetailsData?.data?.varient?.varient_name || 'NA',
    },
    {
      label: 'Sub Varient:',
      value: leadDetailsData?.data?.sub_varient?.sub_varient_name || 'NA',
    },
    {label: 'Pinode:', value: leadDetailsData?.data?.pincode || 'NA'},
    {label: 'City:', value: leadDetailsData?.data?.city || 'NA'},
    {
      label: 'Disbursment Date:',
      value: leadDetailsData?.data?.disbursement_date || 'NA',
    },
    {
      label: 'Property Identified:',
      value: leadDetailsData?.data?.proprty_identified ? 'Yes' : 'No',
    },
    {label: 'Loan Amount:', value: leadDetailsData?.data?.loan_amount || 'NA'},
    {
      label: 'Employment Type:',
      value: leadDetailsData?.data?.employment_type || 'NA',
    },
    {
      label: 'Monthly Salary:',
      value: leadDetailsData?.data?.monthly_salary || 'NA',
    },
    {
      label: 'Monthly Obligation:',
      value: leadDetailsData?.data?.monthly_obligation || 'NA',
    },
    {label: 'Cibil Score:', value: leadDetailsData?.data?.cibil_score || 'NA'},
    {label: 'Payment:', value: leadDetailsData?.data?.payment || 'NA'},
    {label: 'Status:', value: leadDetailsData?.data?.status || 'NA'},
    {label: 'Address:', value: leadDetailsData?.data?.address || 'NA'},
    {
      label: 'ITR Order Id:',
      value: leadDetailsData?.data?.itr_order_id || 'NA',
    },
    {
      label: 'ITR Order Status:',
      value: leadDetailsData?.data?.itr_order_status || 'NA',
    },
    {
      label: 'Salesforce Lead Id:',
      value: leadDetailsData?.data?.salesforce_lead_id || 'NA',
    },
    {
      label: 'Salesforce Id:',
      value: leadDetailsData?.data?.salesforce_decoded_lead_id || 'NA',
    },
    {label: 'EMI Amount:', value: leadDetailsData?.data?.emi_amount || 'NA'},
    {
      label: 'Rate Of Interest:',
      value: leadDetailsData?.data?.rate_of_interest || 'NA',
    },
    {label: 'Tenure:', value: leadDetailsData?.data?.tenure || 'NA'},
    {label: 'Branch Name:', value: leadDetailsData?.data?.branch_name || 'NA'},
    {label: 'Branch Code:', value: leadDetailsData?.data?.branch_code || 'NA'},
    {label: 'RM Name:', value: leadDetailsData?.data?.rm_name || 'NA'},
    {label: 'RM Code:', value: leadDetailsData?.data?.rm_code || 'NA'},
    {label: 'DIY:', value: leadDetailsData?.data?.diy || 'false'},
    {label: 'Source:', value: leadDetailsData?.data?.source || 'NA'},
    {label: 'Sub Source:', value: leadDetailsData?.data?.sub_source || 'NA'},
    {
      label: 'Account Name:',
      value: leadDetailsData?.data?.account_name || 'NA',
    },
  ];

  useEffect(() => {
    return () => {
      dispatch(clearLeadDetails());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isFocused]);

  //   const leadEmptyComponent = () => {
  //     if (!isLoadingLeadDetails && leadDetailsData?.data) {
  //       return (
  //         <View style={styles.noDataContainer}>
  //           <Image
  //             resizeMode="contain"
  //             source={Images.noDataFound}
  //             style={styles.noDataImage}
  //           />
  //         </View>
  //       );
  //     }
  //   };

  return (
    <SafeAreaView style={styles.mainContainer}>
      <LogoHeader
        title={'Lead Details'}
        canGoBack={true}
        navigation={navigation}
      />
      <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
        {!isLoadingLeadDetails ? (
          <FlatList
            keyboardShouldPersistTaps="handled"
            data={detailsData}
            renderItem={({item}) => {
              return <LeadDetailsItem item={item} />;
            }}
            showsVerticalScrollIndicator={false}
            onEndReachedThreshold={0.2}
            keyExtractor={(item, _index) =>
              `${item?.label?.toString()}_${_index}`
            }
            contentContainerStyle={styles.flatListContainer}
            // ListEmptyComponent={leadEmptyComponent}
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

const LeadDetailsItem = ({item}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  return (
    <View style={[styles.rowStyle1]}>
      <View style={styles.flex}>
        <Text style={styles.text1}>{`${item.label} ${
          item.last_name || ''
        }`}</Text>
      </View>
      <View style={styles.flex}>
        <Text style={styles.text1}>{`${item.value} ${
          item.last_name || ''
        }`}</Text>
      </View>
    </View>
  );
};

export default ScreenLeadDetails;
