import { useEffect, useState } from 'react';

import socket from '../../socket/socket';

import './TopMenu.css';
import inventoryLogo from '../../assets/logo.svg';

const TopMenu = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [activeSessions, setActiveSessions] = useState(0);

  useEffect(() => {
    const timerId = setInterval(() => {
      setCurrentDate(new Date());
    }, 1000);

    return () => {
      clearInterval(timerId);
    };
  }, []);

  useEffect(() => {
    const handleActiveSessions = (count) => {
      setActiveSessions(count);
    };

    socket.on('active-sessions', handleActiveSessions);

    if (!socket.connected) {
      socket.connect();
    }

    return () => {
      socket.off('active-sessions', handleActiveSessions);
    };
  }, []);

  const weekday = currentDate.toLocaleDateString('ru-RU', {
    weekday: 'long',
  });

  const formattedDate = currentDate.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const formattedTime = currentDate.toLocaleTimeString('ru-RU', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });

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
        <span className="d-block text-capitalize">{weekday}</span>

        <div className="d-flex align-items-center gap-3">
          <span>{formattedDate}</span>

          <div className="d-flex align-items-center gap-2">
            <i
              className="bi bi-clock top-menu__clock-icon"
              aria-hidden="true"
            />

            <span>{formattedTime}</span>
          </div>

          <div className="d-flex align-items-center gap-2">
            <i
              className="bi bi-people top-menu__sessions-icon"
              aria-hidden="true"
            />

            <span>{activeSessions}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default TopMenu;
