import React from "react";
import { Person, Student, Teacher } from "./Person";
import "./App.css";

function App() {
  // Creating class objects (instances)
  const people = [
    new Person("Ravi", 30),
    new Student("Anita", 20, "Computer Science"),
    new Teacher("Dr. Sharma", 45, "Mathematics")
  ];

  return (
    <div className="app">
      <h1>Person - Student - Teacher Hierarchy</h1>

      <div className="card-container">
        {people.map((p, index) => (
          <div className="card" key={index}>
            <h2>{p.name}</h2>
            <p>Age: {p.age}</p>

            {p.course && <p>Course: {p.course}</p>}
            {p.subject && <p>Subject: {p.subject}</p>}

            <p className="role">{p.getRole()}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
