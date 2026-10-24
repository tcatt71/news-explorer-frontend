import { useState } from "react";
import ModalWithForm from "../ModalWithForm/ModalWithForm";

function LoginModal({ isOpen, onOpenModal, onClose, onSubmit }) {
  const [formData, setFormData] = useState({ email: "", password: "" });

  const handleOnChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...FormData, [name]: value });
  };

  return (
    <ModalWithForm
      isOpen={isOpen}
      name="login"
      title="Sign in"
      buttonText="Sign in"
      redirectText="Sign up"
      onClose={onClose}
      onRedirect={() => onOpenModal("register")}
      onSubmit={onSubmit}
    >
      <label className="modal__label" htmlFor="login-email">
        Email
      </label>
      <input
        className="modal__input"
        type="email"
        id="login-email"
        value={formData.email}
        onChange={handleOnChange}
        autoCapitalize="none"
        autoComplete="off"
        placeholder="Enter email"
        required
      ></input>
      <label className="modal__label" htmlFor="login-password">
        Password
      </label>
      <input
        className="modal__input"
        type="password"
        id="login-password"
        value={formData.password}
        onChange={handleOnChange}
        placeholder="Enter password"
        required
      ></input>
    </ModalWithForm>
  );
}

export default LoginModal;
