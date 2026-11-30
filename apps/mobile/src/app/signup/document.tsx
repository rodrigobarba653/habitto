import { Ionicons } from '@expo/vector-icons';
import { Text } from '@habitto/ui';
import { router } from 'expo-router';
import { Pressable, View } from 'react-native';

import { BrandButton } from '../../components/registration/brand-button';
import { FlowScreen } from '../../components/registration/flow-screen';
import { useOnboardingDraft, type IdentityDocumentId } from '../../features/onboarding/draft';

const documents: { id: IdentityDocumentId; label: string; icon: keyof typeof Ionicons.glyphMap }[] = [
  { id: 'ine', label: 'INE (Credencial de elector)', icon: 'card-outline' },
  { id: 'passport', label: 'Pasaporte', icon: 'book-outline' },
  { id: 'license', label: 'Licencia de conducir', icon: 'car-outline' },
];

export default function SignupDocumentScreen() {
  const { draft, update } = useOnboardingDraft();

  return (
    <FlowScreen
      step={2}
      footer={
        <BrandButton
          label={draft.documentCaptured ? 'Continuar' : 'Simular captura de ID'}
          onPress={() => {
            if (!draft.documentCaptured) {
              update({ documentCaptured: true });
              return;
            }
            router.push('/signup/selfie');
          }}
        />
      }
    >
      <Text className="text-3xl font-bold tracking-tight text-habitto-ink">Identificación</Text>
      <Text className="mt-2 text-base text-neutral-500">Elige tu documento oficial y captúralo.</Text>
      <View className="mt-8 gap-3">
        {documents.map((doc) => {
          const selected = draft.document === doc.id;
          return (
            <Pressable
              key={doc.id}
              accessibilityRole="button"
              onPress={() => update({ document: doc.id, documentCaptured: false })}
              className={`flex-row items-center gap-4 rounded-2xl border px-4 py-4 ${
                selected ? 'border-habitto-brand bg-habitto-mist' : 'border-neutral-200 bg-white'
              }`}
            >
              <View className="h-11 w-11 items-center justify-center rounded-full bg-white">
                <Ionicons name={doc.icon} size={22} color="#0C3D2E" />
              </View>
              <Text className="flex-1 text-base font-medium text-habitto-ink">{doc.label}</Text>
              {selected ? <Ionicons name="checkmark-circle" size={22} color="#0C3D2E" /> : null}
            </Pressable>
          );
        })}
      </View>
      {draft.documentCaptured ? (
        <View className="mt-6 rounded-2xl bg-habitto-mist px-4 py-3">
          <Text className="text-sm text-habitto-brand">Documento capturado (demo).</Text>
        </View>
      ) : null}
    </FlowScreen>
  );
}
