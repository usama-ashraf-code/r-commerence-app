import headphones from "../assets/headphones.png";
import laptop from "../assets/laptop.png";
import shoes from "../assets/shoes.png";
import watch from "../assets/watch.png";
import keyboard from "../assets/keyboard.png";
import mouse from "../assets/mouse.png";
import smartphone from "../assets/smartphone.png";
import Teashirt from "../assets/Teashirt.png";

const products = [
  {
    id: 1,
    name: "Headphones",
    price: 149.99,
    rating: 5,
    category: "Electronics",
    image: headphones,
     description:
    "Premium wireless headphones with noise cancellation, deep bass, and up to 30 hours of battery life."
  },
  {
    id: 2,
    name: "Laptop",
    price: 899.99,
    rating: 5,
    category: "Electronics",
    image: laptop,
  },
  {
    id: 3,
    name: "Shoes",
    price: 89.99,
    rating: 4,
    category: "Shoes",
    image: shoes,
    description:
  "Comfortable running shoes with lightweight design and breathable material."
  },
  {
    id: 4,
    name: "Smart Watch",
    price: 199.99,
    rating: 5,
    category: "Watches",
    image: watch,
    description:
  "Modern smartwatch with fitness tracking, heart rate monitoring, and long battery life."
  },
  {
    id: 5,
    name: "Keyboard",
    price: 79.99,
    rating: 4,
    category: "Electronics",
    image: keyboard,
    description:
    "Premium mechanical keyboard featuring RGB backlighting, tactile switches, anti-ghosting keys, and a durable aluminum design for fast and comfortable typing."
  },
  {
    id: 6,
    name: "Wireless Mouse",
    price: 39.99,
    rating: 4,
    category: "Electronics",
    image: mouse,
    description:
    "Ergonomic wireless mouse with smooth tracking, silent clicks"
  },
  {
    id: 7,
    name: "Smart Phone",
    price: 699.99,
    rating: 5,
    category: "Electronics",
    image: smartphone,
    description:
      "Powerful smartphone with a stunning AMOLED display, high-resolution camera, fast processor, long-lasting battery, and ample storage for everyday performance."
  },
  {
    id: 8,
    name: "Teashirt",
    price: 59.99,
    rating: 4,
    category: "Fashion",
    image: Teashirt,
    description:
  "Stylish and comfortable fashion wear made from high-quality fabric for everyday use."
  },
];

export default products;