import React, { useMemo } from 'react';
import { View, Text, TextInput, ScrollView } from 'react-native';
import { Picker } from '@react-native-picker/picker';
import { Formik } from 'formik';
import * as Yup from 'yup';
import Toast from 'react-native-toast-message';
import { StackNavigationProp } from '@react-navigation/stack';

import { QuestionData } from './Constants/constant';
import CustomButton from '@components/CustomButton';
import GoBackButton from '@components/GoBackButton';
import { useTheme } from '@hooks/global/useTheme';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';

import getStyles from './style';
import { makePostRequest } from '@services/network/interceptor';
import { Configs } from '@services/network/Config';

type CaptureAnswerResponse = {
  statusCode: number;
  message: string;
  data: {
    q_id: number;
    ans_value: string;
  }[];
};

type QuestionFormScreenProps = {
  navigation: any;
};

const QuestionFormScreen: React.FC<QuestionFormScreenProps> = ({ navigation }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);

  const data = QuestionData.data;

  const initialValues: Record<string, string> = {};
  const validationShape: Record<string, any> = {};

  data.forEach((item) => {
    const key = item.id.toString();
    initialValues[key] = '';

    const [minStr, maxStr] = item.validation_value.split('-');
    const min = Number(minStr) || 0;
    const max = Number(maxStr);

    if (item.field_type === 'dropdown') {
      validationShape[key] = Yup.string().required('This field is required');
    } else if (!isNaN(max)) {
      validationShape[key] = Yup.number()
        .typeError('Only numeric values are allowed')
        .min(min, `Enter a number between ${min} and ${max}`)
        .max(max, `Enter a number between ${min} and ${max}`)
        .test('is-integer', 'Decimal values are not allowed', (value) =>
          value === undefined || Number.isInteger(value)
        )
        .required('This field is required');
    } else {
      validationShape[key] = Yup.number()
        .typeError('Only numeric values are allowed')
        .min(min, `Enter a number greater than ${min}`)
        .test('is-integer', 'Decimal values are not allowed', (value) =>
          value === undefined || Number.isInteger(value)
        )
        .required('This field is required');
    }
  });

  const validationSchema = Yup.object().shape(validationShape);

  const handleApiCall = async (values: Record<string, string>) => {
    const payload = {
      answers: Object.entries(values).map(([q_id, ans_value]) => ({
        q_id: Number(q_id),
        ans_value,
      })),
    };

    try {
      const response = await makePostRequest<CaptureAnswerResponse>(
        Configs.rpOnboarding.questionnaire.captureAnswer,
        payload
      );

      if (response.data.statusCode === 200) {
        Toast.show({
          type: 'success',
          text1: 'Success',
          text2: 'Answers submitted successfully!',
        });
        navigation.navigate('LoadingAndSuccessScreen');
      } else {
        Toast.show({
          type: 'error',
          text1: 'Failed',
          text2: response.data.message || 'Something went wrong!',
        });
      }
    } catch (error) {
      console.error('API error:', error);
      Toast.show({
        type: 'error',
        text1: 'Error',
        text2: 'Could not submit answers. Please try again.',
      });
    }
  };

  return (
    <Formik
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={handleApiCall}
    >
      {({ handleChange, handleBlur, handleSubmit, values, errors, touched, setFieldValue }) => (
        <View style={styles.container}>
          <View style={styles.header}>
            <Text style={styles.headerTitle}>Additional Details</Text>
          </View>

          <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
            {data.map((q) => (
              <View key={q.id}>
                <Text style={styles.label}>{q.question_name}</Text>

                {q.field_type === 'dropdown' ? (
                  <View
                    style={[
                      styles.pickerContainer,
                      errors[q.id.toString()] && touched[q.id.toString()] ? styles.errorInput : undefined,
                    ]}
                  >
                    <Picker
                      selectedValue={values[q.id.toString()]}
                      onValueChange={(val) => setFieldValue(q.id.toString(), val)}
                    >
                      <Picker.Item label="Select an option" value="" />
                      {q.options.map((opt) => (
                        <Picker.Item key={opt.id} label={opt.option_value} value={opt.option_value} />
                      ))}
                    </Picker>
                  </View>
                ) : (
                  <TextInput
                    style={[
                      styles.input,
                      errors[q.id.toString()] && touched[q.id.toString()] ? styles.errorInput : undefined,
                    ]}
                    keyboardType="numeric"
                    onChangeText={handleChange(q.id.toString())}
                    onBlur={handleBlur(q.id.toString())}
                    value={values[q.id.toString()]}
                  />
                )}

                {errors[q.id.toString()] && touched[q.id.toString()] && (
                  <Text style={styles.error}>{errors[q.id.toString()]}</Text>
                )}
              </View>
            ))}

            <View style={styles.btnContainer}>
              <CustomButton
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                title="Continue"
                buttonColor={colors.primary.buttonGreenNew}
                buttonWidth="85%"
                handleButtonPress={handleSubmit}
              />

              <View style={{ marginTop: 12, width: '100%', alignItems: 'center' }}>
                <GoBackButton navigation={navigation} />
              </View>
            </View>
          </ScrollView>
        </View>
      )}
    </Formik>
  );
};

export default QuestionFormScreen;
