import Teashirt from "../assets/Teashirt.png"
import shoes from "../assets/shoes.png"
import laptop from "../assets/laptop.png"
import watches from "../assets/watch.png"
const Categories = () => {
  return (
    <section className="py-16 px-8 bg-gray-50">
      {/* Heading */}
      <div className="text-center py-11">
        <span className="text-blue-600 font-semibold uppercase tracking-wider border p-2 rounded-2xl shadow-md">
          Shop By Category
        </span>

        <h2 className="text-4xl font-bold mt-5">
          Browse Top Categories
        </h2>

        <p className="text-gray-500 mt-3 p-4">
          Find everything you need from our top product categories.
        </p>
      </div>

      {/* Categories */}
      <div className="grid grid-cols-4 gap-8">

        <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer">
           <div>
              <img src={Teashirt} alt="" />
            </div>
          <h3 className="text-xl font-semibold mt-4">Fashion</h3>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer">
            <div>
               <img src={shoes} alt="" />
            </div>
          <h3 className="text-xl font-semibold mt-4">Shoes</h3>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer">
           <div>
              <img src={laptop} alt="" />
            </div>
          <h3 className="text-xl font-semibold mt-4">Electronics</h3>
        </div>

        <div className="bg-white rounded-xl shadow-md p-8 text-center hover:shadow-xl hover:-translate-y-2 transition duration-300 cursor-pointer">
          <div className="flex justify-center">
            <img src={watches} alt=""  className="w-50 h-50 object-contain"/>
          </div>
          <h3 className="text-xl font-semibold">Watches</h3>
        </div>

      </div>
    </section>  
  );
};

export default Categories;