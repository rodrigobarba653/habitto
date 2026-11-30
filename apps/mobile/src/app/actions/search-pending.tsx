import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { View } from 'react-native';

import { OutcomeScreen } from '../../components/registration/outcome-screen';
import { BrandButton } from '../../components/registration/brand-button';

export default function SearchPendingScreen() {
  return (
    <OutcomeScreen
      icon={<Ionicons name="time-outline" size={48} color="#0C3D2E" />}
      circleClassName="bg-amber-100"
      title="Solicitud enviada"
      body="El administrador del domicilio revisará tu request. Mientras tanto estás en espera."
      actionLabel="Simular aprobación"
      onAction={() => router.push('/actions/search-approved')}
      extra={
        <View className="mt-6 w-full">
          <BrandButton
            label="Simular rechazo"
            tone="outline"
            onPress={() => router.push('/actions/search-rejected')}
          />
        </View>
      }
    />
  );
}
