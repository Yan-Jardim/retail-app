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

import type { StoreInput, StoreSummary } from '@/src/types/entities';

import { styles } from './styles';

type StoreFormModalProps = {
  isOpen: boolean;
  isSaving: boolean;
  store?: StoreSummary | null;
  onClose: () => void;
  onSubmit: (input: StoreInput) => Promise<boolean>;
};

export function StoreFormModal({
  isOpen,
  isSaving,
  onClose,
  onSubmit,
  store,
}: StoreFormModalProps) {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    setName(store?.name ?? '');
    setAddress(store?.address ?? '');
    setError('');
  }, [isOpen, store]);

  async function handleSubmit() {
    if (!name.trim() || !address.trim()) {
      setError('Nome e endereco sao obrigatorios.');
      return;
    }

    setError('');

    const success = await onSubmit({
      name: name.trim(),
      address: address.trim(),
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
          <Heading>{store ? 'Editar loja' : 'Nova loja'}</Heading>
        </ModalHeader>
        <ModalBody>
          <VStack space="lg">
            <Text style={styles.helperText}>
              Cadastre a filial com um nome claro e o endereco completo.
            </Text>
            <Input style={styles.field}>
              <InputField placeholder="Nome da loja" value={name} onChangeText={setName} />
            </Input>
            <Input style={styles.field}>
              <InputField
                placeholder="Endereco da loja"
                value={address}
                onChangeText={setAddress}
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
              <ButtonText>{store ? 'Salvar alteracoes' : 'Cadastrar loja'}</ButtonText>
            </Button>
          </VStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
