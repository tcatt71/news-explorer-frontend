import { NavLink } from "react-router-dom";
import "./DrawerMenu.css";

function DrawerMenu({ isOpen, isLoggedIn, onClose, onOpenModal }) {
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
          {isLoggedIn && (
            <li className="drawer-menu__item">
              <NavLink to="/saved-news" onClick={onClose}>
                Saved articles
              </NavLink>
            </li>
          )}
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
        </ul>
      </nav>
    </div>
  );
}

export default DrawerMenu;
