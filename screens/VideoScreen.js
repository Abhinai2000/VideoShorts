import React, { useRef, useState } from 'react';
import {
  View,
  Dimensions,
  FlatList,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  Text,
} from 'react-native';
import { Video } from 'expo-av';
import { Ionicons } from '@expo/vector-icons';
import videoData from '../data/videos';

const { height } = Dimensions.get('window');

export default function VideoScreen({ route, navigation }) {
  const { videos } = route.params;
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRefs = useRef([]);

  const onViewableItemsChanged = useRef(({ viewableItems }) => {
    if (viewableItems.length > 0) {
      const index = viewableItems[0].index;
      setCurrentIndex(index);

      videoRefs.current.forEach((player, i) => {
        if (player) {
          if (i === index) player.playAsync();
          else player.pauseAsync();
        }
      });
    }
  }).current;

  const viewConfig = useRef({ viewAreaCoveragePercentThreshold: 80 }).current;

  const handlePlayPause = async (index) => {
    const player = videoRefs.current[index];
    if (player) {
      if (isPlaying) {
        await player.pauseAsync();
        setIsPlaying(false);
      } else {
        await player.playAsync();
        setIsPlaying(true);
      }
    }
  };

  return (
    <FlatList
      data={videos}
      keyExtractor={(item) => item.id}
      pagingEnabled
      showsVerticalScrollIndicator={false}
      decelerationRate="fast"
      snapToInterval={height}
      snapToAlignment="start"
      onViewableItemsChanged={onViewableItemsChanged}
      viewabilityConfig={viewConfig}
      renderItem={({ item, index }) => (
        <View style={{ height, backgroundColor: 'black' }}>
          <TouchableWithoutFeedback onPress={() => handlePlayPause(index)}>
            <Video
              ref={(ref) => (videoRefs.current[index] = ref)}
              source={{ uri: item.url }}
              style={styles.video}
              resizeMode="cover"
              shouldPlay={index === currentIndex}
              isLooping
              useNativeControls={false}
            />
          </TouchableWithoutFeedback>

          {/* Back Button */}
          <TouchableOpacity
            style={styles.backButton}
            onPress={() => navigation.goBack()}
          >
            <Ionicons name="arrow-back" size={28} color="white" />
          </TouchableOpacity>

          {/* Overlay Buttons */}
          <View style={styles.overlay}>
            <TouchableOpacity onPress={() => handlePlayPause(index)}>
              <Ionicons
                name={isPlaying ? 'pause-circle' : 'play-circle'}
                size={50}
                color="white"
                style={styles.playButton}
              />
            </TouchableOpacity>

            <View style={styles.sideButtons}>
              <TouchableOpacity style={styles.iconButton}>
                <Ionicons name="heart-outline" size={30} color="white" />
                <Text style={styles.iconText}>123</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconButton}>
                <Ionicons name="chatbubble-outline" size={30} color="white" />
                <Text style={styles.iconText}>45</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.iconButton}>
                <Ionicons name="information-circle-outline" size={30} color="white" />
              </TouchableOpacity>
            </View>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  video: {
    width: '100%',
    height: '100%',
  },
  overlay: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    justifyContent: 'center',
  },
  backButton: {
    position: 'absolute',
    top: 50,
    left: 20,
    zIndex: 10,
    backgroundColor: 'rgba(0,0,0,0.4)',
    borderRadius: 20,
    padding: 6,
  },
  playButton: {
    alignSelf: 'center',
    opacity: 0.8,
  },
  sideButtons: {
    position: 'absolute',
    right: 15,
    bottom: 120,
    alignItems: 'center',
  },
  iconButton: {
    alignItems: 'center',
    marginVertical: 15,
  },
  iconText: {
    color: 'white',
    fontSize: 12,
    marginTop: 3,
  },
});
