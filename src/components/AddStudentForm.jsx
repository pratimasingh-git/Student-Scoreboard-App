import { useState } from "react";

function AddStudentForm({ onAddStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) { setError("Please enter a student name."); return; }
    if (score === "") { setError("Please enter a score."); return; }
    const v = Number(score);
    if (isNaN(v) || v < 0 || v > 100) { setError("Score must be between 0 and 100."); return; }
    onAddStudent(name.trim(), v);
    setName(""); setScore(""); setError("");
  };

  return (
    <section className="panel">
      <div className="panel-title">Add New Student</div>
      <form onSubmit={handleSubmit}>
        <div className="add-form-grid">
          <div className="form-group">
            <label className="form-label" htmlFor="inp-name">Student Name</label>
            <input
              id="inp-name"
              className="form-input"
              type="text"
              placeholder="e.g. Rahul Verma"
              value={name}
              onChange={(e) => { setName(e.target.value); setError(""); }}
            />
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="inp-score">Score (0–100)</label>
            <input
              id="inp-score"
              className="form-input"
              type="number"
              min="0"
              max="100"
              placeholder="e.g. 75"
              value={score}
              onChange={(e) => { setScore(e.target.value); setError(""); }}
            />
          </div>
        </div>
        {error && <p className="form-error">{error}</p>}
        <button type="submit" className="btn-add-main">
          <span className="plus-circle">+</span>
          Add Student to List
        </button>
      </form>
    </section>
  );
}
export default AddStudentForm;