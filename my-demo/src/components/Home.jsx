import React, { useState } from 'react'
import { useNavigate } from "react-router-dom"

function Home() {
    const [regno,setRegno]=useState('');
    const[error,setError]=useState('')
    const navigate =useNavigate();
    const searchResult=()=>{
        if(regno.trim()==""){
         setError("Please Enter a regno..");
         return;
        }
        navigate(`/result/${regno}`)
    }
  return (
    <div>
      <h1>Karpagam College Of Enginnering </h1>
      <h2>Student Result Portal</h2>
    <form>
        <input type='text' placeholder=" Enter Your Regno "   onChange={(e)=>setRegno(e.target.value)} />
    </form>
     <button onClick={searchResult}>View Result</button>
     <p>{error}</p>
    </div>
  )
}

export default Home
