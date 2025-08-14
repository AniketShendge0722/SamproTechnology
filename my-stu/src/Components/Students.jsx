import React from 'react'
import Styels from './../Styles/Students.module.css'

const Students = () => {

    let [formData ,setformData] = useState(
        {
            gender:"",
            area:"",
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

        <div className={Styels.controll2}>
      
    <form action="" onSubmit={handleSubmit}>
        <h1>Form Data</h1>

            <input type="radio" name="gender" id=''  value={"Female"} checked={gender === "Male"}
            onChange={handleChange} />Male
            <br /><br />
            <input type="radio" name="gender"id='' value={"male"}  checked={gender === "Female"}
            onChange={handleChange}/>Female
            <br /><br />

            <input type="radio" name="gender"id=''value={"Others"}  checked={gender === "Others"}
            onChange={handleChange}/> Others

            <br /><br />


            <div>
                <select name="area" onChange={handleChange}>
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
  <option value="">-- Select State --</option>
  {stateList.map((state, index) => (
    <option key={index} value={state.stateVal}>
      {state.stateName}
    </option>
  ))}
  
</select>
<br /><br />
<div onChange={handleSubject}>
  <h2>Select Subjects </h2>
  <input type="checkbox" name='SQl' /> SQL <br />
  <input type="checkbox" name='JAVA' /> JAVA <br />
  <input type="checkbox" name='WEBTECH' /> WEEBTECCH  <br />
  <input type="checkbox" name='PYTHON' /> PYTHON

</div>
<br /><br />
            <button type='submit'> Submit </button>


    </form>

        </div>
    </>
  )
}
export default Students

















     
   