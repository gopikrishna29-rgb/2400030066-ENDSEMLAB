import React, { useState } from "react";

function Studentname() {
  const students = [
    // Page 1
    "gopi", "krishna", "satish", "akhil", "mani",
    "revath", "nihhar", "satvik", "srirrop", "akira",
    // Page 2
    "Rahul", "rakesh", "govidh", "shiva", "ravi",
    "arjun", "vishal", "koushik", "akash", "aravidh"
  ];

  const [currentPage, setCurrentPage] = useState(1);
  const studentsPerPage = 10;

  const indexOfLastStudent = currentPage * studentsPerPage;
  const indexOfFirstStudent = indexOfLastStudent - studentsPerPage;
  const currentStudents = students.slice(indexOfFirstStudent, indexOfLastStudent);

  const nextPage = () => {
    if (currentPage < Math.ceil(students.length / studentsPerPage)) {
      setCurrentPage(currentPage + 1);
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Student List (Page {currentPage})</h2>
      <table border="1" cellPadding="10" style={{ borderCollapse: "collapse", width: "50%" }}>
        <thead>
          <tr>
            <th>Roll No</th>
            <th>Name</th>
          </tr>
        </thead>
        <tbody>
          {currentStudents.map((student, index) => (
            <tr key={index}>
              <td>{indexOfFirstStudent + index + 1}</td>
              <td>{student}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div style={{ marginTop: "15px" }}>
        <button onClick={prevPage} disabled={currentPage === 1}>
          Previous
        </button>
        <span style={{ margin: "0 15px" }}>Page {currentPage}</span>
        <button
          onClick={nextPage}
          disabled={currentPage === Math.ceil(students.length / studentsPerPage)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Studentname;