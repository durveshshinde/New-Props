import React, { useEffect } from 'react'

const Child = ({sendButtonMsg , sendNormalMsg}) => {
  
    useEffect(() => {

        sendNormalMsg("Normal Msg from child ...")
    },[])
   

  return (
    <div>
      
    <button onClick={ () => sendButtonMsg("Msg From Child..")}> Send Msg to Parent </button>


    </div>
  )
}

export default Child
