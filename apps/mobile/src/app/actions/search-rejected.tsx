import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { OutcomeScreen } from '../../components/registration/outcome-screen';

export default function SearchRejectedScreen() {
  return (
    <OutcomeScreen
      icon={<Ionicons name="close" size={52} color="#FFFFFF" />}
      circleClassName="bg-red-500"
      title="Solicitud negada"
      body="El administrador del domicilio rechazó tu request. Puedes buscar otro o esperar una invitación."
      actionLabel="Volver a acciones"
      actionTone="brand"
      support
      onAction={() => router.push('/actions')}
    />
  );
}
