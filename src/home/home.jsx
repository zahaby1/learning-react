
import React from "react"
import { useDispatch, useSelector } from "react-redux"


export const Home=()=>{
    const language= useSelector((state)=> state.language.lang)
    const dispatch= useDispatch()
    const handelLanguage=()=>{
        dispatch({type:"changeLanguage", payload: language==="ar" ? "en":"ar"})
    }

    return(
        <>
        <h1>from home</h1>
        <p>language= {language}</p>
        <button className=" btn btn-primary" onClick={()=>{handelLanguage()}}>change Language</button>
        </>
    )
}
