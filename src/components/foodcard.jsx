import React, { useState } from "react";

import { GiFishbone } from "react-icons/gi";
import { FaLeaf } from "react-icons/fa";

import {useDispatch} from 'react-redux';
import {addItem} from '../redux/cartSlice'
function Card(props) {
    let dispatch=useDispatch();
    return (
        <div className="flex flex-wrap gap-10 justify-center items-center mr-[100px] mt-10 ml-[100px] cursor-pointer">
            {props.category.map((item) => {
                return (
                    <div key={item.id} className="flex  flex-col justify-center items-center rounded-lg shadow-xl bg-white w-[250px] h-[330px] p-[2px] hover:shadow-lg hover:shadow-green-400">
                        <div>
                            <img className="w-[220px] h-[170px] mt-2" src={item.food_image}/>
                        </div>
                        <div className="font-bold text-gray-500 mt-3 mb-3">
                            {item.food_name}
                        </div>
                        <div className="flex mt-2 gap-25">
                            <span className="flex justify-center items-center gap-1">Rs {item.price} /-</span>
                            
                               { ((item.food_type==="veg")&&<span className="text-green-500 flex justify-center items-center gap-1"><FaLeaf />{item.food_type}</span>)}
                               { ((item.food_type==="non_veg")&&<span className="text-red-600 flex justify-center items-center gap-1"><GiFishbone />{item.food_type}</span>)}
                            
                            
                        </div>
                        <button className=" cursor-pointer bg-green-200 w-[200px] mt-3 py-1 mb-2 hover:bg-green-500 hover:text-white rounded-md font-semibold" onClick={()=>dispatch(addItem({...item,qty:1}))}>Add to Dish</button>
                    </div>
                )
            })}
        </div>
    )
}

export default Card;