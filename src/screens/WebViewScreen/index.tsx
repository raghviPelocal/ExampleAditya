import React, { useEffect, useMemo, useState } from 'react';
import { WebView } from 'react-native-webview';
import {
  View,
  Text,
  TouchableOpacity,
  Image,
  ActivityIndicator,
  Linking,
  Alert,
} from 'react-native';
import { useTheme } from '@hooks/global/useTheme';
import getStyles from './style';
import { Images } from '@assets/Images';
import Pdf from 'react-native-pdf';
import CookieManager from '@react-native-cookies/cookies';

const WebViewScreen = ({ navigation, route }) => {
  const [loading, setLoading] = useState(true);

  const url = route?.params?.url;

  const title = route?.params?.title;
    console.log('URL in WebViewScreen:', url, title);
  const content = route?.params?.content;

  const onVerificationStatus = route?.params?.onVerificationStatus;
  const handleBackPress = () => {
    navigation?.goBack();
  };
  const { colors } = useTheme();

  useEffect(() => {
    if (!url) return;
    CookieManager.get(url, true)
      .then(cookies => {
        console.log('Cookies Before Login:', cookies);
      })
      .catch(error => {
        console.error('Cookie fetch error:', error);
      });
  }, [url]);

  const styles = useMemo(() => getStyles(colors), [colors]);
  return (
    <View style={styles.mainContainer}>
      <View style={styles.headerContainer}>
        <TouchableOpacity
          style={styles.backContainer}
          onPress={handleBackPress}>
          <Image
            style={styles.backImage}
            source={Images.backIconBlack}
            resizeMode="contain"
          />
        </TouchableOpacity>
        <Text style={styles.titleStyle}>{title}</Text>
      </View>

      {loading && content && (
        <View style={styles.fullScreenLoader}>
          <ActivityIndicator size="large" color={colors.primary.red} />
          <Text style={styles.loadingText}>Verifying identity. Please keep the app open...</Text>
        </View>
      )}

      {url?.includes('.pdf') ? (
        <Pdf
          trustAllCerts={false}
          source={{
            uri: url,
            cache: true,
          }}
          onLoadComplete={(_numberOfPages, _filePath) => { }}
          onPageChanged={(_page, _numberOfPages) => { }}
          onError={_error => { }}
          onPressLink={_uri => { }}
          style={styles.pdf}
        />
      ) : (
        <WebView
          source={content ? { html: content } : { uri: url }}
          style={styles.webViewStyle}
          startInLoadingState
          javaScriptEnabled={true}
          domStorageEnabled={true}
          ignoreSslError={true}
          thirdPartyCookiesEnabled={true}
          sharedCookiesEnabled={true}
          mixedContentMode="always"  
          originWhitelist={['*']} 
          // allowUniversalAccessFromFileURLs={true}
          // setSupportMultipleWindows={true}
          setSupportMultipleWindows={false}
          allowsInlineMediaPlayback={true}
          androidLayerType="hardware" 
          // setAllowUniversalAccessFromFileURLs={true}
          onLoadStart={() => {
            if (content) setLoading(true);
          }}
          onError={() => {
            setLoading(false);
          }}
          onHttpError={() => {
            setLoading(false);
          }}
          onShouldStartLoadWithRequest={(event) => {
            const url = event.url;

            if (url.startsWith('finverse://')) {
              Linking.openURL(url).catch(() => {
                Alert.alert('Cannot open link:', url);
              });
              return false;
            }

            return true; 
          }}
          // onReceivedSslError={(webview, handler, error) => {
          //   handler.proceed();
          // }}
          renderLoading={() => (
            <View style={styles.loaderView}>
              <ActivityIndicator size="large" color={colors.primary.red} />
            </View>
          )}
          onNavigationStateChange={navState => {
            const { url: urlNavState, loading: navLoading } = navState;
            if (content && !navState.loading) {
              setTimeout(() => {
                setLoading(false);
              }, 1000);
            }
            if (
              onVerificationStatus &&
              urlNavState.includes('/api/v1/aadhaar/e-kyc-webhook')
            ) {
              onVerificationStatus();
            }
          }}
          onRenderProcessGone={(event) => {
            console.warn("WebView process crashed: ", event.nativeEvent.didCrash);
          }}
          onLoadEnd={async () => {
            if (!url) return;
            try {
              const cookies = await CookieManager.get(url, true);
              console.log('Cookies After Login:', cookies);
            } catch (error) {
              console.error('Cookie fetch error:', error);
            }
          }}
        />
      )}
    </View>
  );
};

export default WebViewScreen;