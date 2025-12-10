import React, { useEffect, useState } from 'react'

const state = () => {
    const [count,setCount]=useState(0);
    useEffect(()=>{
    console.log("mounted");
  return(
    console.log("unmounted2")//cleaner function
  )
},[] )
  return (
    <div><div>
   <h1>cout:{count}</h1>
   <button onClick={()=>setCount(count+1)}
   >😍</button>
   <button onClick={()=>setCount(count-1)}
   >🙃</button>
    </div>
    </div>
  )
}

export default state