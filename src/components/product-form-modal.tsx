import { useEffect, useState } from 'react';

import {
  Button,
  ButtonSpinner,
  ButtonText,
  Heading,
  Input,
  InputField,
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Text,
  VStack,
} from '@gluestack-ui/themed';

import type { ProductInput, ProductWithStore } from '@/src/types/entities';

type ProductFormModalProps = {
  isOpen: boolean;
  isSaving: boolean;
  storeId: string;
  product?: ProductWithStore | null;
  onClose: () => void;
  onSubmit: (input: ProductInput | Omit<ProductInput, 'storeId'>) => Promise<boolean>;
};

export function ProductFormModal({
  isOpen,
  isSaving,
  onClose,
  onSubmit,
  product,
  storeId,
}: ProductFormModalProps) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('');
  const [price, setPrice] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setName(product?.name ?? '');
    setCategory(product?.category ?? '');
    setPrice(product ? String(product.price) : '');
    setError('');
  }, [isOpen, product]);

  async function handleSubmit() {
    const numericPrice = Number(price.replace(',', '.'));

    if (!name.trim() || !category.trim() || !price.trim()) {
      setError('Nome, categoria e preco sao obrigatorios.');
      return;
    }

    if (Number.isNaN(numericPrice) || numericPrice <= 0) {
      setError('Informe um preco valido maior que zero.');
      return;
    }

    setError('');

    if (product) {
      const success = await onSubmit({
        name: name.trim(),
        category: category.trim(),
        price: numericPrice,
      });

      if (success) {
        onClose();
      }
      return;
    }

    const success = await onSubmit({
      storeId,
      name: name.trim(),
      category: category.trim(),
      price: numericPrice,
    });

    if (success) {
      onClose();
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose}>
      <ModalBackdrop />
      <ModalContent
        style={{
          backgroundColor: '#FCFDFC',
          borderColor: '#D6E2DA',
          borderRadius: 26,
          borderWidth: 1,
          paddingBottom: 12,
        }}>
        <ModalHeader>
          <Heading>{product ? 'Editar produto' : 'Novo produto'}</Heading>
        </ModalHeader>
        <ModalBody>
          <VStack space="lg">
            <Text style={{ color: '#4F665A', lineHeight: 21 }}>
              Informe nome, categoria e preco para manter o estoque atualizado.
            </Text>
            <Input
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: '#C9D8CF',
                borderRadius: 16,
                borderWidth: 1.2,
              }}>
              <InputField placeholder="Nome do produto" value={name} onChangeText={setName} />
            </Input>
            <Input
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: '#C9D8CF',
                borderRadius: 16,
                borderWidth: 1.2,
              }}>
              <InputField placeholder="Categoria" value={category} onChangeText={setCategory} />
            </Input>
            <Input
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: '#C9D8CF',
                borderRadius: 16,
                borderWidth: 1.2,
              }}>
              <InputField
                keyboardType="decimal-pad"
                placeholder="Preco"
                value={price}
                onChangeText={setPrice}
              />
            </Input>
            {error ? <Text style={{ color: '#B42318' }}>{error}</Text> : null}
          </VStack>
        </ModalBody>
        <ModalFooter>
          <VStack style={{ width: '100%', gap: 10 }}>
            <Button
              variant="outline"
              action="secondary"
              style={{ backgroundColor: '#FFFFFF', borderColor: '#C9D8CF' }}
              onPress={onClose}>
              <ButtonText style={{ color: '#27473A' }}>Cancelar</ButtonText>
            </Button>
            <Button
              style={{ backgroundColor: '#103B2A' }}
              isDisabled={isSaving}
              onPress={handleSubmit}>
              {isSaving ? <ButtonSpinner color="#FFFFFF" /> : null}
              <ButtonText>{product ? 'Salvar alteracoes' : 'Cadastrar produto'}</ButtonText>
            </Button>
          </VStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
