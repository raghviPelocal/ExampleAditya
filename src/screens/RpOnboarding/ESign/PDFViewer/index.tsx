import {View, Text, SafeAreaView,TouchableOpacity} from 'react-native';
import React, {useEffect, useMemo} from 'react';
import {useTheme} from '@hooks/global/useTheme';
import getStyles from './style';
import CustomButton from '@components/CustomButton';
import {screen} from '@utils/deviceUtils';
import {CUSTOM_BUTTON_TYPES} from '@components/CustomButton/constants';
import PartnerLogoHeader from '@components/PartnerLogoHeader';
import {useLocale} from '@hooks/global/useLocale';
import Pdf from 'react-native-pdf';
import {useDispatch, useSelector} from 'react-redux';
import {rootState} from '@services/redux/rootState';
import {
  clearGetSignedDocumentData,
  fetchGetSignedDocument,
} from './Redux/slicePDFViewer';
import {ToastError} from '@utils/ToastUtil';

export const cropType = 'sqr';

const PDFViewer = ({navigation}) => {
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const {translate: t} = useLocale();
  const dispatch = useDispatch();
  const {dataGetSignedPdf} = useSelector(
    (state: rootState) => state.reducerEsignHome,
  );

  const {
    dataGetSignedDocument,
    errorGetSignedDocument,
    isLoadingGetSignedDocument,
  } = useSelector((state: rootState) => state.reducerPDFViewer);

  useEffect(() => {
    if (dataGetSignedDocument?.data?.status === 'success') {
      navigation.replace('SignedDocScreen', {
        refId: dataGetSignedPdf?.data?.reference_id ?? 0,
        docket_id: dataGetSignedDocument?.data?.docket_id,
        document_id:
          dataGetSignedDocument?.data?.signer_info[0]?.document_id.toString(),
      });
    } //else {
    //ToastError(dataGetSignedDocument?.data?.message ?? '');
    //}
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dataGetSignedDocument]);

  useEffect(() => {
    if (errorGetSignedDocument) {
      ToastError(errorGetSignedDocument);
    }
  }, [errorGetSignedDocument]);

  const source = {
    uri: `data:application/pdf;base64,${dataGetSignedPdf?.data?.content}`,
    cache: true,
  };

  useEffect(() => {
    return () => {
      dispatch(clearGetSignedDocumentData());
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SafeAreaView style={styles.mainContainer}>
      <View style={styles.partnerLogoContainer}>
        <PartnerLogoHeader />
      </View>
      <View style={styles.headerContainer}>
        <Text style={styles.text1}>{t('eSign.pdfViewer.eSigningn')}</Text>
        <Text style={styles.text2}>{`${t(
          'eSign.pdfViewer.documentId',
        )}${dataGetSignedPdf?.data?.reference_id?.toString()}`}</Text>
      </View>
      <Pdf
        trustAllCerts={false}
        source={source}
        onLoadComplete={(_numberOfPages, _filePath) => {}}
        onPageChanged={(_page, _numberOfPages) => {}}
        onError={_error => {}}
        onPressLink={_uri => {}}
        style={styles.pdf}
      />
      <View style={styles.footerContainer}>
        <View style={styles.btnContainer}>
          <CustomButton
            title={t('eSign.pdfViewer.cta')}
            buttonWidth={screen.w * 0.85}
            type={CUSTOM_BUTTON_TYPES.DEFAULT}
            buttonColor={colors.primary.buttonGreenNew}
            isLoading={isLoadingGetSignedDocument}
            handleButtonPress={() => {
              dispatch(
                fetchGetSignedDocument({
                  content: dataGetSignedPdf?.data?.content ?? '',
                  pdf_url: dataGetSignedPdf?.data?.pdf_url ?? '',
                  reference_id: dataGetSignedPdf?.data?.reference_id ?? 0,
                  stamp_paper_number: '000',
                }),
              );
            }}
          />
          <View style={styles.btnContainer}>
            <TouchableOpacity onPress={() => navigation.goBack()} style={styles.goBackBtnContainer}>
              <Text style={styles.goBackText}>Go Back</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </SafeAreaView>
  );
};

export default PDFViewer;
