import {ActivityIndicator, Image, TouchableOpacity, View} from 'react-native';
import React, {useEffect, useMemo, useRef, useState} from 'react';
import getStyles from './style';

import {NavigationProp, ParamListBase} from '@react-navigation/native';
import InstagramStories from '@birdwingo/react-native-instagram-stories';
import {
  InstagramStoriesPublicMethods,
  InstagramStoryProps,
  StoryItemProps,
} from '@birdwingo/react-native-instagram-stories/src/core/dto/instagramStoriesDTO';
import {StoryData} from '@screens/HomeScreen/Constants/constants';
import {useTheme} from '@hooks/global/useTheme';
import {useDispatch} from 'react-redux';
import {viewStory} from '@screens/HomeScreen/Redux/sliceGetLeadCount';

type StoryWidgetProps = {
  isLoading: boolean;
  storyItems: StoryData[];
  navigation: NavigationProp<ParamListBase>;
};

const StoryWidget = (props: StoryWidgetProps) => {
  const {storyItems, isLoading} = props;
  const storyRef = useRef<InstagramStoriesPublicMethods>(null);
  const {colors} = useTheme();
  const styles = useMemo(() => getStyles(), []);
  const [data, setData] = useState<InstagramStoryProps[]>([]);

  const getInstaStories = (storyItems_: StoryData[]) => {
    const array: InstagramStoryProps[] = [];

    storyItems_.forEach(item => {
      const s: StoryItemProps[] = [];
      item?.stories?.forEach(innerItem => {
        const a: StoryItemProps = {
          id: innerItem?.story_id?.toString(),
          source: {
            uri: 'https://codeskulptor-demos.commondatastorage.googleapis.com/GalaxyInvaders/back07.jpg',
            //uri: innerItem?.story_image,
          },
          mediaType: innerItem?.mediaType === 'video' ? 'video' : 'image',
          animationDuration: innerItem?.duration ?? 5000,
        };
        s.push(a);
      });

      const tempStoryItem: InstagramStoryProps = {
        stories: s,
        id: item?.user_id.toString(),
        imgUrl: 'https://i.imgur.com/8CVSH15.jpeg',
        //imgUrl: item?.user_image,
        name: item?.user_name,
        renderAvatar: () => {
          return (
            <TouchableOpacity
              key={item?.user_id?.toString()}
              onPress={() => {
                storyRef.current?.show(item?.user_id?.toString());
              }}>
              <View
                style={[
                  styles.storyAvtarContainerStyle,
                  {
                    borderColor: item?.stories[item?.stories.length - 1]
                      .is_viewed
                      ? colors.primary.white
                      : colors.primary.pinkRed,
                  },
                ]}>
                <Image
                  style={styles.avtarImageStyle}
                  key={Math.random().toString()}
                  source={{uri: 'https://i.imgur.com/8CVSH15.jpeg'}}
                  //source={{uri: item?.user_image}}
                />
              </View>
            </TouchableOpacity>
          );
        },
        //seen: item?.stories[0]?.is_viewed,
      };
      array.push(tempStoryItem);
    });
    return array;
  };

  const dispatch = useDispatch();

  useEffect(() => {
    setData(getInstaStories(storyItems));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storyItems]);

  if (isLoading) {
    return (
      <View style={styles.loaderContainer}>
        <ActivityIndicator size={'large'} color={colors.primary.pinkRed} />
      </View>
    );
  }

  return (
    <View style={styles.containerStyle}>
      <InstagramStories
        ref={storyRef}
        avatarSize={55}
        avatarListContainerStyle={styles.avatarListContainerStyle}
        mediaContainerStyle={styles.mediaContainerStyle}
        progressColor="grey"
        closeIconColor="white"
        containerStyle={styles.containerStyle2}
        imageProps={{resizeMode: 'contain'}}
        onStoryEnd={(_userId?: string, _storyId?: string) => {
          dispatch(
            viewStory({
              is_viewed: true,
              story_id: Number(_storyId),
              story_image: '',
            }),
          );
        }}
        onHide={() => {
          //dispatch(fetchStories());
        }}
        storyAvatarSize={40}
        textStyle={styles.textStyle}
        nameTextStyle={styles.nameTextStyle}
        avatarBorderColors={['white']}
        stories={data}
        // ...
      />
    </View>
  );
};

export default StoryWidget;
