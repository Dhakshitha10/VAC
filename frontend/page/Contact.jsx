import React, { useContext } from 'react'
// import React, { useContext } from '../App'
import { userContext } from '../src/App'
const Contact = () => {
  const name=useContext(userContext)
  return (
    <div>
      <h1>{name} from useContext</h1>
    </div>
  )
}

export default Contact