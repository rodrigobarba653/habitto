import { QueryProvider } from '@habitto/api/query';
import { PortalHost } from '@habitto/ui';
import { Stack } from 'expo-router';
import { LogBox, View } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import '../../../../packages/ui/src/global.css';

import { PreviewFab } from '../components/onboarding/preview-fab';
import { OnboardingProvider } from '../features/onboarding/draft';

LogBox.ignoreLogs([/ImageBackground is deprecated/]);

export default function RootLayout() {
  return (
    <QueryProvider>
      <SafeAreaProvider>
        <OnboardingProvider>
          <View style={{ flex: 1, alignItems: 'center', backgroundColor: '#E6E4DF' }}>
            <View style={{ flex: 1, width: '100%', maxWidth: 430 }}>
              <Stack
                screenOptions={{
                  headerShown: false,
                  animation: 'slide_from_right',
                  contentStyle: { backgroundColor: '#F7F6F3' },
                }}
              />
              <PreviewFab />
            </View>
          </View>
        </OnboardingProvider>
        <PortalHost />
      </SafeAreaProvider>
    </QueryProvider>
  );
}
