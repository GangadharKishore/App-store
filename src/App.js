import { useEffect, useState } from "react"
import ProductCard from "./Product-card"
import "./App.css"

function App(){
const [products,updateProducts] = useState([])


useEffect(
       ()=>{

            getProducts()
           
       },[]
)


  async function getProducts() {
       let res =  await  fetch('https://fakestoreapi.com/products')  //await keyword will give promise result

         let productList =   await res.json();
         updateProducts(productList)

         console.log(productList)
  }

       if(products.length===0){

              return(<h1>Fetching data...</h1>)
       }

       return(
              <>
              <div className="product-list">
                    { products.map((p)=> <ProductCard key={p.id} {...p} ></ProductCard>) }

              </div>
              </>
       )
}

export default App