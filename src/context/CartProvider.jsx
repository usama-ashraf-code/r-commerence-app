import { useEffect, useState } from "react";
import CartContext from "./CartContext";


    const CartProvider =({children})=>{
        const [cart, setCart] = useState(() => {
        const data = localStorage.getItem("cart");

        return data ? JSON.parse(data) : [];
    });


        useEffect(() => {
        localStorage.setItem("cart", JSON.stringify(cart));
    }, [cart]);

    

        const addtocart = (product)=>{
            
          const existingproduct = cart.find((item)=> item.id === product.id)
   
          if(existingproduct){
            setCart(
                cart.map((item)=>{
                    if(item.id === product.id){
                        return{
                           ...item , 
                             quantity:item.quantity +1
                    }
                        
                    }
                    else {
                        return item
                    }  
                })
            )
    }
        else {
            setCart([...cart,{ 
                ...product,
                quantity:1
            }
        ])
        }
        
        }
        function increaseQuantity (id){
                setCart(
                cart.map((item)=>{
                    if(item.id === id){
                        return{
                           ...item , 
                             quantity:item.quantity +1
                    }
                        
                    }
                    else {
                        return item;
                    }  
                })
            )
        }
            
        function decreaseQuantity(id){

            const product = cart.find((item) => item.id === id);
            if (product.quantity === 1) {
                 setCart(
                     cart.filter((item) => item.id !== id)
                 )
            }
              else {
               setCart(
                   cart.map((item)=>{
                       if(item.id === id){
                          if(item.quantity >1){
                            return {
                                ...item,
                                 quantity:item.quantity -1
                            }
                        }
                    }
                    return item
                        })
                    );
              }
              
        }
        
    
        return (
            <CartContext.Provider value={{cart, 
                                          setCart, 
                                          addtocart ,
                                          increaseQuantity,
                                          decreaseQuantity}}>
                {children}
            </CartContext.Provider>
        )
    }
    export default CartProvider;