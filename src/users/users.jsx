import React from "react";


export default class Users extends React.Component{
    constructor(){
        super()
        this.state={
            users:[
                {id:1, name:"mohamed", age:30, isAdmin:true},
                {id:2, name:"ahmed", age:26, isAdmin:true},
                {id:3, name:"eslam", age:22, isAdmin:false}
            ]
        }
    }


    render(){
        return(
            <>
            {/* <ul>
                {this.state.users.map((user)=>{
                    if (user.isAdmin) {
                        return <li>{user.name}</li>
                    }
                })}
            </ul> */}

            
            </>
        )
    }
}