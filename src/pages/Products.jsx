import React, { Suspense, useEffect } from "react"
import axios from "axios"
import { Card } from "../components/Card"
import { productsdetails } from "../utils/Products"
import { Loader } from "../components/Loader"


const ProductList=React.lazy(()=>import('../pages/ProductsList'))
export const Products = () =>{
  


    return(
        <>

        {/* <div
              className="d-flex flex-wrap gap-4 justify-content-center"
              style={{ padding: "20px" }}
            >
              {productsdetails.map((item) => (
                <Card
                  title={item.title}
                  price={item.price}
                  img={item.img}
                  storage={item.storage}
                  disc={item.disc}
                  available={item.available}
                />
              ))}
            </div> */}

            <Suspense fallback={<center><Loader/></center>}>
             <ProductList/>
            </Suspense>

           
          
        
        
        </>
    )
}