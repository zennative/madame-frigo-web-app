import React, { FC } from "react";
import { Link } from "react-router-dom";

const navigation = [
    { name: "Home", link: "/", current: 0 },
    { name: "Dashboard", link: "/dashboard", current: 0 },
    { name: "Frigos", link: "/frigo", current: 0 }
];

export const Nav: FC = () => {
    return (
        <div className="nav">
            {navigation.map((item) => (
                <Link key={item.name} className={'nav-link'} to={item.link}>{item.name}</Link>
            ))}
        </div>
    );
}