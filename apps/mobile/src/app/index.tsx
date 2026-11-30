import { Logo } from '@habitto/ui';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { useCallback, useEffect, useRef } from 'react';
import { Pressable, View } from 'react-native';
import Svg, { Path } from 'react-native-svg';

export default function SplashScreen() {
  const left = useRef(false);

  const continueToWelcome = useCallback(() => {
    if (left.current) {
      return;
    }
    left.current = true;
    router.replace('/welcome');
  }, []);

  useEffect(() => {
    const timeout = setTimeout(continueToWelcome, 1800);
    return () => clearTimeout(timeout);
  }, [continueToWelcome]);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel="Continuar"
      className="flex-1 bg-habitto-forest"
      onPress={continueToWelcome}
    >
      <StatusBar style="light" />
      <Svg
        width={210}
        height={170}
        viewBox="0 0 210 170"
        style={{ position: 'absolute', top: 0, right: 0 }}
      >
        <Path d="M210 0H92C92 28 128 46 154 78C176 106 210 128 210 128V0Z" fill="#D4FB3A" />
      </Svg>
      <View className="flex-1 items-center justify-center">
        <Logo width={250} color="#FFFFFF" />
      </View>
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: -20,
          bottom: -30,
          width: 150,
          height: 280,
          borderTopLeftRadius: 90,
          borderTopRightRadius: 90,
          backgroundColor: '#345044',
        }}
      />
      <View
        pointerEvents="none"
        style={{
          position: 'absolute',
          left: 70,
          bottom: -40,
          width: 130,
          height: 230,
          borderTopLeftRadius: 80,
          borderTopRightRadius: 80,
          backgroundColor: '#0C3D2E',
        }}
      />
    </Pressable>
  );
}
