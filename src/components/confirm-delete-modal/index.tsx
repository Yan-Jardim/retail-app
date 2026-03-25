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

import { styles } from './styles';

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
      <ModalContent style={styles.content}>
        <ModalHeader>
          <Heading>{title}</Heading>
        </ModalHeader>
        <ModalBody>
          <VStack space="lg">
            <Text style={styles.description}>{description}</Text>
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
            <Button
              style={styles.confirmButton}
              isDisabled={isLoading}
              onPress={() => {
                void onConfirm();
              }}
            >
              {isLoading ? <ButtonSpinner color="#FFFFFF" /> : null}
              <ButtonText>{confirmLabel}</ButtonText>
            </Button>
          </VStack>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
