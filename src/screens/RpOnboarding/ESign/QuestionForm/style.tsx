import {StyleSheet} from 'react-native';
import {ColorItem} from '../../../../hooks/global/useTheme/themeColors';
import {spacing} from '@design-system';
import {fontPixel, heightPixel} from '@utils/deviceUtils';

export default (colors: ColorItem) =>
  StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: '#fff',
      },
      header: {
        paddingHorizontal: 20,
        paddingTop: 20,
        paddingBottom: 20,
        backgroundColor: '#fff', // optional for sticky feel
        zIndex: 10, // keeps header above scroll content
        elevation: 2, // Android shadow
        shadowColor: '#000',
        shadowOffset: { width: 0, height: 2 },
        shadowOpacity: 0.1,
        shadowRadius: 4,
      },
      
      scrollContent: {
        paddingHorizontal: 20,
        paddingBottom: 40,
      },
      
      headerTitle: {
        fontSize: fontPixel(20),
        fontWeight: '700',
        // color: colors.primary.textDark, // or adjust per theme
      },
      
      title: {
        fontSize: 24,
        fontWeight: '600',
        marginBottom: 20,
      },
      label: {
        fontSize: 16,
        marginTop: 15,
      },
      input: {
        height: 40,
        borderColor: '#ccc',
        borderWidth: 1,
        paddingHorizontal: 10,
        borderRadius: 5,
        marginTop: 5,
      },
      pickerContainer: {
        borderWidth: 1,
        borderColor: '#ccc',
        borderRadius: 5,
        overflow: 'hidden',
        marginTop: 5,
      },
      error: {
        color: 'red',
        marginTop: 4,
        fontSize: 12,
      },
      errorInput: {
        borderColor: 'red',
      },
      submitButton: {
        marginTop: 30,
      },
      btnContainer: {
        flex: 1,
        width: 'auto',
        alignItems:'center',
        marginTop:10
      },
      
  });
