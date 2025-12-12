

import React from "react";
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link } from "react-router-dom";
// import { Link } from "react-router-dom";
export default class Mynavbar extends React.Component {
    constructor(){
        super()
    }


    render() {  
        return (
            <>
                {/* <h2>This is Navbar Component</h2>
                <Link name="home" href="#home"/>
                <Link name="about" href="#about"/>
                <Link name="contact" href="#contact"/> */}

    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar.Brand href="#home">iti</Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link to="/">Home</Link>
            <Link to="/about"className="mx-3">About us</Link>
            <Link to="/contact">contact</Link>
            <Link to="/me"className="mx-3">profile</Link>
            <Link to="/login">sign in</Link> 
            <Link to="/product" className="mx-3">products</Link> 
            <Link to="/product/:id">product details</Link> 

          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
            </>
        )
    }
}