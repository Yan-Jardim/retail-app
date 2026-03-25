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

import { styles } from './styles';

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
      <ModalContent style={styles.content}>
        <ModalHeader>
          <Heading>{product ? 'Editar produto' : 'Novo produto'}</Heading>
        </ModalHeader>
        <ModalBody>
          <VStack space="lg">
            <Text style={styles.helperText}>
              Informe nome, categoria e preco para manter o estoque atualizado.
            </Text>
            <Input style={styles.field}>
              <InputField placeholder="Nome do produto" value={name} onChangeText={setName} />
            </Input>
            <Input style={styles.field}>
              <InputField placeholder="Categoria" value={category} onChangeText={setCategory} />
            </Input>
            <Input style={styles.field}>
              <InputField
                keyboardType="decimal-pad"
                placeholder="Preco"
                value={price}
                onChangeText={setPrice}
              />
            </Input>
            {error ? <Text style={styles.errorText}>{error}</Text> : null}
          </VStack>
        </ModalBody>
        <ModalFooter>
          <VStack style={styles.buttonStack}>
            <Button
              variant="outline"
              action="secondary"
              style={styles.cancelButton}
              onPress={onClose}
            >
              <ButtonText style={styles.cancelButtonText}>Cancelar</ButtonText>
            </Button>
            <Button style={styles.submitButton} isDisabled={isSaving} onPress={handleSubmit}>
              {isSaving ? <ButtonSpinner color="#FFFFFF" /> : null}
              <ButtonText>{product ? 'Salvar alteracoes' : 'Cadastrar produto'}</ButtonText>
            </Button>
          </VStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
