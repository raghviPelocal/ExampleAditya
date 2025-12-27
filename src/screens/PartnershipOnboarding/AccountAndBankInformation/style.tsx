import { StyleSheet } from 'react-native';

export default () => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f8f8',
    padding: 10,
  },
  title: {
    fontSize: 19,
    fontWeight: '600',
    textAlign: 'center',
    marginVertical: 30,
    color: '#333',
  },
  section: {
    backgroundColor: '#fff',
    borderRadius: 6,
    marginBottom: 16,
    overflow: 'hidden',
    borderColor: '#e3e3e3',
    borderWidth: 1,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#e3e3e3',
    backgroundColor: '#f8f8f8',
  },
  sectionHeaderText: {
    fontSize: 17,
    color: '#212121',
    fontWeight: '500',
    marginLeft: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 8,
    paddingHorizontal: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ededed',
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  label: {
    width: 140,
    color: '#333',
    fontSize: 15,
    fontWeight: '400',
  },
  value: {
    flex: 1,
    color: '#222',
    fontSize: 15,
    fontWeight: '400',
  },
});
