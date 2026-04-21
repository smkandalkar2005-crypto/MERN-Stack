import { useState } from "react";
import axios from "axios";

function EditStudent({ id }) {
  const [data, setData] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const updateStudent = async () => {
    await axios.put(`http://localhost:3000/student/update/${id}`, data);
    alert("Updated");
  };

  return (
    <div>
      <input name="name" placeholder="New Name" onChange={handleChange} />
      <input name="email" placeholder="New Email" onChange={handleChange} />
      <input name="course" placeholder="New Course" onChange={handleChange} />
      <button onClick={updateStudent}>Update</button>
    </div>
  );
}

export default EditStudent;