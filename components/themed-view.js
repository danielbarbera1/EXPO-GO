import { View } from 'react-native';
import { useColorScheme } from '@/hooks/use-color-scheme';
import { Colors } from '@/constants/theme';

export function ThemedView({ style, ...rest }) {
  const colorScheme = useColorScheme();
  const backgroundColor = Colors[colorScheme].background;

  return <View style={[{ backgroundColor }, style]} {...rest} />;
}
