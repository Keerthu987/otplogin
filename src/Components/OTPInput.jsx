import React, { useEffect, useRef, useState } from 'react'

const OTPInput = ({length=4,otpSubmit=()=>{}}) => {
  const [otp,setOtp] =useState(new Array(length).fill(""));
  const inputRefs=useRef([])

  useEffect(()=>{
       if(inputRefs.current[0]){
        inputRefs.current[0].focus()
       }
  },[])

  const handleChange=(i,e)=>{
    const value=e.target.value;
    if(isNaN(value)) return;

    const newOtp=[...otp]
    newOtp[i]=value.substring(value.length-1);
    setOtp(newOtp)

    const combinedOtp=newOtp.join("")
    if(combinedOtp.length === length) otpSubmit(combinedOtp);
    if(value && i<length-1 && inputRefs.current[i+1]){
        inputRefs.current[i+1].focus()
    }
  }

  const handleClick=(ind)=>{
    inputRefs.current[ind].setSelectionRange(1,1)
    if(ind>0 && !otp[ind-1]){
        inputRefs.current[otp.indexOf("")].focus();
    }
  }

  const handleKeyDown=(ind,e)=>{
    if(e.key==="Backspace" && !otp[ind] && ind>0 && inputRefs.current[ind-1]){
        inputRefs.current[ind-1].focus()
    }
  }
 
    return (
    <div>
      {
        otp.map((val,index)=>{
            return (
                <input
                 key={index}
                 type='text'
                 ref={(inp)=>(inputRefs.current[index]=inp)}
                 value={val}
                 onChange={(e) => handleChange(index, e)}
            onClick={() => handleClick(index)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            className="otpInput"
                />
            )
        })
      }
    </div>
  )
}

export default OTPInput
