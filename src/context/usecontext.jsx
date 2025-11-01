import { createContext, useState } from "react";
import { food_items } from "../food";

// Create the context
export const DataContext = createContext();

function UseContext({ children }) {
  const [input, setInput] = useState("");
  const [cate,setCate]=useState(food_items);
   const [showCart,setShowCart]=useState(false);

  let content = {
    input,
    setInput,
    cate,
    setCate,
    showCart,
    setShowCart
  };

  return (
    <DataContext.Provider value={content}>
      {children}
    </DataContext.Provider>
  );
}

export default UseContext;
