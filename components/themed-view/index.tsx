import { useMemo } from 'react';
import { View, type ViewProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';

import { getBackgroundStyle } from './styles';

export type ThemedViewProps = ViewProps & {
  lightColor?: string;
  darkColor?: string;
};

export function ThemedView({ style, lightColor, darkColor, ...otherProps }: ThemedViewProps) {
  const themeColorProps = useMemo(
    () => ({ light: lightColor, dark: darkColor }),
    [darkColor, lightColor],
  );
  const backgroundColor = useThemeColor(themeColorProps, 'background');
  const backgroundStyle = useMemo(() => getBackgroundStyle(backgroundColor), [backgroundColor]);

  return <View style={[backgroundStyle, style]} {...otherProps} />;
}
