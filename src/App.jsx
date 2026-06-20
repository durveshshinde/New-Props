
import { useState } from 'react'
import './App.css'
import Child from './Child'
import Difference from './Difference'
import Greet from './Greet'
import Multiply from './Multiply'
import Sum from './Sum'
import EmployeeForm from './EmployeeForm'
import ShowEmployee from './ShowEmployee'

function App() {
  
 let name = "Durvesh";

 let [buttonmsg , setButtonMsg ] = useState(" ")
 let [normalmsg , setNormalMsg ] = useState(" ")

 const acceptButtonMsg = (abc) => {

  setButtonMsg(abc)
 }

 const acceptNormalMsg = (xyz) => {

   setNormalMsg(xyz)
 }

 let [emp , setEmp] = useState(" ")

 const acceptEmp = (e) => {

  setEmp(e)
 }

  return (
    <>
     <center>
       
       <h1>Welcome to my Props App </h1>

     <Greet nm={name} />
     <Sum a={10} b={50}  />
     <Multiply x={2} y={3} z={3} />
     <Difference p={20} q={15} />


     <Child sendButtonMsg={acceptButtonMsg} sendNormalMsg={acceptNormalMsg}/>
     <h1> Button wala Msg From Child = {buttonmsg}</h1>
      <h1> Normal wala Msg From Child = {normalmsg}</h1>
       
       <EmployeeForm sendEmp={acceptEmp} />
       <ShowEmployee data={emp}/>

     </center>
    </>
  )
}

export default App
