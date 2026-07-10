import { FaShoppingCart } from "react-icons/fa";
import products from "../data/products";
const FeaturedProducts = () => {
  return (
    <>
     <section className="py-16 px-8 bg-gray-50" >
        
        <h1 className="text-blue-400 font-semibold tracking-wider uppercase text-4xl text-center ">
            Featured Products
          </h1>


        <h2 className="text-3xl text-center font-bold mt-3">
          Our Best Selling Products
          </h2>

          <p className="text-gray-500 mt-3 text-center">
            Browse our most popular products, loved by thousands of happy customers.
          </p>
         
         {/* card */}
         <div className="grid grid-cols-4 gap-8 mt-5">
          
           {/* card  */}

           {
           products.slice(0,4).map((product)=>(
           
           <div 
              className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl 
              hover:-translate-y-2 transition duration-300 cursor-pointer"
                 key={product.id}>
                <img src={product.image} alt="" className="w-40 h-40 object-contain"/>
                <h3 className="font-semibold">{product.name}</h3>
                <p className="mt-2 text-blue-400 font-semibold text-xl">{product.price}</p>
                <p>{"⭐".repeat(product.rating)}</p>
                <button 
                     className="
                         bg-blue-600 text-white font-semibold w-full py-2 mt-3 rounded-lg
                         tracking-wide shadow-md hover:bg-blue-700 hover:scale-105 transition-all duration-300
                         flex justify-center items-center gap-2
                     "> 
                      <FaShoppingCart className="text-sm" />
                      <span>Add to Cart</span>
                </button>
            </div>
           ))}
              
          
         </div>
          


     </section>
    </>
  )
}

export default FeaturedProducts