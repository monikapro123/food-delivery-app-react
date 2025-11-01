import React from 'react';
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch, useSelector } from 'react-redux';
import { removeItem, decreaseQty, increaseQty } from '../redux/cartSlice';

function Card2({ name, id, price, image, qty }) {
  const dispatch = useDispatch();
  const items = useSelector((state) => state.cart);

  // If no items, show message early
  if (items.length === 0) {
    return <div>No items in cart</div>;
  }
  

  // Render the card if items exist
  return (
    <div className="w-full h-[120px] mt-8 flex p-3 justify-between items-center shadow-lg rounded-xl bg-white">
      {/* Left Section: Image + Details */}
      <div className="flex w-[70%] items-center space-x-4">
        <img
          className="h-[100px] w-[150px] object-cover rounded-lg"
          src={image}
          alt={name}
        />
        <div className="flex flex-col justify-center w-[30%]">
          <div className="text-lg text-slate-500 font-semibold">{name}</div>
          <div className="mt-2 text-green-500 border-4 rounded-lg border-green-400 flex justify-center items-center overflow-hidden">
            <button
              className="w-[32px] h-[32px] border-r-2 border-green-500 cursor-pointer hover:bg-gray-200 focus:outline-none"
              onClick={() => dispatch(decreaseQty(id))}
            >
              -
            </button>
            <span className="w-[36px] text-center bg-slate-200 text-2xl">{qty}</span>
            <button
              className="w-[32px] h-[32px] border-l-2 border-green-500 cursor-pointer hover:bg-gray-200 focus:outline-none"
              onClick={() => dispatch(increaseQty(id))}
            >
              +
            </button>
          </div>
        </div>
      </div>
      {/* Right Section: Price + Delete */}
      <div className="flex flex-col items-center gap-2 px-3">
        <span className="text-lg font-semibold text-green-500">Rs{price}/-</span>
        <RiDeleteBin6Line
          className="text-2xl text-red-700 cursor-pointer"
          onClick={() => dispatch(removeItem(id))}
        />
      </div>
    </div>
  );
}


export default Card2;
