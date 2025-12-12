
import axios from "axios";
import  { useEffect } from "react";
import { useState } from "react";
import { useParams } from "react-router-dom";

export const ProductDetails=()=>{
    const {id}=useParams()
    // console.log(id);
    let [pro,setProduct]=useState({})

    useEffect(()=>{
        axios.get(`https://fakestoreapi.com/products/${id}`)
        .then((res)=>{
            console.log(res.data);
            setProduct(res.data)
        })
        .catch((err)=>{console.log(err);
        }) 
    },[]) 

    return(

        <div className="row">
            <h1>from product details {id}</h1>
            <div className="col-sm-6" >
                <div className="card">
                <div className="card-body">
                    <h5 className="card-title">{pro.title}</h5>
                    <p className="card-text">{pro.description} </p>
                    <img src={pro.image} alt="photo" />
                    {/* <a href="#" className="btn btn-primary">Go somewhere</a>
                <button className="btn btn-primary" onClick={()=>{navigate(`/product/${product.id}`)}}>product details</button> */}
                </div>
                </div>
            </div>
            </div>
   
    )
}
