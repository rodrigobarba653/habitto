import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';

import { OutcomeScreen } from '../../components/registration/outcome-screen';

export default function ContractRejectedScreen() {
  return (
    <OutcomeScreen
      icon={<Ionicons name="close" size={52} color="#FFFFFF" />}
      circleClassName="bg-red-500"
      title="Firma negada"
      body="No se completó la firma del contrato. Puedes intentarlo de nuevo cuando estés listo."
      actionLabel="Volver a firmar"
      actionTone="brand"
      support
      onAction={() => router.push('/domicilio/contract')}
    />
  );
}
