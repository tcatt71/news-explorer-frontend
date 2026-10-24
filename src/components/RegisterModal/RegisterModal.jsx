import { useState } from "react";
import ModalWithForm from "./../ModalWithForm/ModalWithForm";

function RegisterModal({
  isOpen,
  isRegistered,
  onOpenModal,
  onClose,
  onSubmit,
}) {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    username: "",
  });

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <ModalWithForm
      isOpen={isOpen}
      isRegistered={isRegistered}
      name="register"
      title={isRegistered ? "Registration successfully completed!" : "Sign up"}
      buttonText="Sign up"
      redirectText="Sign in"
      onClose={onClose}
      onRedirect={() => onOpenModal("login")}
      onSubmit={onSubmit}
    >
      <label className="modal__label" htmlFor="register-email">
        Email
      </label>
      <input
        className="modal__input"
        type="email"
        id="register-email"
        name="email"
        value={formData.email}
        onChange={handleOnChange}
        autoCapitalize="none"
        autoCorrect="off"
        placeholder="Enter email"
        required
      ></input>
      <label className="modal__label" htmlFor="register-password">
        Password
      </label>
      <input
        className="modal__input"
        type="password"
        id="register-password"
        name="password"
        value={formData.password}
        onChange={handleOnChange}
        placeholder="Enter password"
        required
      ></input>
      <label className="modal__label" htmlFor="register-username">
        Username
      </label>
      <input
        className="modal__input"
        type="text"
        id="register-username"
        name="username"
        value={formData.username}
        onChange={handleOnChange}
        autoCapitalize="none"
        autoCorrect="off"
        placeholder="Enter your username"
        required
      />
    </ModalWithForm>
  );
}

export default RegisterModal;
