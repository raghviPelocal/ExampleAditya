import {StyleSheet} from 'react-native';

const shadow = StyleSheet.create({
  thinShadow: {
    shadowColor: '#efefef',
    shadowOffset: {
      width: 1,
      height: 2,
    },
    shadowRadius: 5,
    shadowOpacity: 0.3,
    elevation: 2,
  },
  normalShadow: {
    shadowColor: '#efefef',
    shadowOffset: {
      width: 2,
      height: 4,
    },
    shadowRadius: 8,
    shadowOpacity: 0.6,
    elevation: 5,
  },
  heavyShadow: {
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 5,
    },
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 10,
  },
});

export default shadow;
