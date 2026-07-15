import { Outlet, useLocation } from 'react-router-dom';

import NavigationMenu from '../NavigationMenu/NavigationMenu';
import TopMenu from '../TopMenu/TopMenu';

import './Layout.css';

const Layout = () => {
  const location = useLocation();
  return (
    <div className="layout min-vh-100">
      <TopMenu />

      <div className="layout__body d-flex">
        <NavigationMenu />

        <main className="layout__content flex-grow-1">
          <div
            key={location.pathname}
            className="animate__animated animate__fadeIn"
          >
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
