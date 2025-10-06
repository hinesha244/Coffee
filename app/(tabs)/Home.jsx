import coffee from '@/assets/images/coffee01.jpeg';
import { useRouter } from 'expo-router';
import React, { useEffect, useRef, useState } from 'react';
import { Dimensions, Image, ImageBackground, ScrollView, StyleSheet, Text, View } from 'react-native';
import Navbar from './Navbar';

const Home = () => {
  const router = useRouter();
  const { width } = Dimensions.get('window');
  const sliderWidth = Math.round(width * 0.5);
  const sliderHeight = 260;
  const images = [
    require('@/assets/images/coffee01.jpeg'),
    require('@/assets/images/coffee02.jpeg'),
    require('@/assets/images/coffee03.jpeg'),
    require('@/assets/images/coffee04.jpeg'),
  ];
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollRef = useRef(null);

  useEffect(() => {
    const intervalId = setInterval(() => {
      const next = (currentIndex + 1) % images.length;
      setCurrentIndex(next);
      if (scrollRef.current) {
        // @ts-ignore - ref is valid at runtime
        scrollRef.current.scrollTo({ x: next * sliderWidth, animated: true });
      }
    }, 3000);
    return () => clearInterval(intervalId);
  }, [currentIndex, images.length, sliderWidth]);

  const onMomentumEnd = (e) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / sliderWidth);
    setCurrentIndex(index);
  };
  return (
    <View style={styles.container}>
      <Navbar />
      <ImageBackground source={coffee} resizeMode="cover" style={styles.image}>
        <View style={styles.heroCard}>
          <Text style={styles.title}>Welcome to Coffee Bliss</Text>
          <Text style={styles.subtitle}>Brewed fresh. Served warm. Loved always.</Text>
          <View style={[styles.sliderContainer, { width: sliderWidth, height: sliderHeight }] }>
          <ScrollView
            ref={scrollRef}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onMomentumScrollEnd={onMomentumEnd}
          >
            {images.map((img, idx) => (
              <Image key={idx} source={img} style={{ width: sliderWidth, height: sliderHeight }} resizeMode="cover" />
            ))}
          </ScrollView>
          <View style={styles.dotsRow}>
            {images.map((_, idx) => (
              <View key={idx} style={[styles.dot, currentIndex === idx ? styles.dotActive : null]} />
            ))}
          </View>
        </View>
        </View>
        
      </ImageBackground>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f6f3f0',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
  },
  text: {
    color: '#000000',
    fontSize: 30,
    fontStyle: 'italic',
    fontWeight: 'bold',
    backgroundColor: '#ffffffc0',
    padding: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    textAlign: 'center',
  },
  image: {
    flex: 1,
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },
  sliderContainer: {
    marginTop: 16,
    alignSelf: 'center',
    borderRadius: 12,
    overflow: 'hidden',
  },
  dotsRow: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: 8,
    gap: 6,
  },
  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#ffffff88',
    marginHorizontal: 4,
  },
  dotActive: {
    backgroundColor: '#6f4e37',
  },
  heroCard: {
    backgroundColor: '#ffffff',
    marginHorizontal: 24,
    padding: 24,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    borderRadius: 16,
    alignItems: 'center',
    alignSelf: 'center',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#2d2d2d',
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: '#333333',
    textAlign: 'center',
    marginBottom: 8,
  },
  ctaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 8,
  },
  primaryBtn: {
    backgroundColor: '#6f4e37',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    marginRight: 12,
  },
  primaryBtnText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16,
  },
  secondaryBtn: {
    backgroundColor: '#ffffff',
    paddingHorizontal: 16,
    paddingVertical: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#6f4e37',
  },
  secondaryBtnText: {
    color: '#6f4e37',
    fontWeight: 'bold',
    fontSize: 16,
  },
  sliderContainer:{
    width: '100%',
    height: 200,
  }
});

export default Home;