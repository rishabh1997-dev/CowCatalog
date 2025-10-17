import React, { useCallback, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Alert,
  TouchableOpacity,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSelector, useDispatch } from 'react-redux';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { RootState } from '@redux/store';
import { addCow } from '@redux/cowSlice';
import Input from '@components/Input';
import Button from '@components/Button';
import Scroller from '@components/Scroller';
import Styles from '@theme/Styles';
import { Cow } from '../types/Cow';
import {moderateScale} from 'react-native-size-matters';


interface AddCowScreenProps {
  navigation: any;
}

interface FormData {
  earTag: string;
  sex: 'Male' | 'Female';
  pen: string;
  status: 'Active' | 'In Treatment' | 'Deceased';
  weight: string;
}

const AddCowScreen: React.FC<AddCowScreenProps> = ({ navigation }) => {
  const dispatch = useDispatch();
  const { cows } = useSelector((state: RootState) => state.cows);

  // Yup validation schema
  const validationSchema = useMemo(() => yup.object().shape({
    earTag: yup
      .string()
      .required('Ear tag is required')
      .test('unique-ear-tag', 'Ear tag must be unique', function(value) {
        if (!value) return true;
        return !cows.some(cow => cow.earTag.toLowerCase() === value.toLowerCase());
      }),
    sex: yup
      .string()
      .oneOf(['Male', 'Female'], 'Please select a valid sex')
      .required('Sex is required'),
    pen: yup
      .string()
      .required('Pen is required')
      .min(1, 'Pen cannot be empty'),
    status: yup
      .string()
      .oneOf(['Active', 'In Treatment', 'Deceased'], 'Please select a valid status')
      .required('Status is required'),
    weight: yup
      .string()
      .test('positive-weight', 'Weight must be a positive number', function(value) {
        if (!value || value.trim() === '') return true;
        const num = Number(value);
        return !isNaN(num) && num > 0;
      }),
  }), [cows]);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({
    resolver: yupResolver(validationSchema) as any,
    defaultValues: {
      earTag: '',
      sex: 'Female',
      pen: '',
      status: 'Active',
      weight: '',
    },
  });

  const onSubmit = useCallback(async (data: FormData) => {
    try {
      const newCowData = {
        earTag: data.earTag.trim(),
        sex: data.sex,
        pen: data.pen.trim(),
        status: data.status,
        weight: data.weight && data.weight.trim() !== '' ? Number(data.weight) : undefined,
      };

      dispatch(addCow(newCowData));

      Alert.alert(
        'Success',
        'Cow added successfully!',
        [
          {
            text: 'OK',
            onPress: () => {
              reset();
              navigation.goBack();
            },
          },
        ]
      );
    } catch (error) {
      Alert.alert('Error', 'Failed to add cow. Please try again.');
    }
  }, [dispatch, reset, navigation]);

  const sexOptions = useMemo(() => ['Male', 'Female'], []);
  const statusOptions = useMemo(() => ['Active', 'In Treatment', 'Deceased'], []);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => navigation.goBack()} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Add New Cow</Text>
        <View style={styles.placeholder} />
      </View>

      <Scroller style={styles.content}>
        <View style={styles.form}>
          <Controller
            control={control}
            name="earTag"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Ear Tag"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.earTag?.message}
                required
                placeholder="e.g., C001"
                autoCapitalize="characters"
              />
            )}
          />

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Sex *</Text>
            <Controller
              control={control}
              name="sex"
              render={({ field: { onChange, value } }) => (
                <View style={styles.optionsContainer}>
                  {sexOptions.map((option) => (
                    <TouchableOpacity
                      key={option}
                      style={[
                        styles.optionButton,
                        value === option && styles.optionButtonActive,
                      ]}
                      onPress={() => onChange(option)}
                    >
                      <Text style={[
                        styles.optionText,
                        value === option && styles.optionTextActive,
                      ]}>
                        {option}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            />
            {errors.sex && (
              <Text style={styles.errorText}>{errors.sex.message}</Text>
            )}
          </View>

          <Controller
            control={control}
            name="pen"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Pen"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.pen?.message}
                required
                placeholder="e.g., Pen A"
              />
            )}
          />

          <View style={styles.section}>
            <Text style={styles.sectionLabel}>Status *</Text>
            <Controller
              control={control}
              name="status"
              render={({ field: { onChange, value } }) => (
                <View style={styles.optionsContainer}>
                  {statusOptions.map((option) => (
                    <TouchableOpacity
                      key={option}
                      style={[
                        styles.optionButton,
                        value === option && styles.optionButtonActive,
                      ]}
                      onPress={() => onChange(option)}
                    >
                      <Text style={[
                        styles.optionText,
                        value === option && styles.optionTextActive,
                      ]}>
                        {option}
                      </Text>
                    </TouchableOpacity>
                  ))}
                </View>
              )}
            />
            {errors.status && (
              <Text style={styles.errorText}>{errors.status.message}</Text>
            )}
          </View>

          <Controller
            control={control}
            name="weight"
            render={({ field: { onChange, onBlur, value } }) => (
              <Input
                label="Weight (kg)"
                value={value}
                onChangeText={onChange}
                onBlur={onBlur}
                error={errors.weight?.message}
                placeholder="e.g., 450"
                keyboardType="numeric"
              />
            )}
          />

          <View style={styles.buttonContainer}>
            <Button
              title="Cancel"
              onPress={() => navigation.goBack()}
              variant="outline"
              style={styles.cancelButton}
            />
            <Button
              title="Add Cow"
              onPress={handleSubmit(onSubmit as any)}
              loading={isSubmitting}
              style={styles.submitButton}
            />
          </View>
        </View>
      </Scroller>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Styles.colors.appBackgroundColor,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: moderateScale(16),
    paddingVertical: moderateScale(16),
    backgroundColor: Styles.colors.background.primary,
    borderBottomWidth: moderateScale(1),
    borderBottomColor: Styles.colors.border.light,
  },
  backButton: {
    paddingVertical: moderateScale(8),
  },
  backButtonText: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.primary.blue,
  },
  title: {
    ...Styles.typography.fontBold,
    ...Styles.typography.fontSizes.heading_medium,
    color: Styles.colors.text.primary,
  },
  placeholder: {
    width: moderateScale(60),
  },
  content: {
    flex: 1,
  },
  form: {
    padding: moderateScale(16),
  },
  section: {
    marginBottom: moderateScale(16),
  },
  sectionLabel: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.secondary,
    marginBottom: moderateScale(8),
  },
  optionsContainer: {
    flexDirection: 'row',
    gap: moderateScale(12),
  },
  optionButton: {
    flex: 1,
    paddingVertical: moderateScale(12),
    paddingHorizontal: moderateScale(5),
    borderRadius: Styles.borderRadius.medium.borderRadius,
    backgroundColor: Styles.colors.background.secondary,
    borderWidth: 1,
    borderColor: Styles.colors.border.medium,
    alignItems: 'center',
  },
  optionButtonActive: {
    backgroundColor: Styles.colors.primary.blue,
    borderColor: Styles.colors.primary.blue,
  },
  optionText: {
    ...Styles.typography.fontMedium,
    ...Styles.typography.fontSizes.medium,
    color: Styles.colors.text.secondary,
  },
  optionTextActive: {
    color: Styles.colors.text.white,
  },
  buttonContainer: {
    flexDirection: 'row',
    gap: moderateScale(12),
    marginTop: moderateScale(24),
  },
  cancelButton: {
    flex: 1,
  },
  submitButton: {
    flex: 1,
  },
  errorText: {
    ...Styles.typography.fontRegular,
    ...Styles.typography.fontSizes.small,
    color: Styles.colors.status.error,
    marginTop: moderateScale(4),
  },
});

export default AddCowScreen;
