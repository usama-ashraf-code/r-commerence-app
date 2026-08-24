import { FiSearch } from "react-icons/fi";
import { IoChevronDown } from "react-icons/io5";
import { FaShoppingCart } from "react-icons/fa";
import products from "../data/products";
import { useState } from "react";
import { Link } from "react-router";
const Products = () => {
  const [search, setSearch ] = useState("");
  const [category , setCategory] = useState("All")

    function Change (e){
       setSearch(e.target.value)
    }

    function HandleChange (e){
        setCategory(e.target.value)
    }

    const filterProducts = products.filter((item)=>{
  
       const searchMatch = 
            item.name.toLowerCase().includes(search.toLowerCase());
       
       const categoryMatch = 
       category === "All" || category == item.category;
         
                 
       return searchMatch && categoryMatch       
    })
  return (
    <>
      <section className="bg-white">
        {/* first div */}

        <div>
             <h1 className="text-4xl text-center font-bold mt-4">Our Products</h1>
             <p className="text-center text-lg p-3 text-blue-400">Find the Best Products for you</p>
         </div>

        {/* second div */}
         <div className="w-full bg-white flex justify-between items-center p-4 gap-4 rounded-lg shadow-md">
         
         <div className="relative">
            <input type="text" placeholder="Enter Products.. " value={search} onChange={Change}
              className="w-72 border border-gray-300 rounded-lg pl-4 pr-10 py-2 outline-none focus:border-blue-500" />
              <FiSearch className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xl" />
         </div>


            <div className="relative">
            <select onChange={HandleChange}
               className="
               w-72 relative border border-gray-300 rounded-lg px-4 py-2 pr-10 outline-none 
               focus:border-blue-500 appearance-none  "
               >
               <option  value={"All"}>All Categories</option>
               <option  value={"Fashion"}>Fashion</option>
               <option  value={"Shoes"}>Shoes</option>
               <option  value={"Electronics"}>Electronics</option>
               <option  value={"Watches"}>Watches</option>
             </select>

            <IoChevronDown className="absolute  right-3 top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none"/>
            </div>
        </div>

          {/* card  */}
          <div className="grid grid-cols-4 gap-8 p-8 mt-5">

                     {/* cards */}
                     {filterProducts.map((product)=> (
                         <div className="bg-white rounded-lg shadow-md p-8 hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer" key={product.id}>
                          <img src={product.image} alt="" className="w-40 h-40 object-contain ml-7"/>
                          <h3 className="font-semibold">{product.name}</h3>
                          <p className="mt-2 text-blue-400 font-semibold text-xl">{product.price}</p>
                          <p>{"⭐".repeat(product.rating)}</p>
                          <Link to={`/products/${product.id}`} 
                               className="
                                   bg-blue-600 text-white font-semibold w-full py-2 mt-3 rounded-lg
                                   tracking-wide shadow-md hover:bg-blue-700 hover:scale-105 transition-all duration-300
                                   flex justify-center items-center gap-2
                               "> 
                                <FaShoppingCart className="text-sm" />
                                
                                <span>Add to Cart</span>
                          </Link>
                      </div>
                        ))}
                        
                   </div>      
      </section>
    </>
  )
}

export default Products