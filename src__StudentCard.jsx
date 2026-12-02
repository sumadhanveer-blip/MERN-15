export default function StudentCard({ name, grade, age = 20 }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <p>Grade: {grade}</p>
      <p>Age: {age}</p>
    </div>
  );
}
