import './App.css'
import ProductCard from './components/ProductCard';


function App() {
  // Product list
  const Products = [
    { id: 1, name: "iPhone 14", price: 100.00, instock: true, image: "/phone.jpg" },
    { id: 2, name: "Laptop Charger", price: 98.00, instock: true, image: "/charger.jpg" },
    { id: 3, name: "Laptop", price: 50.00, instock: false, image: "/laptop.jpg" },
  ];

  return (
    <>
      <div className='galleryItems'>
        <h1>Product Gallery</h1>
        {/* ✅ Pass each product as a prop */}
        {Products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </>
  )
}

export default App
