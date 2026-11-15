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
  const [searchStatus, setSearchStatus] = useState("idle");
  const [searchId, setSearchId] = useState(0);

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
    setSearchId((prev) => prev + 1);
    const newsApi = new NewsApi();

    try {
      setSearchStatus("loading");
      const { articles } = await newsApi.getArticles(keyword);
      setSearchResults(articles);

      if (articles.length > 0) setSearchStatus("success");
      if (articles.length === 0) setSearchStatus("empty");
    } catch (error) {
      setSearchStatus("error");
      console.log("Searched failed:", error);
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
                {searchStatus !== "idle" && (
                  <SearchResults
                    searchResults={searchResults}
                    searchStatus={searchStatus}
                    key={searchId}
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
