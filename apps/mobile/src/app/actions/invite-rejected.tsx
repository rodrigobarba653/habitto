import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { OutcomeScreen } from '../../components/registration/outcome-screen';

export default function InviteRejectedScreen() {
  return (
    <OutcomeScreen
      icon={<Ionicons name="close" size={52} color="#FFFFFF" />}
      circleClassName="bg-red-500"
      title="Invitación rechazada"
      body="No te uniste a ese domicilio. Puedes revisar otras invitaciones o buscar uno."
      actionLabel="Volver a acciones"
      actionTone="brand"
      onAction={() => router.push('/actions')}
    />
  );
}
