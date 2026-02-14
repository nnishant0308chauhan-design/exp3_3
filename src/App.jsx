import { Person, Student, Teacher } from "./Person";
import "./App.css";

function App() {
  const people = [
    new Person("Alex Johnson", 30),
    new Student("Nishant Chauhan", 19, "A"),
    new Teacher("Mr. Smith", 45, "Computer Science"),
  ];

  return (
    <div className="page">
      <h1>Person Class Hierarchy</h1>

      {people.map((person, index) => (
        <div key={index} className="card">
          <h2>
            {person.name} ({person.getRole()})
          </h2>
          <p><strong>Age:</strong> {person.age}</p>
          <p className="intro">
            Hello, my name is {person.name}.
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;
