import { Text } from '@habitto/ui';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { FlowScreen } from '../../components/registration/flow-screen';
import { previewRoutes } from '../../features/onboarding/preview-routes';

export default function DevPreviewScreen() {
  const groups = [...new Set(previewRoutes.map((r) => r.group))];

  return (
    <FlowScreen showProgress={false}>
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Preview de pantallas</Text>
      <Text className="mt-2 text-base text-neutral-500">
        Control temporal para ver aprobado, negado, info adicional y el resto del journey. Luego lo
        ocultamos.
      </Text>
      {groups.map((group) => (
        <View key={group} className="mt-6">
          <Text className="mb-2 text-xs font-semibold uppercase tracking-wide text-neutral-400">
            {group}
          </Text>
          <View className="gap-2">
            {previewRoutes
              .filter((r) => r.group === group)
              .map((route) => (
                <Pressable
                  key={route.href}
                  onPress={() => router.push(route.href as never)}
                  className="rounded-2xl border border-neutral-200 bg-white px-4 py-3"
                >
                  <Text className="text-base font-medium text-habitto-ink">{route.label}</Text>
                  <Text className="mt-0.5 text-xs text-neutral-400">{route.href}</Text>
                </Pressable>
              ))}
          </View>
        </View>
      ))}
    </FlowScreen>
  );
}
