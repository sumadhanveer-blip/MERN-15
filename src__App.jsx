import StudentCard from './StudentCard.jsx';

const students = [
  { id: 1, name: 'Alex', grade: 'A', age: 21 },
  { id: 2, name: 'Ravi', grade: 'B' },
  { id: 3, name: 'Sara', grade: 'A', age: 22 }
];

export default function App() {
  return (
    <div>
      <h1>Student List</h1>
      {students.map((s) => (
        <StudentCard key={s.id} name={s.name} grade={s.grade} age={s.age} />
      ))}
    </div>
  );
}
