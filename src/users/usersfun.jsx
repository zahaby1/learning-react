import { useState } from "react";

export default function Usersfun(){
    const [users,setUser]=useState([
                {id:1, name:"mohamed", age:30, isAdmin:true},
                {id:2, name:"ahmed", age:26, isAdmin:true},
                {id:3, name:"eslam", age:22, isAdmin:false}
    ])

    const [isAuth, setisAuth]=useState(false)
    const handdelChange=()=>{
        setisAuth(!isAuth)
    }

    return(
        <>
            <ul>
                {(isAuth)? (users.map((user)=>{
                        if (user.isAdmin) {
                            return <li key={user.id}>{user.name}</li>
                        }
                })): <h1>you are not authorized</h1>}
            </ul>
            <button className="btn btn-danger" onClick={()=>handdelChange()}>toggle</button>
        </>
    )
}