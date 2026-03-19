import { useEffect, useState, type ReactNode } from 'react';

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
      <ModalContent
        style={{
          backgroundColor: '#FCFDFC',
          borderColor: '#D6E2DA',
          borderRadius: 26,
          borderWidth: 1,
          paddingBottom: 12,
        }}>
        <ModalHeader>
          <Heading>{store ? 'Editar loja' : 'Nova loja'}</Heading>
        </ModalHeader>
        <ModalBody>
          <VStack space="lg">
            <Text style={{ color: '#4F665A', lineHeight: 21 }}>
              Cadastre a filial com um nome claro e o endereco completo.
            </Text>
            <Input
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: '#C9D8CF',
                borderRadius: 16,
                borderWidth: 1.2,
              }}>
              <InputField placeholder="Nome da loja" value={name} onChangeText={setName} />
            </Input>
            <Input
              style={{
                backgroundColor: '#FFFFFF',
                borderColor: '#C9D8CF',
                borderRadius: 16,
                borderWidth: 1.2,
              }}>
              <InputField placeholder="Endereco da loja" value={address} onChangeText={setAddress} />
            </Input>
            {error ? <Text style={{ color: '#B42318' }}>{error}</Text> : null}
          </VStack>
        </ModalBody>
        <ModalFooter>
          <ButtonStack>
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
              <ButtonText>{store ? 'Salvar alteracoes' : 'Cadastrar loja'}</ButtonText>
            </Button>
          </ButtonStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}

function ButtonStack({ children }: { children: ReactNode }) {
  return <VStack style={{ width: '100%', gap: 10 }}>{children}</VStack>;
}
