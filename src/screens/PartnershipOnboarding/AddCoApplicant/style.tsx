import { StyleSheet } from 'react-native';

export default StyleSheet.create({
  mainContainer: {
    flex: 1,
    backgroundColor: '#fff',
    justifyContent: 'flex-start',
  },
  bodyCard: {
    backgroundColor: '#fff',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 10,
  },
  redStar: {
    color: 'red',
    marginRight: 2,
  },
  actionButton: {
    marginTop: 15,
  },
  checkOffer: {
    color: '#2675c9',
    textAlign: 'center',
    marginVertical: 16,
    textDecorationLine: 'underline',
    fontWeight: '500',
    fontSize: 16,
  },
});
