import { Ionicons } from '@expo/vector-icons';
import { router, usePathname } from 'expo-router';
import { Pressable, View } from 'react-native';

/** Temporary control — hide later when outcomes are wired to real KYC. */
function PreviewFab() {
  const pathname = usePathname();
  if (pathname?.startsWith('/dev')) {
    return null;
  }

  return (
    <View pointerEvents="box-none" className="absolute bottom-24 right-4 z-50">
      <Pressable
        accessibilityRole="button"
        accessibilityLabel="Abrir preview de pantallas"
        onPress={() => router.push('/dev/preview')}
        className="h-12 w-12 items-center justify-center rounded-full bg-habitto-brand shadow-lg"
      >
        <Ionicons name="grid-outline" size={22} color="#D4FB3A" />
      </Pressable>
    </View>
  );
}

export { PreviewFab };
