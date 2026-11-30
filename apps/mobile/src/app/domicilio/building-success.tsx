import { Ionicons } from '@expo/vector-icons';
import { Text } from '@habitto/ui';
import { router } from 'expo-router';
import { View } from 'react-native';

import { BrandButton } from '../../components/registration/brand-button';
import { FlowScreen } from '../../components/registration/flow-screen';
import { useOnboardingDraft } from '../../features/onboarding/draft';

export default function BuildingSuccessScreen() {
  const { draft, update, updateBuilding } = useOnboardingDraft();

  return (
    <FlowScreen
      showProgress={false}
      showBack={false}
      footer={
        <View className="gap-3">
          <BrandButton
            label="Crear otro edificio"
            tone="outline"
            onPress={() => {
              update({ buildingCountMode: 'multiple' });
              updateBuilding({
                name: '',
                letter: '',
                floors: '4',
                defaultUnitsPerFloor: '4',
                irregularFloors: {},
              });
              router.push('/domicilio/building-setup');
            }}
          />
          <BrandButton label="Continuar al dashboard" tone="lime" onPress={() => router.push('/dashboard')} />
        </View>
      }
    >
      <View className="flex-1 items-center justify-center">
        <View className="h-28 w-28 items-center justify-center rounded-full bg-habitto-lime">
          <Ionicons name="checkmark" size={52} color="#0C3D2E" />
        </View>
        <Text className="mt-8 text-center text-3xl font-bold leading-10 tracking-tight text-habitto-ink">
          ¡Edificio creado con éxito!
        </Text>
        <Text className="mt-3 text-center text-base leading-6 text-neutral-500">
          {draft.building.name || 'Tu edificio'} ya tiene departamentos configurados. Puedes agregar
          otro edificio al mismo domicilio o ir al dashboard.
        </Text>
      </View>
    </FlowScreen>
  );
}
