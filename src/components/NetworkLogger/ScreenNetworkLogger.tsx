import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
  SafeAreaView,
} from 'react-native';
import NetworkLogger from 'react-native-network-logger';

const ScreenNetworkLogger = ({navigation}) => (
  <SafeAreaView style={styles.container}>
    <NetworkLogger />
    <TouchableOpacity onPress={() => navigation.goBack()}>
      <View style={styles.textContainer}>
        <Text style={styles.backText}>Back</Text>
      </View>
    </TouchableOpacity>
  </SafeAreaView>
);

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  textContainer: {
    justifyContent: 'center',
    alignItems: 'center',
    margin: 10,
  },
  backText: {
    fontFamily: 'AnekLatin-SemiBold',
    color: 'blue',
    fontSize: 18,
    textAlign: 'center',
  },
});

export default ScreenNetworkLogger;
