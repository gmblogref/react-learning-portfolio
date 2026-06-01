import { NavLink } from "react-router-dom";

function AppNavigation() {
    return (
        <nav className="app-navigation">
            <NavLink
                to="/"
                end
                className={({ isActive }) => isActive
                    ? "nav-link nav-link--active"
                    : "nav-link"}
            >
                Home
            </NavLink>
            <NavLink
                to="/components"
                className={({ isActive }) => isActive
                    ? "nav-link nav-link--active"
                    : "nav-link"}
            >
                Components
            </NavLink>
            <NavLink
                to="/collections"
                className={({ isActive }) => isActive
                    ? "nav-link nav-link--active"
                    : "nav-link"}
            >
                Collections
            </NavLink>
            <NavLink
                to="/forms"
                className={({ isActive }) => isActive
                    ? "nav-link nav-link--active"
                    : "nav-link"}
            >
                Forms
            </NavLink>
            <NavLink
                to="/api"
                className={({ isActive }) => isActive
                    ? "nav-link nav-link--active"
                    : "nav-link"}
            >
                API Practice
            </NavLink>
        </nav>
    )
}

export default AppNavigation