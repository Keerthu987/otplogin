import React, { useState } from 'react'
import OTPInput from './OTPInput'

const Phone = () => {
  const [phoneNum,setPhoneNum]=useState("")
  const [showOtpInput,setShowOtpInput]=useState(false)
  

  const handlePhoneNumber=(e)=>{
    setPhoneNum(e.target.value);
  }

  const handlePhoneSubmit =(e)=>{
    e.preventDefault();
    const regex= /[^0-9]/g;
    if(phoneNum.length<10 || regex.test(phoneNum)){
      alert("Invalid Phone Number");
      return;
    }
    setShowOtpInput(true)
  }


  const otpSubmit =(otp)=>{
    console.log("Login Successful",otp)
  }
  return (
    <div>
      {
        !showOtpInput ?(
<form onSubmit={handlePhoneSubmit}>
  <input type='text' value={phoneNum}  onChange={handlePhoneNumber} placeholder='Enter Phone Number'/>
<button type='submit'>Submit</button>
</form>
        ):(
          <>
         <p>Enter OTP sent to {phoneNum}</p>
         <OTPInput length={4} otpSubmit={otpSubmit}/>
        </>
        )
      }
    </div>
  )
}

export default Phone
