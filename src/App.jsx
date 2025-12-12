import React, { useState } from 'react'
import './App.css'
import Mynavbar from './navbar/nav.jsx'
import Usersfun from './users/usersfun.jsx'
import Adduser from './users/adduser.jsx'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from './home/home.jsx'
import { Contact } from './contact/Contact.jsx'
import { About } from './about/about.jsx'
import { ProductDetails } from './products/productDetails.jsx'
import { Product } from './products/product.jsx'
 

class APP extends React.Component {
  constructor(){
    super()
      this.state = {
      nam: "mohamed"
    }
  }

  render(){
    return (
      <>
        <Router>
        <Mynavbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/about" element={<About />} />
            <Route path="/login" element={<Adduser/>} />
            <Route path="/me" element={<Usersfun/> } />
            <Route path="/product" element={<Product/> } />
            <Route path="/product/:id" element={<ProductDetails/> } />
          </Routes>
      </Router>
          {/* <h1>hello {this.state.nam}</h1>
          <button onClick={()=>{this.setState({nam:"ahmed"})}}>
            change name
          </button> */}
          {/* <Users/> */}
          {/* <Adduser/> */}
          {/* <Usersfun/> */}
      </>
      )
  }
}


export default APP
