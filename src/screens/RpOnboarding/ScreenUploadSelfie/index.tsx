import React, { useEffect, useMemo, useState } from 'react';
import {
  View,
  Text,
  SafeAreaView,
  Keyboard,
  TouchableWithoutFeedback,
  Image,
  Platform,
  Alert,
  TouchableOpacity,
  PermissionsAndroid,
} from 'react-native';

import { launchCamera, launchImageLibrary, Asset, CameraOptions, ImageLibraryOptions } from 'react-native-image-picker';
import PhotoManipulator from 'react-native-photo-manipulator';

import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import { screen } from '@utils/deviceUtils';
import { CUSTOM_BUTTON_TYPES } from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import { useLocale } from '@hooks/global/useLocale';
import { Images } from '@assets/Images';
import If from '@components/If';
import CustomModal from '@components/CustomModal';
import { clearRpUploadSelfie, uploadSelfie } from './Redux/sliceUploadSelfie';
import { useDispatch, useSelector } from 'react-redux';
import { rootState } from '@services/redux/rootState';
import { ToastError } from '@utils/ToastUtil';
import { infoLog } from '@utils/LogUtils';

export const cropType = 'sqr';          // kept for compatibility – not used below

/* ------------------------------------------------------------------------ */

const CAMERA_PERMISSION = PermissionsAndroid.PERMISSIONS.CAMERA;

const pickerOpts: CameraOptions & ImageLibraryOptions = {
  mediaType: 'photo',
  quality: 1.0, // ✅ High quality (range is 0.0 to 1.0)
  selectionLimit: 1,
  cameraType: 'front',
};

const ScreenUploadSelfie = ({ navigation }) => {
  /* ---------- hooks & state ---------- */
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const { translate: t } = useLocale();
  const dispatch = useDispatch();
  const { isLoadingUploadSelfie, dataUploadSelfie, errorUploadSelfie } =
    useSelector((state: rootState) => state.reducerUploadSelfie);

  const [image, setImage] = useState<Asset | undefined>(undefined);
  const [modalVisible, setModalVisible] = useState(false);

  /* ---------- effects ---------- */
  useEffect(() => {
    if (dataUploadSelfie?.statusCode === 200) setModalVisible(true);
  }, [dataUploadSelfie]);

  useEffect(() => {
    if (errorUploadSelfie) ToastError(errorUploadSelfie);
  }, [errorUploadSelfie]);

  useEffect(() => {
    return () => {
      dispatch(clearRpUploadSelfie());
    };
  }, [dispatch]);


  /* ---------- permission helpers ---------- */
  const askCameraPermission = async () => {
    if (Platform.OS !== 'android') return true;               // iOS handled by plist
    const res = await PermissionsAndroid.request(CAMERA_PERMISSION);
    return res === PermissionsAndroid.RESULTS.GRANTED;
  };

  /* ---------- crop helper ---------- */
  // const cropToSquare400 = async (asset: Asset): Promise<Asset> => {
  //   if (!asset.uri) return asset;
  //   try {
  //     const size = 400;
  //     const croppedUri = await PhotoManipulator.crop({
  //       uri: asset.uri,
  //       cropRegion: {
  //         x: (asset.width! - size) / 2,
  //         y: (asset.height! - size) / 2,
  //         width: size,
  //         height: size,
  //       },
  //     });
  //     return { ...asset, uri: croppedUri, width: size, height: size };
  //   } catch (e) {
  //     infoLog('Crop failed; using raw image', e);
  //     return asset;
  //   }
  // };

  const cropToSquare400 = async (asset: Asset): Promise<Asset> => {
    if (!asset.uri) return asset;

    const size = 400;

    try {
      /* different library versions have different signatures: 
         v1.x – crop(uri, cropRect, targetSize?) 
         v2.x – crop({ uri, cropRegion, targetSize? })         */
      const croppedUri =
        typeof PhotoManipulator.crop === 'function' &&
          PhotoManipulator.crop.length === 1     // v2.x style
          ? await PhotoManipulator.crop({
            uri: asset.uri,
            cropRegion: {
              x: (asset.width! - size) / 2,
              y: (asset.height! - size) / 2,
              width: size,
              height: size,
            },
            targetSize: { width: size, height: size },
          })
          : await PhotoManipulator.crop(        // fallback v1.x
            asset.uri,
            {
              x: (asset.width! - size) / 2,
              y: (asset.height! - size) / 2,
              width: size,
              height: size,
            },
            { width: size, height: size },
          );

      return { ...asset, uri: croppedUri, width: size, height: size };
    } catch (err) {
      infoLog('Crop failed, falling back to raw image:', err);
      return asset;                              // fallback → still show preview
    }
  };


  /* ---------- picker flows ---------- */
  const handlePickerResult = async (res) => {
    if (res.didCancel || !res.assets?.length) {
      // console.log('User cancelled or no image returned');
      return;
    }

    let asset = res.assets[0];
    // console.log('Picked raw image:', asset);

    asset = await cropToSquare400(asset);        // always resolves
    // console.log('Final image for preview:', asset);

    setImage(asset);
  };



  const openCamera = async () => {
    if (!(await askCameraPermission())) return;
    launchCamera(pickerOpts, handlePickerResult);
  };

  const openGallery = () => launchImageLibrary(pickerOpts, handlePickerResult);

  const showChooser = () =>
    Alert.alert(
      '',
      'Select an option',
      [
        { text: 'Open Camera', onPress: openCamera },
        { text: 'Open Gallery', onPress: openGallery },
      ],
      { cancelable: true },
    );

  /* ---------- upload ---------- */
  const captureData = (_image: Asset) => {
    const uri = _image.uri || '';
    const name = _image.fileName || uri.split('/').pop() || 'image.jpg';
    const type = _image.type || 'image/jpeg';
    dispatch(uploadSelfie({ user_profile: { uri, name, type } }));
  };

  /* ---------- render ---------- */
  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <SafeAreaView style={styles.mainContainer}>
        {/* Header ---------------------------------------------------------- */}
        <View style={styles.partnerLogoContainer}>
          <PartnerLogoHeader />
        </View>

        <View style={styles.headerContainer}>
          <Text style={styles.text1}>{t('rpUploadSelfie.headerText1')}</Text>
          <Text style={styles.text2}>{t('rpUploadSelfie.subscriptionText')}</Text>
        </View>

        {/* Preview frame --------------------------------------------------- */}
        <View style={styles.flex}>
          <View style={styles.numberContainer}>
            <Image
              style={styles.imageFrame}
              source={Images.cameraFrameFace}
              resizeMode="contain"
            />
            {/* <If condition={!!image}>
              <View style={styles.faceImageContainer}>
                <Image
                  resizeMode="contain"
                  style={styles.faceImage}
                  source={image ? { uri: image.uri } : Images.cameraFrameFace}
                />
              </View>
            </If> */}
            {image?.uri ? (
              <View style={styles.faceImageContainer}>
                <Image
                  resizeMode="contain"
                  style={styles.faceImage}
                  source={{ uri: image.uri }}
                />
              </View>
            ) : null}

          </View>
        </View>

        {/* Footer ---------------------------------------------------------- */}
        <View style={styles.footerContainer}>
          <View style={styles.btnContainer}>
            <CustomButton
              title={image ? 'Retake' : 'Open Camera'}
              buttonWidth={screen.w * 0.85}
              type={CUSTOM_BUTTON_TYPES.DEFAULT}
              buttonColor={colors.primary.buttonPurple}
              handleButtonPress={showChooser}
            />

            <View style={styles.btnContainer}>
              <TouchableOpacity
                onPress={() => navigation.goBack()}
                style={styles.goBackBtnContainer}>
                <Text style={styles.goBackText}>Go Back</Text>
              </TouchableOpacity>
            </View>

            {/* <If condition={!!image}>
              <View style={styles.spacer} />
              <CustomButton
                isLoading={isLoadingUploadSelfie}
                title={t('rpUploadSelfie.proceed')}
                buttonWidth={screen.w * 0.85}
                type={CUSTOM_BUTTON_TYPES.DEFAULT}
                buttonColor={colors.primary.buttonGreenNew}
                handleButtonPress={() => image && captureData(image)}
              />
            </If> */}
            {image?.uri && (
              <>
                <View style={styles.spacer} />
                <CustomButton
                  isLoading={isLoadingUploadSelfie}
                  title={t('rpUploadSelfie.proceed')}
                  buttonWidth={screen.w * 0.85}
                  type={CUSTOM_BUTTON_TYPES.DEFAULT}
                  buttonColor={colors.primary.buttonGreenNew}
                  handleButtonPress={() => captureData(image)}
                />
              </>
            )}
          </View>
        </View>

        {/* Success modal --------------------------------------------------- */}
        <CustomModal
          visible={modalVisible}
          onClose={() => {
            setModalVisible(false);
            setTimeout(() => navigation.navigate('ScreenBankAccountVerification'), 250);
          }}
          modalText={t('rpUploadSelfie.profilePicVerified')}
        />
      </SafeAreaView>
    </TouchableWithoutFeedback>
  );
};

export default ScreenUploadSelfie;
