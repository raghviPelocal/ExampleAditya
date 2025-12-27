import React, {useEffect, useState} from 'react';
import {View} from 'react-native';

import If from '@components/If';
//import DateTimePickerModal from 'react-native-modal-datetime-picker';

interface DateTimePickerProps {
  defaultDate: Date;
  onDateTimeSelected: (selectedDate: Date) => void;
  isVisible: boolean;
  onClose: () => void;
}

const DateTimePicker: React.FC<DateTimePickerProps> = ({
  //onDateTimeSelected,
  isVisible,
  //onClose,
  //defaultDate,
}) => {
  const [isDatePickerVisible, setDatePickerVisibility] =
    useState<boolean>(false);

  useEffect(() => {
    if (isVisible) {
      setDatePickerVisibility(true);
    }
  }, [isVisible]);

  /*   const hideDatePicker = () => {
    setDatePickerVisibility(false);
    onClose();
  };

  const handleConfirm = (date: Date) => {
    onDateTimeSelected(date);
    onClose();
  }; */

  return (
    <View>
      {/*  <Button title="Select Date" onPress={showDatePicker} /> */}

      <If condition={isDatePickerVisible}>
        <View />
        {/*  <DateTimePickerModal
          date={defaultDate}
          isVisible={isDatePickerVisible}
          mode="date"
          onConfirm={handleConfirm}
          onCancel={hideDatePicker}
        /> */}
      </If>
    </View>
  );
};

export default DateTimePicker;
