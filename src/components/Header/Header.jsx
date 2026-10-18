import { Link } from "react-router-dom";
import { useLocation } from "react-router-dom";
import Navigation from "../Navigation/Navigation";
import "./Header.css";

function Header({
  isMobileMenuOpen,
  isModalOpen,
  onMenuClick,
  onOpenModal,
  isLoggedIn,
  onLogout,
}) {
  const location = useLocation();

  const isSavedNews = location.pathname === "/saved-news";

  return (
    <header
      className={`header section-padding ${isMobileMenuOpen ? "header_menu-open" : ""} ${isSavedNews ? "header_theme_saved-news" : ""}`}
    >
      <Link to="/" className="header__logo">
        NewsExplorer
      </Link>
      <Navigation
        isMobileMenuOpen={isMobileMenuOpen}
        isModalOpen={isModalOpen}
        onMenuClick={onMenuClick}
        onOpenModal={onOpenModal}
        isLoggedIn={isLoggedIn}
        onLogout={onLogout}
      />
    </header>
  );
}

export default Header;
