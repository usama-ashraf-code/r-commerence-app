import { useContext } from "react";
import CartContext from "../context/CartContext";

const Cart = () => {
   const {cart , increaseQuantity , decreaseQuantity} = useContext(CartContext);
   
   const subtotal = cart.reduce((total ,product )=>{
                  
      return total+ (product.price * product.quantity);
      
     },0)

      const shipping = 10;
     const total = subtotal + shipping;
   
  return (
    <section className="max-w-7xl mx-auto px-8 py-10 bg-gray-50">

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-4xl font-bold">Shopping Cart</h1>
        <p className="text-gray-500 mt-2">
          Review your selected products before checkout.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-8 mt-10">

        {/* Left Side */}
        <div className="col-span-2 space-y-6">

          {/* Product Card */}
          

         {cart.map((product)=>( 
         
          <div className="flex items-center justify-between border rounded-xl shadow p-5" key={product.id}>

            <div className="flex items-center gap-5">

              <img
                src={product.image}
                alt=""
                className="w-28 h-28 object-contain"
              />

              <div>
                <h2 className="text-xl font-bold">
                    {product.name}
                </h2>

                <p className="text-gray-500">
                  {product.category}
                </p>

                <p className="text-blue-600 font-bold mt-2">
                  {product.price}
                </p>
              </div>

            </div>

            <div className="flex items-center gap-3">

              <button className="w-9 h-9 flex items-center justify-center
                                 border border-black rounded-lg
                                 font-bold text-lg
                               hover:bg-red-500 hover:border-red-500 hover:text-white
                                active:scale-95
                                transition-all duration-300"
                onClick={()=> decreaseQuantity(product.id)}>
                -
              </button>

              <span className="font-semibold">
                     {product.quantity}
              </span>
 <button className="w-9 h-9 flex items-center justify-center
                    border border-black rounded-lg
                    font-bold text-lg
                  hover:bg-green-500 hover:border-green-500 hover:text-white
                     active:scale-95
                    transition-all duration-300"
                   onClick={()=> increaseQuantity(product.id)}>
                +
              </button>
             

            </div>

            </div>
         
            ))}
          
         </div>

        {/* Right Side */}

        <div className="border rounded-xl shadow p-6 h-fit">

          <h2 className="text-2xl font-bold">
            Order Summary
          </h2>

          <div className="flex justify-between mt-6">
            <span>Subtotal</span>
            <span>{subtotal.toFixed(2)}</span>
          </div>

          <div className="flex justify-between mt-3">
            <span>Shipping</span>
            <span>{shipping}</span>
          </div>

          <hr className="my-5" />

          <div className="flex justify-between font-bold text-xl">
            <span>Total</span>
            <span>{total.toFixed(2)}</span>
          </div>

          <button className="w-full mt-6 bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700">
            Proceed to Checkout
          </button>

        </div>

      </div>

    </section>
  );
};

export default Cart;