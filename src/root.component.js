import { useEffect, useState } from "react"
import "./root.css"

export default function Root(props) {

  const [products, setProducts] = useState([])
  const [search, setSearch] = useState("")

    useEffect(()=>{
      const fetchProducts = ()=>{
        fetch("https://fakestoreapi.com/products")
        .then(response=>{
          return response.json()
        }).then(result=>{
          console.log(result);
          setProducts(result)
        })
      }

      fetchProducts()
    },[])

      const filteredProducts = products.filter((product)=>{
        return product.title.toLowerCase().includes(search.toLowerCase()) ||
        product.price.toString().includes(search.toString())
      })

  return (
    <>
      <input className="srch" placeholder="Search products..." onChange={(e)=>setSearch(e.target.value)} value={search}/>

      <div className="products-container">
       {filteredProducts.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.title} />
            <h3>{product.title}</h3>
            <p className="price">{product.price}</p>
           <p className="rating">⭐ {product.rating.rate}</p>
        </div>
      ))}
      </div>
    </>
  )
}
