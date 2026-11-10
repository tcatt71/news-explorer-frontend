import { useState } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import { useModalAndMenu } from "../../hooks/useModalAndMenu";

import Header from "../Header/Header";
import SearchForm from "../SearchForm/SearchForm";
import SearchResults from "../SearchResults/SearchResults";
import About from "../About/About";
import ProtectedRoute from "../ProtectedRoute/ProtectedRoute";
import SavedNewsHeader from "../SavedNewsHeader/SavedNewsHeader";
import SavedNewsArticles from "../SavedNewsArticles/SavedNewsArticles";
import Footer from "../Footer/Footer";
import DrawerMenu from "../DrawerMenu/DrawerMenu";
import LoginModal from "../LoginModal/LoginModal";
import RegisterModal from "../RegisterModal/RegisterModal";
import { NewsApi } from "../../utils/NewsApi";

import "./App.css";

function App() {
  const {
    isMobileMenuOpen,
    activeModal,
    handleMenuToggle,
    handleMenuClose,
    handleOpenModal,
    handleCloseModal,
  } = useModalAndMenu();
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    return localStorage.getItem("isLoggedIn") === "true";
  });
  const [isRegistered, setIsRegistered] = useState(false);
  const [searchResults, setSearchResults] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    handleCloseModal();
    setIsLoggedIn(true);
    localStorage.setItem("isLoggedIn", "true");
  };

  const handleRegisterSubmit = (e) => {
    e.preventDefault();
    setIsRegistered(true);
  };

  const handleSearchSubmit = async (keyword) => {
    setSearchResults(null);
    const newsApi = new NewsApi();

    try {
      setIsLoading(true);
      const { articles } = await newsApi.getArticles(keyword);
      console.log(articles);
      setSearchResults(articles);
    } catch (error) {
      console.log("Searched failed:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.setItem("isLoggedIn", "");
    setIsLoggedIn(false);
    navigate("/");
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
                <SearchForm onSearchSubmit={handleSearchSubmit} />
                {searchResults && (
                  <SearchResults
                    searchResults={searchResults}
                    isLoading={isLoading}
                  />
                )}
                <About />
              </>
            }
          />
          <Route element={<ProtectedRoute isLoggedIn={isLoggedIn} />}>
            <Route
              path="/saved-news"
              element={
                <>
                  <SavedNewsHeader />
                  <SavedNewsArticles />
                </>
              }
            />
          </Route>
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
        onSubmit={handleLoginSubmit}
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
