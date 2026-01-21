import { useActionState, useState } from 'react'
import './Bmicalculater.css'

export default function Bmi()
{
    const[weight,setWeight]=useState("");
    const [height,setHeight]=useState("");
    const[bmi,setBmi]=useState(null);
    const[bmistatus,setbmistatus]=useState("");
    const[errormsg,seterrormsg]=useState("")

const calculatebmi=()=>{
if(height && weight)
{
    const heightinmeters=  Number (height)/100;
    const bmivalue=  Number (weight) /(heightinmeters*heightinmeters)

    setBmi(bmivalue.toFixed(2))
if(bmivalue<18.5)
{
    setbmistatus("underWeight")
}
else if(bmivalue>=18.5 && bmivalue<24.9)
{
    setbmistatus("NormalWeight")
}
else if (bmivalue>=25 && bmivalue< 29.9)
{
setbmistatus("overWieght")
}
else{
    setbmistatus("obese")
}
seterrormsg("")
}
else{
    setBmi(null)
    setbmistatus("")
    seterrormsg("plese enter  the numaric value for height and weight")
}
}

const clearall=()=>{

setHeight("")
setWeight("")
 setBmi(null)
setbmistatus("")

}


    return(
        <div className="bmi-calculater">
            <div className="box"></div>
            <div className="data">
                <h1>BMI CALCULATER</h1>
                {errormsg && <p className='error'> {errormsg}</p>}
                <div className="input-container">
                    <label htmlFor="height" >height(cm):</label>
                <input type="text" id="height" placeholder='enter your height'  value={height}onChange={(e)=>{setHeight(e.target.value)}} />
                </div>

                 <div className="input-container">
                    <label htmlFor="weight" >weight(kg):</label>
                <input type="text" id="weight" placeholder='enter your weight'  value={weight} onChange={(e)=>{setWeight(e.target.value)}}/>
                </div>
                <button  onClick={calculatebmi}>calculate bmi</button>
                <button  onClick={clearall}>Clear</button>
              {bmi !==null &&(
                  <div className="result">
                    <p>your bmi is :{bmi}</p>
                     <p>status :{bmistatus}</p>
                </div>
              )}
            </div>

        </div>
    )
}