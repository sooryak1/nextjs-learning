
"use client"

import {useState} from "react";
export default function AddToCart({productName,price}:{productName:string,price:number}){
    const [added,setAdded]=useState(false)
    const [quantity,setQuantity]=useState(0)
    const totalPrice=quantity*price
    return (
        <div>
        <div>
            <button onClick={()=>{setQuantity(quantity-1)}}>-</button>
            <span>{quantity}</span>
            <button onClick={()=>{setQuantity(quantity+1)}}>+</button>
        </div>
        <button onClick={()=>setAdded(true)}>
            {added?`Added ${quantity} to cart`:`Add ${productName} to cart`}
        </button>
        <p>Total price:{totalPrice}</p>
        </div>
    )


}