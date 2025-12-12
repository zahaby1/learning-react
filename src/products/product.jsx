import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
// import axios from "axios";
import { useSelector } from "react-redux";
import axiosInstance from "../axiosConfiguration/axiosinstance";

export const Product=(props)=>{

    const navigate=useNavigate()
    // console.log(props);
    // const {id}=useParams()
    // console.log(id);
    const [products,setProducts]=useState([])

    useEffect(()=>{
        axiosInstance.get("products").then((res)=>{
            console.log("data loaded",res.data);
            setProducts(res.data)
        }).catch(()=>{
            console.log("error");
        })
    },[])

    const loader=useSelector((state)=> state.loader.isLoading)

    return(
        <>
        {/* <h1>from products</h1> */}
        <div className="row">
            {
                loader && <div className=" d-flex">
                    <div className="spinner-border" role="status"></div>
                </div>
            }
            {products.map((product)=>{
                return(
                    <div className="col-sm-6" key={product.id}>
                        <div className="card">
                        <div className="card-body">
                            <h5 className="card-title">{product.title}</h5>
                            <p className="card-text">{product.description} </p>
                            <img src={product.image} alt="photo" />
                            {/* <a href="#" className="btn btn-primary">Go somewhere</a> */}
                        <button className="btn btn-primary" onClick={()=>{navigate(`/product/${product.id}`)}}>product details</button>
                        </div>
                        </div>
                    </div>
                )
            })}
            
            </div>
        </>
    )
}
