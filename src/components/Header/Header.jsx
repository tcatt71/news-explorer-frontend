import { Link } from "react-router-dom";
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
  return (
    <header
      className={`header section-padding ${isMobileMenuOpen ? "header_menu-open" : ""}`}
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
