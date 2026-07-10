import { createRoot } from 'react-dom/client'
import './main.css'
import Home from './Pages/Home'
import About from './Pages/About'
import  Cart from"./Pages/Cart"
import NotFound from "./Pages/NotFound"
import Products from "./Pages/Products"
import {createBrowserRouter, RouterProvider} from 'react-router'
import App from './App'
import ProductDetails from './Pages/ProductDetails'
const router = createBrowserRouter([
  {
    path: "/",
    element:<App />,
    children:[
    {
     index:true,
    element:<Home/>
  },
  {
    path:"about",
    element:<About />
  },
  {
    path:"cart",
    element:<Cart/>
  },
  {
    path: "abc",
    element: <NotFound/>
  },
  {
    path: "products",
    element: <Products/>
  },
    {
      path:"products/:id",
      element: <ProductDetails />
    }
    ]
  },
])

createRoot(document.getElementById('root')).render(
  <RouterProvider router={router} />
)
