import {SafeAreaView, Image} from 'react-native';
import React from 'react';
import {Images} from '@assets/Images';
import getStyles from './style';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';

const PartnerLogoHeader = () => {
  const styles = getStyles();
  return (
    <ErrorBoundary tag="PartnerLogoHeader">
      <SafeAreaView style={styles.container}>
        <Image
          source={Images.abhflLogoPartner}
          resizeMode="contain"
          style={styles.partnerImage}
        />
      </SafeAreaView>
    </ErrorBoundary>
  );
};

export default PartnerLogoHeader;
