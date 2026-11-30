import { Ionicons } from '@expo/vector-icons';
import { Text } from '@habitto/ui';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { FlowScreen } from '../../components/registration/flow-screen';
import { mockInvites } from '../../features/onboarding/copy';
import { useOnboardingDraft } from '../../features/onboarding/draft';

export default function InviteListScreen() {
  const { update } = useOnboardingDraft();

  return (
    <FlowScreen showProgress={false}>
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Invitaciones</Text>
      <Text className="mt-2 text-base text-neutral-500">
        Invitaciones a domicilio pendientes. El rol viene en la invitación.
      </Text>
      <View className="mt-8 gap-3">
        {mockInvites.map((invite) => (
          <View key={invite.id} className="rounded-2xl border border-neutral-200 bg-white px-4 py-4">
            <Text className="text-base font-semibold text-habitto-ink">{invite.domicilio}</Text>
            <Text className="mt-1 text-sm text-neutral-500">
              De {invite.from} · Rol: {invite.roleLabel}
            </Text>
            <View className="mt-4 flex-row gap-2">
              <Pressable
                onPress={() => {
                  update({ role: invite.role });
                  router.push('/actions/invite-approved');
                }}
                className="flex-1 items-center rounded-full bg-habitto-brand py-3"
              >
                <Text className="text-sm font-semibold text-white">Aceptar</Text>
              </Pressable>
              <Pressable
                onPress={() => router.push('/actions/invite-rejected')}
                className="flex-1 items-center rounded-full border border-neutral-300 bg-white py-3"
              >
                <Text className="text-sm font-semibold text-habitto-ink">Rechazar</Text>
              </Pressable>
            </View>
          </View>
        ))}
      </View>
      <View className="mt-6 flex-row items-center gap-2">
        <Ionicons name="mail-outline" size={16} color="#9CA3AF" />
        <Text className="text-xs text-neutral-400">Demo: invitaciones mock locales.</Text>
      </View>
    </FlowScreen>
  );
}
