import React, { useMemo } from 'react';
import { SafeAreaView, View, Text } from 'react-native';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';

const NtcFlowCompleteScreen = ({ navigation }) => {
    const { colors } = useTheme();
    const styles = useMemo(() => getStyles(colors), [colors]);

    return (
        <SafeAreaView style={styles.root}>
            <View style={styles.card}>
                <Text style={styles.title}>NTC Flow is complete.</Text>

                <Text style={styles.sub}>
                    Click <Text style={styles.bold}>‘Continue’</Text> to check{'\n'}
                    <Text style={styles.quote}>“NON‑NTC Flow”</Text>
                </Text>

                <CustomButton
                    title="Continue"
                    type={CUSTOM_BUTTON_TYPES.DEFAULT}
                    buttonColor={colors.primary.buttonGreenNew}
                    buttonWidth="60%"
                    customButtonStyle={styles.cta}
                    handleButtonPress={() =>
                        navigation.navigate('ApplicantDetailsScreen', {
                            initialTab: 'PersonalDetails',
                            enableAccountAggregator: true,
                        })
                    }
                />
            </View>
        </SafeAreaView>
    );
};

export default NtcFlowCompleteScreen;