import { useState } from 'react';
import { Plus, Trash2, GraduationCap } from 'lucide-react';
import '../styles/Education.css';

function Education({ data, onChange }) {
  const [form, setForm] = useState({ school: '', title: '', date: '' });

  const handleAdd = (e) => {
    e.preventDefault();
    if (form.school && form.title && form.date) {
      onChange([...data, form]);
      setForm({ school: '', title: '', date: '' });
    }
  };

  const handleDelete = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="section">
      <h3><GraduationCap size={20} /> Education</h3>
      
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="School Name"
          value={form.school}
          onChange={(e) => setForm({ ...form, school: e.target.value })}
        />
        <input
          type="text"
          placeholder="Degree / Field of Study"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <input
          type="text"
          placeholder="Year (e.g., 2018-2022)"
          value={form.date}
          onChange={(e) => setForm({ ...form, date: e.target.value })}
        />
        <button type="submit" className="add-btn">
          <Plus size={18} /> Add Education
        </button>
      </form>

      {data.length > 0 && (
        <div className="entries-list">
          {data.map((entry, index) => (
            <div key={index} className="entry-item">
              <div>
                <strong>{entry.school}</strong>
                <p>{entry.title}</p>
              </div>
              <button onClick={() => handleDelete(index)} className="delete-btn">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Education;
