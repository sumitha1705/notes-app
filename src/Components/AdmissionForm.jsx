import React, { useState } from "react";
import './Admission.css';

export default function Admission() {
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [course, setCourse] = useState('');

  function handleSubmit(event) {
    event.preventDefault();
    alert(`Form submitted successfully:
Name: ${name}
Age: ${age}
DOB: ${dob}
Phone: ${phone}
Course: ${course}`);
  }

  function Handlename(event) {
    setName(event.target.value);
  }

  function Handleage(event) {
    setAge(event.target.value);
  }

  function Handledob(event) {
    setDob(event.target.value);
  }

  function HandlePhone(event) {
    setPhone(event.target.value);
  }

  function HandleCourse(event) {
    setCourse(event.target.value);
  }

  return (
    <div className="main">
      <center>
        <h1>ADMISSION FORM</h1>
        <form onSubmit={handleSubmit} className="container">
          <input type="text" value={name} onChange={Handlename} placeholder="Name" /><br/>
          <input type="number" value={age} onChange={Handleage} placeholder="Age" /><br/>
          <input type="date" value={dob} onChange={Handledob} placeholder="D-O-B" /><br/>
          <input type="tel" value={phone} onChange={HandlePhone} placeholder="Phone Number" /><br/>
          <input type="text" value={course} onChange={HandleCourse} placeholder="Course" /><br/>
          <button type="submit" className="but">Submit</button>
        </form>
      </center>
    </div>
  );
}
