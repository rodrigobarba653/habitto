import { Text } from '@habitto/ui';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { SpinningHourglass } from '../../components/onboarding/spinning-hourglass';
import { BrandButton } from '../../components/registration/brand-button';
import { FlowScreen } from '../../components/registration/flow-screen';
import { signupCopy } from '../../features/onboarding/copy';

export default function SignupReviewingScreen() {
  return (
    <FlowScreen
      showProgress={false}
      showBack={false}
      footer={
        <View className="gap-3">
          <Text className="text-center text-xs text-neutral-400">
            Demo: elige un resultado para previsualizar pantallas
          </Text>
          <BrandButton label="Ver aprobado" tone="lime" onPress={() => router.push('/signup/approved')} />
          <BrandButton
            label="Ver info adicional"
            tone="outline"
            onPress={() => router.push('/signup/additional')}
          />
          <BrandButton label="Ver negado" tone="outline" onPress={() => router.push('/signup/rejected')} />
        </View>
      }
    >
      <View className="flex-1 items-center justify-center">
        <SpinningHourglass />
        <Text className="mt-8 text-center text-3xl font-bold leading-10 tracking-tight text-habitto-ink">
          {signupCopy.reviewing.title}
        </Text>
        <Text className="mt-3 text-center text-base leading-6 text-neutral-500">
          {signupCopy.reviewing.body}
        </Text>
        <Pressable className="mt-8" onPress={() => router.push('/dev/preview')}>
          <Text className="text-sm font-medium text-habitto-brand">Abrir control de pantallas</Text>
        </Pressable>
      </View>
    </FlowScreen>
  );
}
