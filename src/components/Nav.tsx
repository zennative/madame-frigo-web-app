import React, { FC } from "react";
import { Link } from "react-router-dom";
import parse from "html-react-parser";

const navigation = [
  {
    name: "Home",
    link: "/",
    current: 0,
    symbol: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-house" viewBox="0 0 16 16">
    <path d="M8.707 1.5a1 1 0 0 0-1.414 0L.646 8.146a.5.5 0 0 0 .708.708L2 8.207V13.5A1.5 1.5 0 0 0 3.5 15h9a1.5 1.5 0 0 0 1.5-1.5V8.207l.646.647a.5.5 0 0 0 .708-.708L13 5.793V2.5a.5.5 0 0 0-.5-.5h-1a.5.5 0 0 0-.5.5v1.293zM13 7.207V13.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V7.207l5-5z"/>
  </svg>`,
  },
  {
    name: "Dashboard",
    link: "/dashboard",
    current: 0,
    symbol: `<svg xmlns="http://www.w3.org/2000/svg" fill="currentColor" class="bi bi-columns-gap" viewBox="0 0 16 16">
    <path d="M6 1v3H1V1zM1 0a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V1a1 1 0 0 0-1-1zm14 12v3h-5v-3zm-5-1a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1zM6 8v7H1V8zM1 7a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1zm14-6v7h-5V1zm-5-1a1 1 0 0 0-1 1v7a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1V1a1 1 0 0 0-1-1z"/>
  </svg>`,
  },
  {
    name: "Frigos",
    link: "/frigo",
    current: 0,
    symbol: `

<svg version="1.1" viewBox="0 0 16 16" xmlns="http://www.w3.org/2000/svg">
 <g fill="none" stroke="currentColor" >
  <rect x="3.5625" y="5.5" width="8.9375" height="9.5" ry=".5"/>
  <rect x="3.5" y=".5" width="9.0625" height="5" ry=".5469"/>
  <rect x="4.25" y="6.5" width=".5" height="2" ry=".25"/>
  <rect x="4.25" y="1.75" width=".5" height="2" ry=".25"/>
  <path d="m5 15c0 0.16667 0 0.33333 0.083335 0.41667s0.25 0.08333 0.41667 0.08333h0.5c0.16667 0 0.33333 0 0.41666-0.08333 0.083333-0.083337 0.083333-0.25 0.083333-0.41667"/>
  <path d="m9.5 15c0 0.16667 0 0.33333 0.083335 0.41667s0.25 0.08333 0.41667 0.08333h0.5c0.16667 0 0.33333 0 0.41666-0.08333 0.08333-0.08334 0.08333-0.25 0.08333-0.41667"/>
 </g>
</svg>
    `,
  },
];

export const Nav: FC = () => {
  return (
    <div className="nav">
      <Link
        className={`navbar-brand pt-3 pb-3 order-1 order-md-0 d-flex justify-content-center text-white text-center`}
        to="/"
      >
        <img src="logo.png" alt="Madame Frigo Logo" className="w-50"></img>
      </Link>
      {navigation.map((item) => (
        <Link
          key={item.name}
          className={"nav-link d-flex flex-column w-100"}
          to={item.link}
        >
          <div
            className="hover-overlay"
            style={{ width: "3.5em", padding: "0.5em" }}
          >
            {parse(item.symbol || "")}
          </div>
          <div className="fs-5">{item.name}</div>
        </Link>
      ))}
    </div>
  );
};
