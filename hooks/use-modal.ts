'use client';

import { useCallback, useState } from 'react';
import { ModalType } from '@/components/common/common-modal';

interface ModalState {
  isOpen: boolean;
  type: ModalType;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  onConfirm?: () => void;
  showCancel?: boolean;
}

const initialState: ModalState = {
  isOpen: false,
  type: 'info',
  title: '',
  message: '',
};

export function useModal() {
  const [modalState, setModalState] = useState<ModalState>(initialState);

  const openModal = useCallback((options: Omit<ModalState, 'isOpen'>) => {
    setModalState({ ...options, isOpen: true });
  }, []);

  const closeModal = useCallback(() => {
    setModalState((prev) => ({ ...prev, isOpen: false }));
  }, []);

  const showError = useCallback(
    (title: string, message: string, onConfirm?: () => void) => {
      openModal({ type: 'error', title, message, onConfirm });
    },
    [openModal]
  );

  const showSuccess = useCallback(
    (title: string, message: string, onConfirm?: () => void) => {
      openModal({ type: 'success', title, message, onConfirm });
    },
    [openModal]
  );

  const showWarning = useCallback(
    (
      title: string,
      message: string,
      onConfirm?: () => void,
      showCancel = true
    ) => {
      openModal({
        type: 'warning',
        title,
        message,
        onConfirm,
        showCancel,
        confirmText: '확인',
        cancelText: '취소',
      });
    },
    [openModal]
  );

  const showInfo = useCallback(
    (title: string, message: string, onConfirm?: () => void) => {
      openModal({ type: 'info', title, message, onConfirm });
    },
    [openModal]
  );

  return {
    modalState,
    openModal,
    closeModal,
    showError,
    showSuccess,
    showWarning,
    showInfo,
  };
}
