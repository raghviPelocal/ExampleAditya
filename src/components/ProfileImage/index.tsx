import React from 'react';
import {View, Text, Image, StyleSheet} from 'react-native';

interface ProfileProps {
  imageUri?: string;
  name: string;
  size?: number;
}

const ProfileImage: React.FC<ProfileProps> = ({imageUri, name, size = 50}) => {
  // Function to extract initials from the name
  const getInitials = (_name: string) => {
    if (!_name) {
      return '';
    }
    const nameArray = _name.split(' ');
    const initials = nameArray
      .map(item => item[0])
      .join('')
      .toUpperCase();
    return initials;
  };

  return (
    <View style={[styles.container, {width: size, height: size}]}>
      {imageUri ? (
        <Image
          source={{uri: imageUri}}
          style={[
            styles.image,
            {width: size, height: size, borderRadius: size / 2},
          ]}
        />
      ) : (
        <View
          style={[
            styles.initialsContainer,
            {width: size, height: size, borderRadius: size / 2},
          ]}>
          <Text style={[styles.initialsText, {fontSize: size - size / 2}]}>
            {getInitials(name)}
          </Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  image: {
    resizeMode: 'cover',
  },
  initialsContainer: {
    backgroundColor: '#ccc',
    justifyContent: 'center',
    alignItems: 'center',
  },
  initialsText: {
    fontSize: 20,
    color: '#fff',
  },
});

export default ProfileImage;
