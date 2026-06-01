import { Outlet } from "react-router-dom";
import AppNavigation from "../components/navigation/AppNavigation";

function MainLayout() {
    return (
        <div className="app-layout">
            <header className="app-header">
                <h1>Main Layout</h1>
                <AppNavigation />
            </header>

            <main className="app-main">
                <Outlet />
            </main>
        </div>
    );
}

export default MainLayout