import { Ionicons } from '@expo/vector-icons';
import { Logo, Text } from '@habitto/ui';
import { router } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandButton } from '../components/registration/brand-button';

const features = [
  { icon: 'calendar-outline' as const, label: 'Cobros y pagos' },
  { icon: 'stats-chart-outline' as const, label: 'Finanzas claras' },
  { icon: 'chatbubble-ellipses-outline' as const, label: 'Comunicación directa' },
];

export default function WelcomeScreen() {
  const insets = useSafeAreaInsets();

  return (
    <View
      className="flex-1 bg-habitto-canvas"
      style={{ paddingTop: Math.max(insets.top, 20), paddingBottom: Math.max(insets.bottom, 16) }}
    >
      <StatusBar style="dark" />
      <View className="flex-1 px-6">
        <Logo width={176} />
        <View className="mt-12 gap-8">
          <Text className="text-4xl font-bold leading-10 tracking-tight text-habitto-ink">
            Administra tu edificio en un solo lugar.
          </Text>
          <View className="gap-5">
            {features.map((feature) => (
              <View key={feature.label} className="flex-row items-center gap-4">
                <View className="h-12 w-12 items-center justify-center rounded-full bg-habitto-mist">
                  <Ionicons name={feature.icon} size={22} color="#0C3D2E" />
                </View>
                <Text className="text-base text-neutral-800">{feature.label}</Text>
              </View>
            ))}
          </View>
        </View>
        <View className="mt-auto gap-3">
          <BrandButton label="Crear cuenta" onPress={() => router.push('/signup/account')} />
          <BrandButton
            label="Iniciar sesión"
            tone="outline"
            onPress={() => router.push('/login')}
          />
        </View>
      </View>
    </View>
  );
}
