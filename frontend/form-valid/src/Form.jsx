import React from 'react'
import { useState } from 'react'
import axios from 'axios'
// import { useEffect } from 'react'

const Form = () => {

    const [name, setName] = useState("")
    const [age,setAge] = useState("")
    const [email,setMail] = useState("")
    const [password,setPassword] = useState("")
    const [form,setForm] = useState(false)
    // const [data,setData] = useState("")

    // useEffect(()=>{
    //     axios.post("http://localhost:8000/get-form",{
    //         name,
    //         age,
    //         email,
    //         password
    //     })
        
    // },[])


    function submitForm(e){
        e.preventDefault()
        setForm(!form)
        try {
           const res = axios.post("http://localhost:8000/get-form",{
            name,
            age,
            email,
            password
        })
        console.log(res.data);
        alert("Form submitted successfully!");
        } catch (err) {
            console.log(err);
            alert("Error submitting form");
        }
        // setName("")
        // setAge("")
        // setMail("")
        // setPassword("")
    }
    function nameValue(e){
        setName(e.target.value)
    }
    function emailValue(e){
        setMail(e.target.value)
    }
    function ageValue(e){
        setAge(e.target.value)
    }
    function passValue(e){
        setPassword(e.target.value)
    }
  return (
    <div>
        <div style={{padding:"20px"}} className='main'>
        <form action="" onSubmit={submitForm} className='form'>

        <label htmlFor="name">Name:</label>
        <input type="text" value={name} name='name' onChange={nameValue} placeholder='enter your name' /><br />
        <label htmlFor="age">Age:</label>
        <input type="number" value={age} name='age' onChange={ageValue} placeholder='enter your age' /><br />
        <label htmlFor="email">Email:</label>
        <input type="email" value={email} name='email' onChange={emailValue} placeholder='enter your email' /> <br />
        <label htmlFor="password">Password:</label>
        <input type="password" value={password} name='password' onChange={passValue} placeholder='enter your password' />
        <button type='submit'>submit</button>
        </form>
        {
            form && <p>my name is {name},I'm {age} years old and my email id is {email}</p>
        }
    </div>
    </div>
  )
}

export default Form