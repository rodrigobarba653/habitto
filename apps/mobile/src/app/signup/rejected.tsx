import { Ionicons } from '@expo/vector-icons';
import { Text } from '@habitto/ui';
import { router } from 'expo-router';
import { View } from 'react-native';

import { OutcomeScreen } from '../../components/registration/outcome-screen';
import { signupCopy } from '../../features/onboarding/copy';

export default function SignupRejectedScreen() {
  return (
    <OutcomeScreen
      icon={<Ionicons name="close" size={52} color="#FFFFFF" />}
      circleClassName="bg-red-500"
      title={signupCopy.rejected.title}
      body={signupCopy.rejected.body}
      extra={
        <View className="mt-6 w-full gap-2 rounded-2xl bg-white px-4 py-4">
          {signupCopy.rejected.reasons.map((reason) => (
            <Text key={reason} className="text-sm text-neutral-600">
              • {reason}
            </Text>
          ))}
        </View>
      }
      actionLabel="Intentar de nuevo"
      actionTone="brand"
      support
      onAction={() => router.push('/signup/document')}
    />
  );
}
