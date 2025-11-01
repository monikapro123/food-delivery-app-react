import React, { useContext } from 'react';
import Nav from '../components/nav';
import { food_items } from '../food';
import Card from '../components/foodcard';
import categories from '../category';
import { DataContext } from '../context/usecontext';
import { MdOutlineClose } from "react-icons/md";
import Card2 from '../components/card2';
import { useSelector,useDispatch } from 'react-redux'
import { clearCart } from '../redux/cartSlice';
import { ToastContainer, toast } from 'react-toastify';

function Home() {
  // Correct context destructure
  const { cate, setCate, input, showCart, setShowCart } = useContext(DataContext);

  function handleCate(categoryList) {
    console.log('Clicked category:', categoryList);
    if (categoryList === "All") {
      setCate(food_items);
    } else {
      const newList = food_items.filter(
        (item) => item.food_category.toLowerCase() === categoryList.toLowerCase()
      );
      setCate(newList);
    }
  }

  let items = useSelector((state) => state.cart);
  let subtotal = items.reduce((acc, item) => acc + item.price * item.qty, 0);
  let tax = subtotal * 0.18;
  let total = Math.round(subtotal + tax);
  let dispatch=useDispatch();

  const notify = () => toast("Order placed successfully");
  function handlePlaceOrder(){
    if(items.length===0){
      toast.error('No items in cart');
      return;
    }
    else{
      notify();
      setShowCart(false);
      dispatch(clearCart());
    }
    
  }
  return (
    <div>
      <Nav />
      {!input ? (
        <>
          <div className="flex flex-wrap justify-center items-center gap-10">
            {categories.map((item) => (
              <div
                key={item.name}
                onClick={() => handleCate(item.name)}
                className="bg-white transition-all cursor-pointer duration-100 hover:bg-green-100 ease-in-out p-9 w-[140px] h-[150px] flex flex-col justify-center items-center shadow-xl rounded-lg"
              >
                <div>{item.image}</div>
                <div className="text-[20px] font-semibold text-gray-500 mt-4">{item.name}</div>
              </div>
            ))}
          </div>
          <Card category={cate} />
        </>
      ) : (
        <Card category={cate} />
      )}

      {/* Sidebar Cart */}
      <div className={`fixed w-full md:w-[600px] h-full top-0 right-0 bg-white flex-col  px-6 pt-5 transition-transform duration-300 ${showCart ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className='flex justify-between'><span className="text-green-500 text-xl font-semibold">orders</span>
          <MdOutlineClose
            className="text-green-500 w-[30px] h-[30px] cursor-pointer"
            onClick={() => setShowCart(false)}
          />
        </div>

        {items.map((item) => (
          <Card2
            key={item.id}
            name={item.food_name}    // ya item.name, depending on your cart slice
            id={item.id}
            price={item.price}
            image={item.food_image}  // ya item.image, depending on your cart slice
            qty={item.qty}
          />
        ))}

        <div className="border-t-2 border-gray-400 mt-5 P-4 gap-4 border-b-2 ">

          <div className="flex-col justify-between">
            <div className="flex justify-between">
              <span className="text-gray-500">Subtotal</span>
              <span className="text-green-500">Rs {subtotal} /-</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Tax</span>
              <span className="text-green-500">Rs {tax} /-</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-500">Total</span>
              <span className="text-green-500">Rs {total} /-</span>
            </div>

            
          </div>
        </div>
        <button className="bg-green-500 mt-8 text-white px-4 py-2 rounded-md text-center" onClick={handlePlaceOrder}>Place Order</button>
        
      </div>
      <ToastContainer />
    </div>
  );
}

export default Home;
