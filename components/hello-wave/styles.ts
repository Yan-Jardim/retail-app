import { StyleSheet } from 'react-native';

export const styles = StyleSheet.create({
  wave: {
    animationDuration: '300ms',
    animationIterationCount: 4,
    animationName: {
      '50%': { transform: [{ rotate: '25deg' }] },
    },
    fontSize: 28,
    lineHeight: 32,
    marginTop: -6,
  },
});
