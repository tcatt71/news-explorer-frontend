import MenuIcon from "../../images/menu.svg?react";
import CloseIcon from "../../images/close-icon.svg?react";
import LogoutIcon from "../../images/logout.svg?react";
import { NavLink } from "react-router-dom";
import "./Navigation.css";

function Navigation({
  isMobileMenuOpen,
  isModalOpen,
  isLoggedIn,
  onOpenModal,
  onMenuClick,
  onLogout,
}) {
  return (
    <nav className="navigation">
      <ul className="navigation__list">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive
              ? "navigation__home-link navigation__home-link_active"
              : "navigation__home-link"
          }
        >
          Home
        </NavLink>
        {!isLoggedIn ? (
          <button
            type="button"
            className="navigation__sign-in-button"
            onClick={() => {
              onOpenModal("login");
            }}
          >
            Sign in
          </button>
        ) : (
          <>
            <NavLink
              to="/saved-news"
              className={({ isActive }) =>
                isActive
                  ? "navigation__saved-articles-link navigation__saved-articles-link_active"
                  : "navigation__saved-articles-link"
              }
            >
              Saved articles
            </NavLink>
            <button
              className="navigation__logout-btn"
              type="button"
              onClick={onLogout}
            >
              Username
              <LogoutIcon className="navigation__logout-icon" />
            </button>
          </>
        )}
        {!isModalOpen && (
          <button
            type="button"
            className="navigation__menu-button"
            onClick={onMenuClick}
          >
            {isMobileMenuOpen ? (
              <CloseIcon className="navigation__close-icon" />
            ) : (
              <MenuIcon className="navigation__menu-icon" />
            )}
          </button>
        )}
      </ul>
    </nav>
  );
}

export default Navigation;
