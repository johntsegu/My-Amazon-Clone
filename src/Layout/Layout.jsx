import React from 'react'
import Header from '../Components/Header/Header'
import Footer from '../Components/Footer/Footer'

const Layout = ({children}) => {
  return (
    <>
    <div>
      <Header/>
      {children}
    </div>
    <div>
      <Footer/>
    </div>
    </>
    
  )
}

export default Layout
