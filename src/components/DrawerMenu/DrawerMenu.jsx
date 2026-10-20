import { NavLink } from "react-router-dom";
import LogoutIcon from "../../images/logout.svg?react";
import "./DrawerMenu.css";

function DrawerMenu({ isOpen, isLoggedIn, onClose, onOpenModal, onLogout }) {
  function handleLoginClick(modal) {
    onClose();
    onOpenModal(modal);
  }

  return (
    <div className={`drawer-menu ${isOpen ? "drawer-menu_opened" : ""}`}>
      <nav className="drawer-menu__content section-padding">
        <ul className="drawer-menu__list">
          <li className="drawer-menu__item">
            <NavLink to="/" onClick={onClose}>
              Home
            </NavLink>
          </li>
          {isLoggedIn ? (
            <>
              <li className="drawer-menu__item">
                <NavLink to="/saved-news" onClick={onClose}>
                  Saved articles
                </NavLink>
              </li>
              <li className="drawer-menu__item">
                <button
                  className="drawer-menu__logout-btn"
                  type="button"
                  onClick={onLogout}
                >
                  Username
                  <LogoutIcon className="drawer-menu__logout-icon" />
                </button>
              </li>
            </>
          ) : (
            <li className="drawer-menu__item">
              <button
                type="button"
                className="drawer-menu__sign-in-button"
                onClick={() => {
                  handleLoginClick("login");
                }}
              >
                Sign in
              </button>
            </li>
          )}
        </ul>
      </nav>
    </div>
  );
}

export default DrawerMenu;
