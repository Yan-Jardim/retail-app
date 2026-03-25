import { Ionicons } from '@expo/vector-icons';
import { Box, Input, InputField, Pressable } from '@gluestack-ui/themed';

import { styles } from './styles';

type SearchInputProps = {
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
};

export function SearchInput({ onChangeText, placeholder, value }: SearchInputProps) {
  return (
    <Input size="lg" style={styles.input}>
      <Box style={styles.iconContainer}>
        <Ionicons name="search-outline" size={18} color="#557465" />
      </Box>
      <InputField
        placeholder={placeholder}
        placeholderTextColor="#70857A"
        value={value}
        onChangeText={onChangeText}
      />
      {value ? (
        <Pressable style={styles.clearButton} onPress={() => onChangeText('')}>
          <Ionicons name="close-circle" size={18} color="#6C8075" />
        </Pressable>
      ) : null}
    </Input>
  );
}
