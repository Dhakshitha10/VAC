import React from 'react'
import { useNavigate,useParams } from 'react-router-dom'
const ProductsDetails = () => {
    const Products=[
        {id:1,name:"laptop",
            deatils:"this is laptop"},
            {id:2,name:"phone",
            deatils:"this is phone"},
            {id:3,name :"watch",
            deatils:"this is watch"
            }
    ]
    const {id}=useParams();
    // const products=products.find((p)=>p.id===Number(id))
    const navigate=useNavigate()
    const product=products.find((p)=>p.id===Number(id))
  return (
    <div>
    <h1>ProductsDetails</h1>
    <h3>Product Name:{products.name}</h3>
    <h4>products deatils:{products.deatils}</h4>
    <button onClick={()=>navigate(-1)}>Back</button>
    </div>
  )
}

export default ProductsDetails