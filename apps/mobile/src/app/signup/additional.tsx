import { Input, Text } from '@habitto/ui';
import { router } from 'expo-router';
import { useState } from 'react';
import { View } from 'react-native';

import { BrandButton } from '../../components/registration/brand-button';
import { FlowScreen } from '../../components/registration/flow-screen';
import { signupCopy } from '../../features/onboarding/copy';

export default function SignupAdditionalScreen() {
  const [notes, setNotes] = useState('');

  return (
    <FlowScreen
      showProgress={false}
      showBack={false}
      footer={
        <BrandButton
          label="Enviar y volver a revisión"
          onPress={() => router.push('/signup/reviewing')}
        />
      }
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">
        {signupCopy.additional.title}
      </Text>
      <Text className="mt-2 text-base text-neutral-500">{signupCopy.additional.body}</Text>
      <View className="mt-8 gap-2">
        <Text className="text-sm text-neutral-700">Detalle o comentario</Text>
        <Input
          value={notes}
          onChangeText={setNotes}
          placeholder="Ej. vuelvo a subir INE con mejor luz"
          className="min-h-28 rounded-2xl bg-white text-base"
          multiline
        />
      </View>
      <View className="mt-4 rounded-2xl bg-amber-50 px-4 py-3">
        <Text className="text-sm text-amber-900">
          Al enviar, pasarás a standby mientras Sumsub vuelve a revisar.
        </Text>
      </View>
    </FlowScreen>
  );
}
