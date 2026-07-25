import { Linking, TouchableOpacity } from 'react-native';

export function ExternalLink({ href, style, children, ...rest }) {
  return (
    <TouchableOpacity
      onPress={() => Linking.openURL(href)}
      style={style}
      {...rest}
    >
      {children}
    </TouchableOpacity>
  );
}
