import { Outlet } from "react-router-dom";
import Header from "../../components/Header";
import Footer from "../../components/Footer";

export default function PageDefault() {
    return (
        <main>
            <Header />
                <Outlet />
            <Footer />
        </main>
    )
}