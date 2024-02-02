import React, { FC, useState } from "react";
import { Routes, Route, Link, Navigate } from "react-router-dom";
import { Nav } from "./Nav";
import { Home } from "./Home";
import { Frigo } from "./Frigo";
import { Dashboard } from "./Dashboard";

export const Layout: FC = () => {
  const [mainMenuOpen, setMainMenuOpen] = useState(false);
  const toggleMainMenu = () => setMainMenuOpen(!mainMenuOpen);

  const [notificationAreaOpen, setNotificationAreaOpen] = useState(false);
  const toggleNotificationArea = () =>
    setNotificationAreaOpen(!notificationAreaOpen);

  const [userMenuOpen, setUserMenuState] = useState(false);
  const toggleUserMenu = () => setUserMenuState(!userMenuOpen);

  return (
    <div className="d-flex">
      <div id="sidenav" className={mainMenuOpen ? "sb-sidenav-toggled" : ""}>
        <nav className="sb-sidenav">
          <hr className="w-75 m-auto d-none d-md-block" />
          <div className="sb-sidenav-menu">{<Nav />}</div>
          <div className="sb-sidenav-footer p-4">
            <div className="small">
              Copyright &copy; {new Date().getFullYear()}
            </div>
          </div>
        </nav>
      </div>
      <div
        id="mainContent"
        className={mainMenuOpen ? "sb-sidenav-toggled" : ""}
      >
        <nav className="sb-topnav navbar navbar-expand">
          <button
            className="btn btn-link btn-sm order-0 order-md-1 me-4 me-lg-0 d-md-none"
            onClick={toggleMainMenu}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              className="bi bi-list"
              viewBox="0 0 16 16"
            >
              <path
                fillRule="evenodd"
                d="M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5"
              />
            </svg>
          </button>
          <button
            className="btn btn-link btn-sm order-0 order-md-1 ms-3 d-none d-md-block"
            onClick={toggleMainMenu}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="20"
              fill="currentColor"
              className="bi bi-layout-sidebar"
              viewBox="0 0 16 16"
            >
              <path d="M0 3a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm5-1v12h9a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1zM4 2H2a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h2z" />
            </svg>
          </button>
          <button
            className="btn btn-link btn-sm ms-auto order-2 position-relative"
            onClick={toggleNotificationArea}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="24"
              height="24"
              fill="currentColor"
              className="bi bi-bell"
              viewBox="0 0 16 16"
            >
              <path d="M8 16a2 2 0 0 0 2-2H6a2 2 0 0 0 2 2M8 1.918l-.797.161A4 4 0 0 0 4 6c0 .628-.134 2.197-.459 3.742-.16.767-.376 1.566-.663 2.258h10.244c-.287-.692-.502-1.49-.663-2.258C12.134 8.197 12 6.628 12 6a4 4 0 0 0-3.203-3.92zM14.22 12c.223.447.481.801.78 1H1c.299-.199.557-.553.78-1C2.68 10.2 3 6.88 3 6c0-2.42 1.72-4.44 4.005-4.901a1 1 0 1 1 1.99 0A5 5 0 0 1 13 6c0 .88.32 4.2 1.22 6" />
            </svg>
            <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
              99+
              <span className="visually-hidden">unread messages</span>
            </span>
          </button>
          <div
            id="notification-area"
            className={`position-absolute bg-secondary-subtle shadow border border-secondary-subtle p-3 z-1 px-5 pb-5 ${
              notificationAreaOpen ? "d-block" : "d-none"
            }`}
          >
            <span className="fw-bold mb-2">Mitteilungen</span>
            <div
              className="toast show shadow-none mt-2"
              role="alert"
              aria-live="assertive"
              aria-atomic="true"
            >
              <div className="toast-header">
                <strong className="me-auto">Warning</strong>
                <small>11 mins ago</small>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="toast"
                  aria-label="Close"
                ></button>
              </div>
              <div className="toast-body">
                Hello, world! This is a toast message.
              </div>
            </div>
          </div>
          <ul className="navbar-nav ms-3 order-3 me-3 me-lg-4">
            <li className="nav-item"></li>
            <li className="nav-item dropdown">
              <Link
                className={`nav-link dropdown-toggle ${
                  userMenuOpen ? "show" : ""
                }`}
                id="navbarDropdown"
                to=""
                role="button"
                data-bs-toggle="dropdown"
                aria-expanded={userMenuOpen ? "true" : "false"}
                onClick={toggleUserMenu}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  fill="currentColor"
                  className="bi bi-person-circle float-start me-2"
                  viewBox="0 0 16 16"
                >
                  <path d="M11 6a3 3 0 1 1-6 0 3 3 0 0 1 6 0" />
                  <path
                    fillRule="evenodd"
                    d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8m8-7a7 7 0 0 0-5.468 11.37C3.242 11.226 4.805 10 8 10s4.757 1.225 5.468 2.37A7 7 0 0 0 8 1"
                  />
                </svg>
                <div className="float-start me-1 d-none d-md-block">
                  Username
                </div>
              </Link>
              <ul
                className={`dropdown-menu dropdown-menu-end ${
                  userMenuOpen ? "show" : ""
                }`}
                aria-labelledby="navbarDropdown"
              >
                <li>
                  <Link className="dropdown-item" to="#">
                    Profil
                  </Link>
                </li>
                <li>
                  <Link className="dropdown-item" to="#">
                    Einstellungen
                  </Link>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <Link className="dropdown-item" to="#">
                    Logout
                  </Link>
                </li>
              </ul>
            </li>
          </ul>
        </nav>

        <div>
          <main>
            <Routes>
              <Route path="/" element={<Navigate to="/home" />} />
              <Route path="/home" element={<Home />} />
              <Route path="/frigo" element={<Frigo />} />
              <Route path="/dashboard" element={<Dashboard />} />
            </Routes>
          </main>
        </div>
        <footer className="py-4 mt-auto">
          <div className="container-fluid px-4">
            <div className="d-flex align-items-center justify-content-between small">
              <div>
                <Link to="#">Impressum</Link> &middot;{" "}
                <Link to="#">Datenschutz</Link>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};
