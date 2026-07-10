import onlineShopping from "../assets/computeronline.png"  

const Hero = () => {
  return (
    <>
      <section className="h-full flex items-center gap-1 justify-between px-8">

      {/* Left Side */}
      <div className="w-1/2">
        <h1 className="text-5xl font-bold leading-tight">
          Welcome To <br />
          <span className="text-blue-600">Shop </span>
             Ease
        </h1>

        <h2 className="text-2xl text-blue-600 font-semibold mt-4">
          Discover Amazing Deals
        </h2>

        <p className="text-gray-600 mt-4 leading-7">
          Explore the latest fashion, electronics, and accessories at the best
          prices. Shop with confidence and enjoy fast delivery.
        </p>

        <div className="flex gap-4 mt-6">
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition">
            Shop Now
          </button>

          <button className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-3 rounded-lg transition">
            Explore Products
          </button>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-1/2 h-full flex justify-end items-center mt-4">
        <img
          src={onlineShopping}
          alt="Shopping"
          className="h-[80%] object-contain"
        />
      </div>
    </section>
    </>
  )
}

export default Hero