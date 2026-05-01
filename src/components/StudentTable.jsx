import { useState, useRef } from "react";
import StudentRow from "./StudentRow";

function StudentTable({ students, onUpdateScore, onDeleteStudent }) {
  const [filter, setFilter] = useState("all");
  const [toast, setToast] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [newId, setNewId] = useState(null);
  const timerRef = useRef(null);

  const showToast = (msg) => {
    setToast(msg);
    setToastVisible(true);
    clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setToastVisible(false), 2000);
  };

  const handleDelete = (id) => {
    const s = students.find((x) => x.id === id);
    onDeleteStudent(id);
    if (s) showToast(`${s.name} removed`);
  };

  const passing = students.filter((s) => s.score >= 40).length;
  const visible =
    filter === "pass" ? students.filter((s) => s.score >= 40)
    : filter === "fail" ? students.filter((s) => s.score < 40)
    : students;

  return (
    <>
      <div className="stats-bar">
        <div className="stat-card">
          <div className="stat-val">{students.length}</div>
          <div className="stat-lbl">Total Students</div>
        </div>
        <div className="stat-card pass">
          <div className="stat-val">{passing}</div>
          <div className="stat-lbl">Passing</div>
        </div>
        <div className="stat-card fail">
          <div className="stat-val">{students.length - passing}</div>
          <div className="stat-lbl">Failing</div>
        </div>
      </div>

      <section className="panel">
        <div className="toast" style={{ opacity: toastVisible ? 1 : 0 }}>{toast}</div>
        <div className="panel-top-row">
          <div className="panel-title" style={{ margin: 0, padding: 0, border: "none" }}>Class List</div>
          <div className="filter-row">
            {["all", "pass", "fail"].map((f) => (
              <button
                key={f}
                className={`filter-btn${filter === f ? " active" : ""}`}
                onClick={() => setFilter(f)}
              >
                {f === "all" ? "All" : f === "pass" ? "Passing" : "Failing"}
              </button>
            ))}
          </div>
        </div>

        <div className="table-wrapper">
          <table className="student-table">
            <thead>
              <tr><th>Student</th><th>Score</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {visible.map((s) => (
                <StudentRow
                  key={s.id}
                  student={s}
                  onUpdateScore={onUpdateScore}
                  onDeleteStudent={handleDelete}
                  isNew={s.id === newId}
                />
              ))}
            </tbody>
          </table>
          {visible.length === 0 && (
            <div className="empty-state">No students match this filter.</div>
          )}
        </div>
      </section>
    </>
  );
}
export default StudentTable;