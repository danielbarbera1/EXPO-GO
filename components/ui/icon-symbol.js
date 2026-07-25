import { Platform } from 'react-native';
import { SymbolView } from 'expo-symbols';
import { MaterialIcons } from '@expo/vector-icons';

// Mapa de SF Symbols (iOS) a MaterialIcons (Android/Web)
const ICON_MAP = {
  'house.fill': 'home',
  'paperplane.fill': 'send',
  'chevron.left.forwardslash.chevron.right': 'code',
  'chevron.right': 'chevron-right',
};

export function IconSymbol({ name, size = 24, color, style }) {
  if (Platform.OS === 'ios') {
    return (
      <SymbolView
        name={name}
        size={size}
        tintColor={color}
        style={style}
      />
    );
  }

  const materialName = ICON_MAP[name] ?? 'circle';
  return (
    <MaterialIcons name={materialName} size={size} color={color} style={style} />
  );
}
