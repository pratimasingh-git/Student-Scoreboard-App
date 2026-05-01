import { useState } from "react";

function initials(name) {
  return name.trim().split(" ").map((w) => w[0]).join("").toUpperCase().slice(0, 2);
}

function StudentRow({ student, onUpdateScore, onDeleteStudent, isNew }) {
  const [inputScore, setInputScore] = useState(student.score);
  const [editing, setEditing] = useState(false);
  const isPassing = student.score >= 40;
  const barW = Math.min(100, Math.max(0, student.score));

  const handleSave = () => {
    const val = Number(inputScore);
    if (!isNaN(val) && val >= 0 && val <= 100) {
      onUpdateScore(student.id, val);
      setEditing(false);
    }
  };

  return (
    <tr className={`student-row${isNew ? " new-flash" : ""}`} id={`row-${student.id}`}>
      <td>
        <span className="avatar">{initials(student.name)}</span>
        <span className="td-name">{student.name}</span>
      </td>
      <td>
        {editing ? (
          <input
            className="score-input"
            type="number"
            min="0"
            max="100"
            value={inputScore}
            onChange={(e) => setInputScore(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
              if (e.key === "Escape") { setInputScore(student.score); setEditing(false); }
            }}
            autoFocus
          />
        ) : (
          <div>
            <span className="score-val">{student.score}</span>
            <div className="score-bar-wrap">
              <div
                className="score-bar"
                style={{ width: `${barW}%`, background: isPassing ? "#5a8a5a" : "#c47a85" }}
              />
            </div>
          </div>
        )}
      </td>
      <td>
        <span className={`status-badge ${isPassing ? "pass" : "fail"}`}>
          {isPassing ? "Pass" : "Fail"}
        </span>
      </td>
      <td>
        {editing ? (
          <div className="action-group">
            <button className="btn btn-save" onClick={handleSave}>Save</button>
            <button className="btn btn-cancel" onClick={() => { setInputScore(student.score); setEditing(false); }}>Cancel</button>
          </div>
        ) : (
          <div className="action-group">
            <button className="btn btn-edit" onClick={() => setEditing(true)}>Edit</button>
            <button className="btn btn-del" onClick={() => onDeleteStudent(student.id)} title="Remove">✕</button>
          </div>
        )}
      </td>
    </tr>
  );
}
export default StudentRow;