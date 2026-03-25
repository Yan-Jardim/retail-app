import { useMemo } from 'react';
import { Text, type TextProps } from 'react-native';

import { useThemeColor } from '@/hooks/use-theme-color';

import { getColorStyle, styles } from './styles';

export type ThemedTextProps = TextProps & {
  lightColor?: string;
  darkColor?: string;
  type?: 'default' | 'title' | 'defaultSemiBold' | 'subtitle' | 'link';
};

export function ThemedText({
  style,
  lightColor,
  darkColor,
  type = 'default',
  ...rest
}: ThemedTextProps) {
  const themeColorProps = useMemo(
    () => ({ light: lightColor, dark: darkColor }),
    [darkColor, lightColor],
  );
  const color = useThemeColor(themeColorProps, 'text');
  const colorStyle = useMemo(() => getColorStyle(color), [color]);

  return (
    <Text
      style={[
        colorStyle,
        type === 'default' ? styles.default : undefined,
        type === 'title' ? styles.title : undefined,
        type === 'defaultSemiBold' ? styles.defaultSemiBold : undefined,
        type === 'subtitle' ? styles.subtitle : undefined,
        type === 'link' ? styles.link : undefined,
        style,
      ]}
      {...rest}
    />
  );
}
