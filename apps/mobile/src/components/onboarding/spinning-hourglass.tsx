import { Ionicons } from '@expo/vector-icons';
import { useEffect, useRef } from 'react';
import { Animated, Easing, View } from 'react-native';

type SpinningHourglassProps = {
  size?: number;
  color?: string;
  circleClassName?: string;
};

function SpinningHourglass({
  size = 44,
  color = '#0C3D2E',
  circleClassName = 'bg-habitto-mist',
}: SpinningHourglassProps) {
  const spin = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    const loop = Animated.loop(
      Animated.timing(spin, {
        toValue: 1,
        duration: 1600,
        easing: Easing.inOut(Easing.ease),
        useNativeDriver: true,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [spin]);

  const rotate = spin.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  return (
    <View className={`h-28 w-28 items-center justify-center rounded-full ${circleClassName}`}>
      <Animated.View style={{ transform: [{ rotate }] }}>
        <Ionicons name="hourglass-outline" size={size} color={color} />
      </Animated.View>
    </View>
  );
}

export { SpinningHourglass };
