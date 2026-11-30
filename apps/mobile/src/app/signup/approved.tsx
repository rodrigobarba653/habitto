import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { OutcomeScreen } from '../../components/registration/outcome-screen';
import { signupCopy } from '../../features/onboarding/copy';

export default function SignupApprovedScreen() {
  return (
    <OutcomeScreen
      icon={<Ionicons name="checkmark" size={52} color="#0C3D2E" />}
      circleClassName="bg-habitto-lime"
      title={signupCopy.approved.title}
      body={signupCopy.approved.body}
      actionLabel="Ir a acciones iniciales"
      onAction={() => router.push('/actions')}
    />
  );
}
