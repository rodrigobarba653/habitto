import { Input, Text } from '@habitto/ui';
import { useState } from 'react';
import { View } from 'react-native';

import { BrandButton } from '../components/registration/brand-button';
import { FlowScreen } from '../components/registration/flow-screen';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [notice, setNotice] = useState('');

  return (
    <FlowScreen showProgress={false} footer={<BrandButton label="Iniciar sesión" onPress={() => setNotice('El acceso se conectará más adelante.')} />}>
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Inicia sesión</Text>
      <Text className="mt-2 text-base text-neutral-500">Entra con el correo de tu cuenta.</Text>
      <View className="mt-8 gap-5">
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Correo electrónico</Text>
          <Input
            value={email}
            onChangeText={setEmail}
            autoCapitalize="none"
            autoComplete="email"
            keyboardType="email-address"
            placeholder="juan@ejemplo.com"
            className="h-14 rounded-2xl bg-white text-base"
          />
        </View>
        <View className="gap-2">
          <Text className="text-sm text-neutral-700">Contraseña</Text>
          <Input
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Contraseña"
            className="h-14 rounded-2xl bg-white text-base"
          />
        </View>
        {notice ? <Text className="text-sm text-neutral-500">{notice}</Text> : null}
      </View>
    </FlowScreen>
  );
}
