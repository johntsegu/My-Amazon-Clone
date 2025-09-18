import React from 'react'
import {MoonLoader} from 'react-spinners'
const Loader = () => {
  return (
    <div style={{
        display:"flex",
        alignItems:"center",
        justifyContent:"center",
        height:"50vh"
    }}>
      <MoonLoader color='#febd69' />
    </div>
  )
}

export default Loader
