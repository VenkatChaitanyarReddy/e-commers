import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { Router } from "../RoutingApp/AppRouter"
import { useLocation } from "react-router-dom";

export const Layout = () =>{
    const location = useLocation();

     const hideHeaderFooter = location.pathname === "/";
    return(
        <>
         {!hideHeaderFooter && <Header />}
            <Router />
         {!hideHeaderFooter && <Footer />}
        </>

    
    )
}