import { useEffect, useState } from "react";
import axios from "axios";

function ViewStudents() {
  const [students, setStudents] = useState([]);
  const [editId, setEditId] = useState(null);
  const [updatedData, setUpdatedData] = useState({
    name: "",
    email: "",
    course: ""
  });

  const fetchStudents = async () => {
    const res = await axios.get("http://localhost:3000/student/view");
    setStudents(res.data);
  };

  const deleteStudent = async (id) => {
    await axios.delete(`http://localhost:3000/student/delete/${id}`);
    fetchStudents();
  };

  const startEdit = (student) => {
    setEditId(student._id);
    setUpdatedData(student);
  };

  const handleChange = (e) => {
    setUpdatedData({ ...updatedData, [e.target.name]: e.target.value });
  };

  const updateStudent = async () => {
    await axios.put(
      `http://localhost:3000/student/update/${editId}`,
      updatedData
    );
    setEditId(null);
    fetchStudents();
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  return (
    <div>
      <h2>Student List</h2>

      {students.map((s) => (
        <div key={s._id}>
          {editId === s._id ? (
            <>
              <input name="name" value={updatedData.name} onChange={handleChange} />
              <input name="email" value={updatedData.email} onChange={handleChange} />
              <input name="course" value={updatedData.course} onChange={handleChange} />
              <button onClick={updateStudent}>Save</button>
            </>
          ) : (
            <>
              {s.name} | {s.email} | {s.course}
              <button onClick={() => startEdit(s)}>Edit</button>
              <button onClick={() => deleteStudent(s._id)}>Delete</button>
            </>
          )}
        </div>
      ))}
    </div>
  );
}

export default ViewStudents;