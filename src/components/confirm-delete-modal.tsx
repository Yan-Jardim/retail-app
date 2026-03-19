import {
  Button,
  ButtonSpinner,
  ButtonText,
  Heading,
  Modal,
  ModalBackdrop,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
  Text,
  VStack,
} from '@gluestack-ui/themed';

type ConfirmDeleteModalProps = {
  confirmLabel: string;
  description: string;
  isLoading: boolean;
  isOpen: boolean;
  title: string;
  onClose: () => void;
  onConfirm: () => Promise<void> | void;
};

export function ConfirmDeleteModal({
  confirmLabel,
  description,
  isLoading,
  isOpen,
  onClose,
  onConfirm,
  title,
}: ConfirmDeleteModalProps) {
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
          <Heading>{title}</Heading>
        </ModalHeader>
        <ModalBody>
          <VStack space="lg">
            <Text style={{ color: '#4F665A', lineHeight: 21 }}>{description}</Text>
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
              style={{ backgroundColor: '#B42318' }}
              isDisabled={isLoading}
              onPress={() => {
                void onConfirm();
              }}>
              {isLoading ? <ButtonSpinner color="#FFFFFF" /> : null}
              <ButtonText>{confirmLabel}</ButtonText>
            </Button>
          </VStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
