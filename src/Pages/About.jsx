import aboutImage from "../assets/about.png";
import aboutcar from "../assets/car.png"
import debitcard from "../assets/debitcard.png";
import quality from "../assets/quality.png";
import returnQuality from "../assets/return.png";
const About = () => {
  return (
    <section className="max-w-7xl mx-auto px-8 py-12">

      {/* Heading */}
      <div className="text-center">
        <h1 className="text-4xl font-bold">About ShopEase</h1>
        <p className="text-gray-500 mt-3">
          Your trusted online shopping partner.
        </p>
      </div>

      {/* About Section */}
      <div className="grid grid-cols-2 gap-10 items-center mt-12">

        {/* Left Side */}
        <div>
          <img
            src={aboutImage}
            alt="About ShopEase"
            className="w-full rounded-xl"
          />
        </div>

        {/* Right Side */}
        <div>
          <h2 className="text-3xl font-bold mb-4">Who We Are</h2>

          <p className="text-gray-600 leading-7">
            ShopEase is an online shopping platform where you can find
            high-quality fashion, electronics, shoes, watches, and many
            more products at affordable prices. Our mission is to provide
            the best shopping experience with fast delivery and secure
            payments.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-8">

            <div className="bg-white shadow-md rounded-lg p-5 text-center">
              <img src={aboutcar} alt="" />
              <h3 className="font-semibold mt-2">Fast Delivery</h3>
            </div>

            <div className="bg-white shadow-md rounded-lg p-5 text-center flex flex-col justify-center items-center">
              <img src={debitcard} alt="" className="h-35 w-50 object-contain " />
              <h3 className="font-semibold mt-2">Secure Payment</h3>
            </div>

            <div className="bg-white shadow-md rounded-lg p-5 text-center flex flex-col justify-center items-center">
              <img src={quality} alt="" className="w-40 h-40 object-contain"/>
              <h3 className="font-semibold mt-2">Premium Quality</h3>
            </div>

            <div className="bg-white shadow-md rounded-lg p-5 text-center flex flex-col justify-center items-center">
              <img src={returnQuality} alt="" className="w-40 h-40 object-contain"/>
              <h3 className="font-semibold mt-2">Easy Returns</h3>
            </div>

          </div>
        </div>

      </div>

    </section>
  );
};

export default About;