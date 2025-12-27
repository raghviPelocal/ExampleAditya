import ActionSheet, {
  SheetManager,
  SheetProps,
} from 'react-native-actions-sheet';
import {View, Text, TouchableOpacity, ScrollView, Image} from 'react-native';
import React, {useEffect, useMemo, useState} from 'react';
import getStyles from './style';
import {useTheme} from '@hooks/global/useTheme';
import CustomButton from '@components/CustomButton';
import {heightPixel, screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import {
  useNavigation,
  ParamListBase,
  NavigationProp,
} from '@react-navigation/native';
import CustomInputField from '@components/CustomInputField';
import {Images} from '@assets/Images';
import If from '@components/If';
import moment from 'moment';
import DatePicker from 'react-native-date-picker';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import Map from '@components/Map';
import {fetchStatus} from '../../Redux/sliceLeadStatus';
import {
  clearLeadFilterData,
  fetchLeadFilterData,
  setInitialFilter,
} from '../../Redux/sliceLeadFilter';

const FilterLeadListing = (props: SheetProps<'filterLeadListing-sheet'>) => {
  const {initialFilters} = useSelector(
    (state: rootState) => state.reducerLeadFilterData,
  );
  const [statusView, setStatusView] = useState<boolean>(true);
  const [searchView, setSearchView] = useState<boolean>(true);
  const [dateView, setDateView] = useState<boolean>(true);

  const [statusValue, setStatusValue] = useState<string>('');
  const [searchValue, setSearchValue] = useState<string>(
    initialFilters?.iSearchString ?? '',
  );
  const [searchStrValue, setSearchStrValue] = useState<string>('');
  const [startDate, setStartDate] = useState<Date | undefined>(
    initialFilters?.iSDate ?? undefined,
  );
  const [endDate, setEndDate] = useState<Date | undefined>(
    initialFilters?.iEndDate ?? undefined,
  );
  const [isShowStartDatePicker, setShowStartDatePicker] =
    useState<boolean>(false);
  const [isShowEndDatePicker, setShowEndDatePicker] = useState<boolean>(false);
  const [defaultDate, setDefaultDate] = useState<Date>(new Date());
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const navigation = useNavigation<NavigationProp<ParamListBase>>();
  const dispatch = useDispatch();

  const {leadStatusData} = useSelector(
    (state: rootState) => state.reducerLeadStatus,
  );

  const [selectedItems, setSelectedItems] = useState<string[]>(
    initialFilters?.iStatus?.split(',') ?? [],
  );
  const handelOnClickItem = (_item: string) => {
    if (selectedItems.includes(_item)) {
      const _items = selectedItems.filter(_i => _item !== _i);
      setSelectedItems(_items);
    } else {
      const _selectedItems = [...selectedItems];
      _selectedItems.push(_item);
      setSelectedItems(_selectedItems);
    }
  };

  useEffect(() => {
    dispatch(fetchStatus());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (startDate) {
      setDefaultDate(startDate);
      setEndDate(initialFilters?.iEndDate);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startDate]);

  useEffect(() => {
    setStatusValue(
      selectedItems ? selectedItems?.join(',').replace(/,$/, '') : '',
    );
  }, [selectedItems]);

  useEffect(() => {
    const getSearchStrValue = () => {
      let searchStr = '';

      if (searchValue) {
        searchStr += `${searchValue},`;
      }

      return searchStr.replace(/,$/, '');
    };

    setSearchStrValue(getSearchStrValue());
  }, [searchValue]);

  return (
    <ActionSheet containerStyle={styles.actionContainer} id={props.sheetId}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={{height: screen.h - heightPixel(250)}}>
          <View style={styles.headerRow}>
            <Text style={styles.headerTitle}>{'Filters'}</Text>
            <TouchableOpacity
              onPress={() => {
                SheetManager.hide('filterLeadListing-sheet');
              }}>
              <Image
                source={Images.crossIcon}
                resizeMode="contain"
                style={styles.image}
              />
            </TouchableOpacity>
          </View>

          {/* Status Container */}
          <View>
            <View style={styles.filterRow}>
              <Text style={styles.title}>{'Status'}</Text>
              <TouchableOpacity
                onPress={() => {
                  setStatusView(!statusView);
                }}>
                {!statusView ? (
                  <Image
                    source={Images.plusIcon}
                    resizeMode="contain"
                    style={styles.image}
                  />
                ) : (
                  <Image
                    source={Images.minusIcon}
                    resizeMode="contain"
                    style={styles.image}
                  />
                )}
              </TouchableOpacity>
            </View>
            <If condition={!!statusView}>
              <View style={[styles.containerView]}>
                <Map
                  data={leadStatusData}
                  render={item => {
                    return (
                      <TouchableOpacity
                        onPress={() => {
                          handelOnClickItem(item);
                        }}>
                        <View style={styles.checkBoxStyle}>
                          <Image
                            style={styles.imageCheckbox}
                            source={
                              selectedItems.includes(item)
                                ? Images.greenChecked
                                : Images.greenUnchecked
                            }
                            tintColor={colors.primary.buttonPurple}
                            resizeMode="contain"
                          />
                          <Text style={styles.textCheckbox}>{item}</Text>
                        </View>
                      </TouchableOpacity>
                    );
                  }}
                />
              </View>
            </If>
          </View>

          {/* container 2 */}
          <View>
            <View style={styles.filterRow}>
              <Text style={styles.title}>{'Search'}</Text>
              <TouchableOpacity
                onPress={() => {
                  setSearchView(!searchView);
                }}>
                {!searchView ? (
                  <Image
                    source={Images.plusIcon}
                    resizeMode="contain"
                    style={styles.image}
                  />
                ) : (
                  <Image
                    source={Images.minusIcon}
                    resizeMode="contain"
                    style={styles.image}
                  />
                )}
              </TouchableOpacity>
            </View>
            <If condition={!!searchView}>
              <View style={styles.containerView}>
                <CustomInputField
                  value={searchValue}
                  setValue={setSearchValue}
                  placeHolder={'Search...by Name , Location'}
                  customInputWrapperStyle={styles.searchWrapper}
                />
              </View>
            </If>
          </View>
          {/* container 3 */}
          <View>
            <View style={styles.filterRow}>
              <Text style={styles.title}>{'Date'}</Text>
              <TouchableOpacity
                onPress={() => {
                  setDateView(!dateView);
                }}>
                {!dateView ? (
                  <Image
                    source={Images.plusIcon}
                    resizeMode="contain"
                    style={styles.image}
                  />
                ) : (
                  <Image
                    source={Images.minusIcon}
                    resizeMode="contain"
                    style={styles.image}
                  />
                )}
              </TouchableOpacity>
            </View>

            <If condition={!!dateView}>
              <View style={styles.dateTopContainer}>
                <TouchableOpacity
                  style={styles.dateContainer}
                  onPress={() => {
                    setDefaultDate(new Date());
                    setShowStartDatePicker(true);
                  }}>
                  <View>
                    <Text>{'Start Date'}</Text>
                    <Text style={styles.dateStyle}>
                      {startDate
                        ? moment(startDate).format('DD MMM YYYY')
                        : 'DD MMM YYYY'}
                    </Text>
                  </View>
                </TouchableOpacity>
                <TouchableOpacity
                  style={styles.dateContainer}
                  disabled={startDate === undefined}
                  onPress={() => {
                    setShowEndDatePicker(true);
                  }}>
                  <View>
                    <Text>{'End Date'}</Text>
                    <Text style={styles.dateStyle2}>
                      {endDate
                        ? moment(endDate).format('DD MMM YYYY')
                        : 'DD MMM YYYY'}
                    </Text>
                  </View>
                </TouchableOpacity>
              </View>
            </If>
          </View>
        </View>
        <View style={styles.btnContainer}>
          <CustomButton
            title={'Reset'}
            buttonWidth={screen.w * 0.43}
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonPurple}
            handleButtonPress={() => {
              setStatusValue('');
              setStartDate(undefined);
              setEndDate(undefined);
              setSearchValue('');
              setSelectedItems([]);
              dispatch(setInitialFilter({}));
              // setLocationValue('');
              // SheetManager.hide('filterLeadListing-sheet');
            }}
          />
          <CustomButton
            title={'Apply'}
            buttonWidth={screen.w * 0.43}
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonGreenNew}
            handleButtonPress={() => {
              SheetManager.hide('filterLeadListing-sheet');
              dispatch(clearLeadFilterData());
              dispatch(
                setInitialFilter({
                  iStatus: statusValue.trim(),
                  iSDate: startDate,
                  iEndDate: endDate,
                  iSearchString: searchStrValue.trim(),
                }),
              );
              const filterPayload = {
                status: statusValue,
                date: `${
                  startDate ? moment(startDate).format('YYYY-MM-DD') : ''
                },${
                  endDate ? moment(endDate).format('YYYY-MM-DD') : ''
                }`.replace(/,$/, ''),
                searchStr: searchStrValue.trim(),
              };
              dispatch(fetchLeadFilterData(filterPayload));
              setTimeout(() => {
                navigation.navigate('ScreenLeadListing', {
                  filterApplied: true,
                  filterPayload,
                });
              }, 250);
            }}
          />
        </View>
      </ScrollView>

      <DatePicker
        modal
        mode="date"
        theme="light"
        open={isShowStartDatePicker}
        date={defaultDate}
        onConfirm={date => {
          setShowStartDatePicker(false);
          setStartDate(date);
        }}
        onCancel={() => {
          setShowStartDatePicker(false);
        }}
      />
      <DatePicker
        modal
        mode="date"
        theme="light"
        open={isShowEndDatePicker}
        date={defaultDate}
        minimumDate={startDate ?? new Date()}
        onConfirm={date => {
          setShowEndDatePicker(false);
          setEndDate(date);
        }}
        onCancel={() => {
          setShowEndDatePicker(false);
        }}
      />
    </ActionSheet>
  );
};

export default FilterLeadListing;
