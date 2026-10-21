import { useState } from "react";
import { Routes, Route } from "react-router-dom";

import Header from "../Header/Header";
import SearchForm from "../SearchForm/SearchForm";
import About from "../About/About";
import SavedNewsHeader from "../SavedNewsHeader/SavedNewsHeader";
import SavedNewsArticles from "../SavedNewsArticles/SavedNewsArticles";
import Footer from "../Footer/Footer";
import DrawerMenu from "../DrawerMenu/DrawerMenu";
import LoginModal from "../LoginModal/LoginModal";
import RegisterModal from "../RegisterModal/RegisterModal";

import "./App.css";

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeModal, setActiveModal] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  const [isRegistered, setIsRegistered] = useState(false);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    setActiveModal("");
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setIsRegistered(true);
  };

  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "");
    setIsLoggedIn(false);
  };

  return (
    <div className="page">
      <Header
        isMobileMenuOpen={isMobileMenuOpen}
        isModalOpen={activeModal !== ""}
        onMenuClick={handleMenuToggle}
        onOpenModal={handleOpenModal}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
      />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <SearchForm />
                <About />
              </>
            }
          />
          <Route
            path="/saved-news"
            element={
              <>
                <SavedNewsHeader />
                <SavedNewsArticles />
              </>
            }
          />
        </Routes>
      </main>
      <Footer />
      <DrawerMenu
        isOpen={isMobileMenuOpen}
        isLoggedIn={isLoggedIn}
        onClose={handleMenuClose}
        onOpenModal={handleOpenModal}
        onLogout={handleLogout}
      />
      <LoginModal
        isOpen={activeModal === "login"}
        activeModal={activeModal}
        onOpenModal={handleOpenModal}
        onClose={handleCloseModal}
        onSubmit={handleSubmit}
      />
      <RegisterModal
        isOpen={activeModal === "register"}
        isRegistered={isRegistered}
        activeModal={activeModal}
        onOpenModal={handleOpenModal}
        onClose={handleCloseModal}
        onSubmit={handleRegisterSubmit}
      />
    </div>
  );
}

export default App;
