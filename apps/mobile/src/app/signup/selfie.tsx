import { Ionicons } from '@expo/vector-icons';
import { Text } from '@habitto/ui';
import { router } from 'expo-router';
import { View } from 'react-native';

import { BrandButton } from '../../components/registration/brand-button';
import { FlowScreen } from '../../components/registration/flow-screen';
import { useOnboardingDraft } from '../../features/onboarding/draft';

export default function SignupSelfieScreen() {
  const { draft, update } = useOnboardingDraft();

  return (
    <FlowScreen
      step={3}
      footer={
        <BrandButton
          label={draft.selfieCaptured ? 'Enviar a revisión' : 'Simular selfie'}
          onPress={() => {
            if (!draft.selfieCaptured) {
              update({ selfieCaptured: true });
              return;
            }
            router.push('/signup/reviewing');
          }}
        />
      }
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Selfie</Text>
      <Text className="mt-2 text-base text-neutral-500">
        Necesitamos una foto de tu rostro para verificar tu identidad con Sumsub.
      </Text>
      <View className="mt-12 items-center">
        <View className="h-44 w-44 items-center justify-center rounded-full border-4 border-dashed border-habitto-brand/30 bg-white">
          <Ionicons
            name={draft.selfieCaptured ? 'checkmark-circle' : 'camera-outline'}
            size={48}
            color="#0C3D2E"
          />
        </View>
        <Text className="mt-4 text-sm text-neutral-500">
          {draft.selfieCaptured ? 'Selfie lista (demo).' : 'Aún sin selfie.'}
        </Text>
      </View>
    </FlowScreen>
  );
}
