import { StyleSheet, type StyleProp, type ViewStyle } from 'react-native';

export const HEADER_HEIGHT = 250;

export const styles = StyleSheet.create({
  content: {
    flex: 1,
    gap: 16,
    overflow: 'hidden',
    padding: 32,
  },
  header: {
    height: HEADER_HEIGHT,
    overflow: 'hidden',
  },
  scrollView: {
    flex: 1,
  },
});

export function getScrollViewStyle(backgroundColor: string): StyleProp<ViewStyle> {
  return [styles.scrollView, { backgroundColor }];
}

export function getHeaderStyle(backgroundColor: string): StyleProp<ViewStyle> {
  return [styles.header, { backgroundColor }];
}
