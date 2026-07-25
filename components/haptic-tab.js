import { Pressable, Platform } from 'react-native';
import * as Haptics from 'expo-haptics';

export function HapticTab({ onPress, ...rest }) {
  const handlePress = (e) => {
    if (Platform.OS !== 'web') {
      Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    }
    onPress?.(e);
  };

  return <Pressable onPress={handlePress} {...rest} />;
}
