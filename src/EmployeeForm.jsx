import React, { useState } from 'react'

const EmployeeForm = ({sendEmp}) => {

  let [empname , setEmpName] = useState("")

  return (
    <div>

        Emp Name : <input type='text' onChange={(e) => setEmpName(e.target.value)}/>

     <button onClick={() => sendEmp(empname)}>Send Employee</button>
      
    </div>
  )
}

export default EmployeeForm
