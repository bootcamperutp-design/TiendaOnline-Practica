import { Outlet } from "react-router-dom";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

function TiendaLayout() {
    return (
        <div className="tienda-layout">
            <Navbar />

            <Outlet />

            <Footer />
        </div>
    );
}

export default TiendaLayout;
