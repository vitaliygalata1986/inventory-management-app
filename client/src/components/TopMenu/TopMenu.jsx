import './TopMenu.css';
import inventoryLogo from '../../assets/logo.svg';

const TopMenu = () => {
  return (
    <header className="top-menu d-flex align-items-center">
      <div className="top-menu__brand d-flex align-items-center gap-2">
        <img className="top-menu__logo" src={inventoryLogo} alt="Inventory" />
        <span className="top-menu__brand-name">Inventory</span>
      </div>

      <div className="top-menu__search flex-grow-1">
        <input
          className="form-control form-control-sm"
          type="search"
          placeholder="Поиск"
          aria-label="Поиск"
        />
      </div>

      <div className="top-menu__date ms-auto">
        <span className="d-block">Вторник</span>

        <div className="d-flex align-items-center gap-3">
          <span>15 июля 2026</span>
          <div className="d-flex align-items-center gap-2">
            <i
              className="bi bi-clock top-menu__clock-icon"
              aria-hidden="true"
            />
            <span>12:00</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopMenu;
