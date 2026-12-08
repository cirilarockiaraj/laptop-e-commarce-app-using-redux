import React, { useContext, useEffect } from "react";
import Header from "./Header";
import Banner from "./Banner";
import Category from "./Category";
import Products from "./Products";
import Offers from "./Offers";
import Footer from "./Footer";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { getProducts } from "../slices/ProductSlice";

const Template = () => {
  const products = useSelector((state)=> state.productStore.products)
  const category = useSelector((state)=> state.productStore.category)

  const dispatch = useDispatch()

  const getProductDetails = async()=>{
    try {
      const res = await axios.get("/products");
      dispatch(getProducts(res.data))
    } catch (error) {
      console.log(error)
    }
  }
  
  useEffect(()=>{
    getProductDetails();
  }, [])

  return (
    <>
      <Header isCart={false}/>
      <Banner />
      <div className="container">
        <Category category={category} />
        <Products products={products} dispatch={dispatch} />
        <Offers />
      </div>
      <Footer />
    </>
  );
};

export default Template;
