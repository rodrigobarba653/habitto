import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { OutcomeScreen } from '../../components/registration/outcome-screen';
import { useOnboardingDraft } from '../../features/onboarding/draft';

export default function InviteApprovedScreen() {
  const { draft } = useOnboardingDraft();
  const roleLabel = draft.role === 'administrator' ? 'administrador' : 'comité';

  return (
    <OutcomeScreen
      icon={<Ionicons name="checkmark" size={52} color="#0C3D2E" />}
      circleClassName="bg-habitto-lime"
      title="Invitación aceptada"
      body={`Entraste al domicilio como ${roleLabel}. Tu dashboard depende de ese rol.`}
      actionLabel="Ir al dashboard"
      onAction={() => router.push('/dashboard')}
    />
  );
}
