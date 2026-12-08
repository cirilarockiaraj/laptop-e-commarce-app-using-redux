import { createSlice } from "@reduxjs/toolkit";
import data from "../data/data.json"

const productSlice = createSlice({
    name: "products",
    initialState: {
        category: data.category,
        products: [],
        carts: [],
        quantities: {}
    },
    reducers: {
        getProducts: (state, action) => {
            state.products = action.payload
        },
        addTocart: (state, action) => {
            state.carts = [...state.carts, action.payload]
        },
        removeFromCart: (state, action) => {
            console.log()
            state.carts = state.carts.filter((id) => id !== action.payload)
        },
        setQuantities: (state, action) => {
            state.quantities = {...state.quantities, [action.payload.id]: action.payload.quantity}
        }
    }
})

export const {getProducts, addTocart, removeFromCart, setQuantities} = productSlice.actions;
export default productSlice.reducer;