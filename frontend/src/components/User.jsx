import React from 'react'

const User = ({name,age,skills}) => {
  return (
    <div>
        <h3>i am {name} and {age}years old</h3>
    { <ol>
        {skills.map((s)=>(
            <li>{s}</li>
        ))}
</ol>   }
    </div>
  )
}

export default User