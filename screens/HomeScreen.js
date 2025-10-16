import React, { useState } from 'react';
import {
  View,
  FlatList,
  StyleSheet,
  Text,
  RefreshControl,
  TouchableOpacity,
  Animated,
} from 'react-native';
import VideoCard from '../components/VideoCard';
import videosData from '../data/videos';

export default function HomeScreen({ navigation }) {
  const [videos, setVideos] = useState(videosData);
  const [refreshing, setRefreshing] = useState(false);

  // Create a new animated value for each render
  const scaleAnim = new Animated.Value(1);

  const onRefresh = () => {
    setRefreshing(true);
    setTimeout(() => {
      setVideos([...videosData].sort(() => 0.5 - Math.random()));
      setRefreshing(false);
    }, 1000);
  };

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      friction: 3,
      useNativeDriver: true,
    }).start();
  };

  const renderItem = ({ item }) => (
    <TouchableOpacity
      activeOpacity={0.8}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      onPress={() =>
        navigation.navigate('VideoScreen', { videos: item.videos })
      }
    >
      <Animated.View style={{ transform: [{ scale: scaleAnim }] }}>
        <VideoCard item={item} />
      </Animated.View>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.header}>🎬 Explore Shorts</Text>

      <FlatList
        data={videos}
        numColumns={2}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="#fff"
            colors={['#fff']}
          />
        }
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    paddingTop: 50,
    paddingHorizontal: 8,
  },
  header: {
    color: '#fff',
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 10,
    marginLeft: 6,
  },
});
