import { useParams } from "react-router";
import products from "../data/products";
import { useContext } from "react";
import CartContext from "../context/CartContext";


const ProductDetails = () => {
  const {addtocart} = useContext(CartContext);
   const { id }  = useParams();
      const product = products.find((product)=>product.id == id);
      const productName = product.name;
      const productrate = product.rating;
      const productImage = product.image;
      const productPrice = product.price;
      const productCategory = product.category;
      const productDescription = product.description;

  return (
    <section className="max-w-7xl mx-auto px-10 py-5 ">
      <h1 className="text-4xl font-bold text-center mb-10">
        Product Details
      </h1>

      <div className="grid grid-cols-2 gap-10">

        {/* Left */}
        <div className="border rounded-lg p-6 shadow">
          <img
            src={productImage}
            alt="product"
            className="w-full h-80 object-contain"
          />
        </div>

        {/* Right */}
        <div>
          <h2 className="text-3xl font-bold">
               {productName}
          </h2>

          <p className="text-yellow-500 mt-2">
            {"⭐".repeat(productrate)}
          </p>

          <p className="text-3xl text-blue-600 font-bold mt-3">
            {productPrice}
          </p>

          <p className="mt-4">
            <span className="font-semibold">Category:</span> {productCategory}
          </p>

          <p className="mt-6 text-gray-600">
            {productDescription}
          </p>


          <div className="flex gap-4 mt-8">
           <button
                className="
                    bg-blue-600
                    hover:bg-blue-700
                    text-white
                      font-semibold
                      px-8
                      py-3
                      rounded-xl
                      shadow-md
                      hover:shadow-xl
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      active:scale-95
                    " onClick={()=>addtocart(product)}>
                        Add to Cart
                     </button>

                  <button
                         className="
                     border-2
                   border-blue-600
                   text-blue-600
                   bg-white
                   hover:bg-blue-600
                   hover:text-white
                     font-semibold
                     px-8
                     py-3
                     rounded-xl
                     shadow-md
                     hover:shadow-xl
                     transition-all
                     duration-300
                     hover:-translate-y-1
                    active:scale-95
                    ">
                      Buy Now
                  </button>
          </div>

        </div>

      </div>
    </section>
  );
};

export default ProductDetails;