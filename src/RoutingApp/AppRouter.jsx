import { Routes, Route } from "react-router-dom";
import { Products } from "../pages/Products";
import { Cart } from "../pages/Cart";
import { Home } from "../pages/Home";
import { Userform } from "../pages/Userform";
import ProductDetail from "../pages/Productdetails";


export const Router = () =>{
    return(
        <>
        <Routes>
            <Route path="/home" element={<Home/>}/>
            <Route path="/Products" element={<Products/>}/>
            <Route path="/product/:id" element={<ProductDetail />} />
            <Route path="/Cart" element={<Cart/>}/>
            <Route path="/" element={<Userform/>}/>
        </Routes>
        </>
    )
}