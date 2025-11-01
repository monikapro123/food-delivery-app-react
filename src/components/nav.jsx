import React, { useContext, useEffect } from "react";
import { MdFastfood } from "react-icons/md";
import { IoSearch } from "react-icons/io5";
import { FiShoppingBag } from "react-icons/fi";
import { DataContext } from "../context/usecontext"; // Import the context
import { food_items } from "../food";
import {useSelector} from 'react-redux'
function Nav() {
    // Correct way to use context - destructure the object
    const { input, setInput,cate,setCate,showCart,setShowCart } = useContext(DataContext);
    useEffect(()=>{
          let newList=food_items.filter((item)=>item.food_name.toLowerCase().includes(input)||item.food_name.includes(input));
          setCate(newList);
    },[(input)]);
    const cartItems = useSelector((state) => state.cart);
    
    return (
        <div className="h-[100px] w-full flex justify-between items-center px-5">
            <div className="bg-white h-[60px] w-[60px] flex justify-center items-center shadow-xl rounded-lg">
                <MdFastfood className="h-[30px] w-[30px] text-green-500" />
            </div>
            <form onSubmit={(e)=>e.preventDefault()} className="w-[70%] bg-white flex items-center h-[60px] gap-5 px-5 shadow-md rounded-lg">
                <IoSearch className="h-[20px] w-[20px] text-green-500" />
                <input 
                    onChange={(e)=>setInput(e.target.value)} 
                    value={input} 
                    type="text" 
                    placeholder="search items" 
                    className="w-full text-gray-500 outline-none" 
                />
            </form>
            <div onClick={()=>setShowCart(true)} className="cursor-pointer relative bg-white h-[60px] w-[60px] flex justify-center items-center shadow-xl rounded-lg">
                <span className="absolute top-0 right-2 text-green-500 font-bold text-[18px]">{cartItems.length}</span>
                <FiShoppingBag className="h-[30px] w-[30px] text-green-500" />
            </div>
        </div>
    )
}

export default Nav;
