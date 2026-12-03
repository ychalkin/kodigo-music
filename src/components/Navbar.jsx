import { NavLink } from "react-router-dom";

export function Navbar({ totalFavorites }) {
    return (
        <header className="navbar">
            <div className="navbar-brand">
                <span className="logo-icon">🎵</span>
                <h1>Kodigo Music</h1>
            </div>

            <nav className="navbar-links">
                <NavLink
                    to="/"
                    className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                >
                    Inicio
                </NavLink>
                <NavLink
                    to="/biblioteca"
                    className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                >
                    Biblioteca ({totalFavorites} ♥)
                </NavLink>
                <NavLink
                    to="/agregar"
                    className={({ isActive }) => (isActive ? "nav-link active" : "nav-link")}
                >
                    + Agregar Canción
                </NavLink>
            </nav>
        </header>
    );
}