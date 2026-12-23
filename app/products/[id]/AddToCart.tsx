
"use client"

import {useState} from "react";
export default function AddToCart(){
    const [added,setAdded]=useState(false)
    return (
        <button onClick={()=>setAdded(true)}>{added?"Added to cart":"Add to cart"}</button>
    )


}