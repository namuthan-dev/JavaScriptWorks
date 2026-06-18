import React from 'react'
import {useParams,useNavigate} from "react-router-dom"
import students from './students'
function Result() {
    const {regno}=useParams();
    const navigate=useNavigate();
    const student=students.find((stud)=>stud.regno==regno);
    if(!student){
       return(
        <div>
            <h1>Student Not Found !</h1>
            <button onClick={()=>navigate("/")}>Back</button>
        </div>
       ) 
    }
  return (
    <div>
      <h1>Student Result </h1>                                                              
      <h3>Name:{student.name}</h3>
      <h3>Year:{student.dept}</h3>
      <table>
        <tr border="10px"  >
            <th>Subject</th>
            <th>Marks</th>
        </tr>
        
            {student.subjects.map((sub,index)=>(
                <tr key={index}>
                    <td>{sub.name}</td>
                    <td>{sub.mark}</td>
                </tr>
            ))}
            
        
      </table>
              
      <button onClick={()=>navigate("/")}>Back to Home</button>
    </div>
  )   
}

export default Result
