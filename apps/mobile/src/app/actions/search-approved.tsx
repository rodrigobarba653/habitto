import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { OutcomeScreen } from '../../components/registration/outcome-screen';

export default function SearchApprovedScreen() {
  return (
    <OutcomeScreen
      icon={<Ionicons name="checkmark" size={52} color="#0C3D2E" />}
      circleClassName="bg-habitto-lime"
      title="Te aceptaron en el domicilio"
      body="Tu request fue aprobada. Entras al dashboard según el rol que pediste."
      actionLabel="Ir al dashboard"
      onAction={() => router.push('/dashboard')}
    />
  );
}
