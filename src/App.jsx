import { Outlet } from "react-router";
import Footer from "./Components/Footer";
import Header from "./Components/Header";
import CartProvider from "./context/CartProvider";


function App (){
    return (
          <>
          <CartProvider>
            <div className="min-h-screen flex flex-col">
            <Header/>
              <main className="flex-1 ">
                <Outlet/>
              </main>
            <Footer />
            </div>
          </CartProvider>
          </>
    )
}
export default App;
