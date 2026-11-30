import { Ionicons } from '@expo/vector-icons';
import { Text } from '@habitto/ui';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { FlowScreen } from '../../components/registration/flow-screen';
import { useOnboardingDraft } from '../../features/onboarding/draft';

const actions = [
  {
    href: '/domicilio/invite-committee',
    title: 'Dar de alta un domicilio',
    detail: 'Primero invitas al comité. Luego llenas el domicilio mientras esperas su aceptación.',
    icon: 'home-outline' as const,
    role: 'administrator' as const,
  },
  {
    href: '/actions/invite',
    title: 'Invitación a domicilio',
    detail: 'Revisa invitaciones pendientes. Tu rol depende del tipo de invitación.',
    icon: 'mail-outline' as const,
    role: null,
  },
  {
    href: '/actions/search',
    title: 'Buscar domicilio',
    detail: 'Busca un domicilio registrado y solicita unirte como admin o comité.',
    icon: 'search-outline' as const,
    role: null,
  },
];

export default function ActionsHubScreen() {
  const { update } = useOnboardingDraft();

  return (
    <FlowScreen showProgress={false} showBack={false}>
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Acciones iniciales</Text>
      <Text className="mt-2 text-base text-neutral-500">
        Aquí se define tu rol. Todavía no eres admin ni comité hasta que elijas un camino.
      </Text>
      <View className="mt-8 gap-3">
        {actions.map((action) => (
          <Pressable
            key={action.href}
            accessibilityRole="button"
            onPress={() => {
              if (action.role) {
                update({ role: action.role });
              }
              router.push(action.href as never);
            }}
            className="flex-row items-start gap-4 rounded-2xl border border-neutral-200 bg-white px-4 py-4"
          >
            <View className="h-12 w-12 items-center justify-center rounded-full bg-habitto-mist">
              <Ionicons name={action.icon} size={22} color="#0C3D2E" />
            </View>
            <View className="flex-1">
              <Text className="text-base font-semibold text-habitto-ink">{action.title}</Text>
              <Text className="mt-1 text-sm leading-5 text-neutral-500">{action.detail}</Text>
            </View>
            <Ionicons name="chevron-forward" size={18} color="#9CA3AF" />
          </Pressable>
        ))}
      </View>
    </FlowScreen>
  );
}
