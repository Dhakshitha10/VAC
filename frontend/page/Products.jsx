import React from 'react'
import { Link } from 'react-router-dom'

const Products = () => {
     const Products=[
        {id:1,name:"laptop",
            deatils:"this is laptop"},
            {id:2,name:"phone",
            deatils:"this is phone"},
            {id:3,name :"watch",
            deatils:"this is watch"}
    ]
  return (
    <div>
        <h1>products</h1>
        <ul>
            {Products.map((p)=>(
                <li>
                    <Link to={`/products/${p.id}`}>
                    {p.name}
                    </Link>
                </li>
            ))}
        </ul>
    </div>
        )
}
export default Products