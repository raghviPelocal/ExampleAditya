// import React, {useEffect, useMemo, useRef} from 'react';
// import {
//   View,
//   Text,
//   TextInput,
//   TouchableOpacity,
//   ScrollView,
// } from 'react-native';
// import getStyles from './style';
// import {useTheme} from '@hooks/global/useTheme';
// import If from '@components/If';

// type ComponentOtpViewProps = {
//   otpValue?: string;
//   setOtpValue?: (t: string) => void;
//   otpError?: boolean;
//   errorMessage?: string;
// };
// const ComponentOtpView = (props: ComponentOtpViewProps) => {
//   const {otpValue, setOtpValue, otpError, errorMessage} = props;
//   const {colors} = useTheme();
//   const textInputRef = useRef<TextInput>(null);
//   const styles = useMemo(() => getStyles(colors), [colors]);

//   useEffect(() => {
//     textInputRef?.current?.focus();
//   }, []);

//   const onChangeText = (text: string) => {
//     setOtpValue?.(text);
//   };

//   return (
//     <View style={styles.mainContainer}>
//       <ScrollView
//         style={styles.container}
//         keyboardDismissMode="none"
//         keyboardShouldPersistTaps="never">
//         <View style={styles.hiddenView}>
//           <TextInput
//             ref={textInputRef}
//             autoFocus
//             keyboardType="number-pad"
//             maxLength={6}
//             onChangeText={text => onChangeText(text)}
//             value={otpValue}
//             contextMenuHidden
//             selectTextOnFocus={false}
//           />
//         </View>
//         <View style={styles.parentPinView}>
//           <PinComponent
//             text={otpValue?.[0]}
//             textInputRef={textInputRef}
//             index={1}
//             otpValue={otpValue}
//             otpError={otpError}
//           />
//           <PinComponent
//             text={otpValue?.[1]}
//             textInputRef={textInputRef}
//             index={2}
//             otpValue={otpValue}
//             otpError={otpError}
//           />
//           <PinComponent
//             text={otpValue?.[2]}
//             textInputRef={textInputRef}
//             index={3}
//             otpValue={otpValue}
//             otpError={otpError}
//           />
//           <PinComponent
//             text={otpValue?.[3]}
//             textInputRef={textInputRef}
//             index={4}
//             otpValue={otpValue}
//             otpError={otpError}
//           />
//           <PinComponent
//             text={otpValue?.[4]}
//             textInputRef={textInputRef}
//             index={5}
//             otpValue={otpValue}
//             otpError={otpError}
//           />
//           <PinComponent
//             text={otpValue?.[5]}
//             textInputRef={textInputRef}
//             index={6}
//             otpValue={otpValue}
//             otpError={otpError}
//           />
//         </View>
//       </ScrollView>
//       <If condition={otpError && errorMessage?.length !== 0}>
//         <Text style={styles.errorText}>{errorMessage}</Text>
//       </If>
//     </View>
//   );
// };

// const PinComponent = ({text, textInputRef, index, otpValue, otpError}) => {
//   const {colors} = useTheme();
//   const styles = useMemo(() => getStyles(colors), [colors]);
//   const activeBorder =
//     otpValue?.length + 1 === index ? styles.activePinBorder : null;

//   return (
//     <TouchableOpacity
//       activeOpacity={0.7}
//       style={
//         !otpError
//           ? [styles.subParentPinView, activeBorder]
//           : [styles.subParentPinView, styles.errorBorder]
//       }
//       onPress={() => textInputRef?.current?.focus()}>
//       <Text style={styles.digitsStyle}>{text}</Text>
//     </TouchableOpacity>
//   );
// };

// export default ComponentOtpView;


import React, { useEffect, useMemo, useRef, forwardRef, useImperativeHandle } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import getStyles from './style';
import { useTheme } from '@hooks/global/useTheme';
import If from '@components/If';

type ComponentOtpViewProps = {
  otpValue?: string;
  setOtpValue?: (t: string) => void;
  otpError?: boolean;
  errorMessage?: string;
};

const ComponentOtpView = forwardRef<any, ComponentOtpViewProps>((props, ref) => {
  const { otpValue, setOtpValue, otpError, errorMessage } = props;
  const { colors } = useTheme();
  const textInputRef = useRef<TextInput>(null);
  const styles = useMemo(() => getStyles(colors), [colors]);

  // Expose focus to parent
  useImperativeHandle(ref, () => ({
    focus: () => {
      textInputRef.current?.focus();
    },
  }));

  useEffect(() => {
    textInputRef?.current?.focus();
  }, []);

  const onChangeText = (text: string) => {
    setOtpValue?.(text);
  };

  return (
    <View style={styles.mainContainer}>
      <ScrollView
        style={styles.container}
        keyboardDismissMode="none"
        keyboardShouldPersistTaps="never">
        <View style={styles.hiddenView}>
          <TextInput
            ref={textInputRef}
            autoFocus
            keyboardType="number-pad"
            maxLength={6}
            onChangeText={text => onChangeText(text)}
            value={otpValue}
            contextMenuHidden
            selectTextOnFocus={false}
          />
        </View>
        <View style={styles.parentPinView}>
          {[0, 1, 2, 3, 4, 5].map(idx => (
            <PinComponent
              key={idx}
              text={otpValue?.[idx]}
              textInputRef={textInputRef}
              index={idx + 1}
              otpValue={otpValue}
              otpError={otpError}
            />
          ))}
        </View>
      </ScrollView>
      <If condition={otpError && errorMessage?.length !== 0}>
        <Text style={styles.errorText}>{errorMessage}</Text>
      </If>
    </View>
  );
});

const PinComponent = ({ text, textInputRef, index, otpValue, otpError }) => {
  const { colors } = useTheme();
  const styles = useMemo(() => getStyles(colors), [colors]);
  const activeBorder =
    otpValue?.length + 1 === index ? styles.activePinBorder : null;

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      style={
        !otpError
          ? [styles.subParentPinView, activeBorder]
          : [styles.subParentPinView, styles.errorBorder]
      }
      onPress={() => textInputRef?.current?.focus()}>
      <Text style={styles.digitsStyle}>{text}</Text>
    </TouchableOpacity>
  );
};

export default ComponentOtpView;
