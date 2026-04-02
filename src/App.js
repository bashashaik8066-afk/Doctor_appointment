import Main from './components/Main/index.js'
import './App.css';
import { useState } from 'react';
import {v4 as uuid} from "uuid";



function App() {

  const [title,setTitle] = useState("")
  const [date,setDate] = useState("")
  const [details,setDetails] = useState([])

  const addAppointments=(e)=>{
    e.preventDefault();
    const newAppt ={
      id : uuid(),
      title,
      date
    };
    setDetails(prev=>[...prev,newAppt])
  setTitle('')
  setDate("")
  }



  return (
    <>
    <div className="App">
      <h2>Add Appointment</h2>
      <div>
        <form onSubmit={addAppointments}>
        <label> TITLE</label>
        <input type="text" placeholder='Title' value={title} onChange={(e)=>setTitle(e.target.value)} />
        <label>DATE</label>
        <input type="date" value={date} onChange ={(e)=>setDate(e.target.value)}/>
        <button type='submit'>Add</button>
        </form>
        <hr />
      </div>
    </div>
    {details.map(list =>(
    <Main key={list.id}
    client={list} />)
)}
    </>
  );
}

export default App;