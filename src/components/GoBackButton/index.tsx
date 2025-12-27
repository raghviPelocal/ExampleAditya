import React from 'react';
import {TouchableOpacity, Text, GestureResponderEvent} from 'react-native';
import {useTheme} from '@hooks/global/useTheme';
import styles from './style';

interface GoBackButtonProps {
  navigation: any;
  label?: string;
}

const GoBackButton: React.FC<GoBackButtonProps> = ({navigation, label = 'Go Back'}) => {
  const {colors} = useTheme();
  const themedStyles = styles(colors);

  const handleGoBack = (event: GestureResponderEvent) => {
    if (navigation?.canGoBack()) {
      navigation.goBack();
    } else {
      console.warn('No screen to go back to.'); 
    }
  };

  return (
    <TouchableOpacity style={themedStyles.buttonContainer} onPress={handleGoBack}>
      <Text style={themedStyles.buttonText}>{label}</Text>
    </TouchableOpacity>
  );
};

export default GoBackButton;
