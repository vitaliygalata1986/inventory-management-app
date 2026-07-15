import { NavLink } from 'react-router-dom';
import avatarImage from '../../assets/avatar.jpg';
import './NavigationMenu.css';

const NavigationMenu = () => {
  return (
    <aside className="navigation-menu d-flex flex-column align-items-center">
      <div className="navigation-menu__profile position-relative">
        <img
          className="navigation-menu__avatar"
          src={avatarImage}
          alt="Аватар пользователя"
        />

        <button
          className="navigation-menu__settings btn btn-light rounded-circle"
          type="button"
          aria-label="Настройки профиля"
        >
          ⚙
        </button>
      </div>

      <nav className="d-flex flex-column align-items-center gap-4">
        <NavLink
          className={({ isActive }) =>
            `navigation-menu__link ${
              isActive ? 'navigation-menu__link--active' : ''
            }`
          }
          to="/orders"
        >
          Приход
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `navigation-menu__link ${
              isActive ? 'navigation-menu__link--active' : ''
            }`
          }
          to="/groups"
        >
          Группы
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `navigation-menu__link ${
              isActive ? 'navigation-menu__link--active' : ''
            }`
          }
          to="/products"
        >
          Продукты
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `navigation-menu__link ${
              isActive ? 'navigation-menu__link--active' : ''
            }`
          }
          to="/users"
        >
          Пользователи
        </NavLink>

        <NavLink
          className={({ isActive }) =>
            `navigation-menu__link ${
              isActive ? 'navigation-menu__link--active' : ''
            }`
          }
          to="/settings"
        >
          Настройки
        </NavLink>
      </nav>
    </aside>
  );
};

export default NavigationMenu;
