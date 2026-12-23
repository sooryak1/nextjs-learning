
"use client"

import {useState} from "react";
export default function AddToCart({productName}:{productName:string}){
    const [added,setAdded]=useState(false)
    return (
        <button onClick={()=>setAdded(true)}>
            {added?"Added to cart":`Add ${productName} to cart`}
            </button>
    )


}