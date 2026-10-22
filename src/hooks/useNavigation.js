import { useState } from "react";

export function useModalAndMenu() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState("");

  const handleMenuToggle = () => {
    setIsMobileMenuOpen((prev) => !prev);
  };

  const handleMenuClose = () => {
    setIsMobileMenuOpen(false);
  };

  const handleOpenModal = (modal) => {
    setActiveModal(modal);
  };

  const handleCloseModal = () => {
    setActiveModal("");
  };

  return {
    isMobileMenuOpen,
    activeModal,
    handleMenuToggle,
    handleMenuClose,
    handleOpenModal,
    handleCloseModal,
  };
}
