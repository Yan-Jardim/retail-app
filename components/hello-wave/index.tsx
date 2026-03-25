import Animated from 'react-native-reanimated';

import { styles } from './styles';

export function HelloWave() {
  return <Animated.Text style={styles.wave}>{'\u{1F44B}'}</Animated.Text>;
}
