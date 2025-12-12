import { useState } from "react"

export default function Adduser(){

    const [user, setUser] =useState({
        email:"",
        password:""
    })

    const [errors, setError] =useState({
        emailError:"",
        passwordError:""
    })

    const handleChange=(ev)=>{
        if (ev.target.name=="email") {
            setUser({...user,email:ev.target.value})
        }else if(ev.target.name=="password"){
            setUser({...user, password:ev.target.value})
        }

        if (ev.target.name=="email") {
            setError({...errors, emailError:ev.target.value== 0 ?"email is required":ev.target.value.includes("@")==false?"email is invalid":""})
        }else if(ev.target.name=="password"){
            setError({errors, passwordError:ev.target.value== 0 ?"password is required":ev.target.value.length <6 ?"password is short":""})
        }
    }

    return(
        <>
            <form>
                <div className="form-group">
                    <label htmlFor="exampleInputEmail1">Email address</label>
                    <input type="email" className={`form-control ${errors.emailError? 'border-danger':''}`} id="exampleInputEmail1" aria-describedby="emailHelp" placeholder="Enter email"
                    name="email" value={user.email} onChange={(e)=>{handleChange(e)}}/>
                    <small id="emailHelp" className="text-danger">{errors.emailError}</small>
                </div>
                <div className="form-group">
                    <label htmlFor="exampleInputPassword1">Password</label>
                    <input type="password" className={`form-control ${errors.passwordError? 'border-danger':''}`} id="exampleInputPassword1" placeholder="Password"
                    name="password" value={user.password} onChange={(e)=>{handleChange(e)}}/>
                    <small id="emailHelp" className="text-danger">{errors.passwordError}</small>
                </div>
                <div className="form-check">
                    <input type="checkbox" className="form-check-input" id="exampleCheck1"/>
                    <label className="form-check-label" htmlFor="exampleCheck1">Check me out</label>
                </div>
                <button type="submit" className="btn btn-primary">Submit</button>
            </form>
        </>
    )
}
