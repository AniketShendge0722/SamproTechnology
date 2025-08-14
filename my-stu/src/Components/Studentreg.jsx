import React, { useState } from 'react'
import Styles from './../Styles/Students.module.css'

const Controll = () => {

    let [formData ,setformData] = useState(
        {
            gender:"",
            area:"",
            name,
        }
    );
    let{gender} =formData;
   
  
    

   const handleChange = (event) => {
    setformData({
      ...formData, 
      [event.target.name]: event.target.value,
    });
  };

    let handleSubmit =(event)=>{
        event.preventDefault();
        console.log(formData);
        console.log(subject);
        
        
    }
    let stateList = [
  { stateName: "Maharashtra", stateVal: "MH" },
  { stateName: "Karnataka", stateVal: "KA" },
  { stateName: "Madhurai", stateVal: "MN" },
  { stateName: "Tamil Nadu", stateVal: "TN" },
  { stateName: "Gujarat", stateVal: "GR" }
];

let [subject,setSubject]=useState({
  SQL:false,
  JAVA:false,
  WEBTECH:false,
  PYTHON:false,
});

let handleSubject=(event)=>{
  setSubject({
    ...subject,
    [event.target.name]:event.target.checked

  });
};


  return (
    <>

        <div className={Styles.controll2}>
      
    <form action="" onSubmit={handleSubmit}>
         
             <h1> Student Information </h1>
            <label htmlFor="">Enter Student name </label> <br />
          <input type="text" name ="name" id='' placeholder=' Enter Student name here  ' value={name} onChange={handleChange} />   <br /> <br />

          <label htmlFor=""> Enter student  Address</label> <br />
          <input type="text" name='Address' placeholder='Enter Address'  /> <br /> <br />

          <label htmlFor=""> Select Gender </label><br />
          

            <input type="radio" name="gender" id=''  value={"Female"} checked={gender === "Male"}
            onChange={handleChange} />Male
            <br />
            <input type="radio" name="gender"id='' value={"male"}  checked={gender === "Female"}
            onChange={handleChange}/>Female
            <br />

            <input type="radio" name="gender"id=''value={"Others"}  checked={gender === "Others"}
            onChange={handleChange}/> Others

            <br /><br />


            <div>
                <select name="area" onChange={handleChange}>
                  <label htmlFor=""> Select City  </label><br />
                  <option value="">--Select City--</option>
                    <option value="Pune">Pune </option>
                    <option value="Mumbai">Mumbai </option>
                    <option value="Sangli"> Sangli  </option>
                    <option value="Kolhapur"> Kolhapur  </option>
                    <option value="Satara"> Satara  </option>
                </select>

            </div>
            <br />
            <select name="area" value="" onChange={handleChange}>
              <label htmlFor=""> Select State  </label><br />
  <option value="">-- Select State --</option>
  {stateList.map((state, index) => (
    <option key={index} value={state.stateVal}>
      {state.stateName}
    </option>
  ))}
  
</select>
<br /><br />
<div onChange={handleSubject}>
  <label htmlFor=""> Select Subjects  </label><br />

  {/* <h2>Select Subjects </h2> */}
  <input type="checkbox" name='SQl' /> SQL <br />
  <input type="checkbox" name='JAVA' /> JAVA <br />
  <input type="checkbox" name='WEBTECH' /> WEEBTECCH  <br />
  <input type="checkbox" name='PYTHON' /> PYTHON

</div>
<br /><br />
            <button type='submit' className={Styles.btn}> Submit </button>


    </form>

        </div>
    </>
  )
}

export default Controll
