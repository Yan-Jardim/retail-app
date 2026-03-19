import { Ionicons } from '@expo/vector-icons';
import { Box, Input, InputField, Pressable } from '@gluestack-ui/themed';

type SearchInputProps = {
  placeholder: string;
  value: string;
  onChangeText: (value: string) => void;
};

export function SearchInput({ onChangeText, placeholder, value }: SearchInputProps) {
  return (
    <Input
      size="lg"
      style={{
        backgroundColor: '#FFFFFF',
        borderColor: '#C9D8CF',
        borderRadius: 18,
        borderWidth: 1.2,
        minHeight: 58,
        paddingHorizontal: 10,
      }}>
      <Box style={{ justifyContent: 'center', paddingLeft: 8 }}>
        <Ionicons name="search-outline" size={18} color="#557465" />
      </Box>
      <InputField
        placeholder={placeholder}
        placeholderTextColor="#70857A"
        value={value}
        onChangeText={onChangeText}
      />
      {value ? (
        <Pressable
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            paddingHorizontal: 8,
          }}
          onPress={() => onChangeText('')}>
          <Ionicons name="close-circle" size={18} color="#6C8075" />
        </Pressable>
      ) : null}
    </Input>
  );
}
