import { useState } from 'react';
import { Plus, Trash2, Briefcase } from 'lucide-react';
import '../styles/Experience.css';

function Experience({ data, onChange }) {
  const [form, setForm] = useState({ 
    company: '', 
    position: '', 
    responsibilities: '', 
    dateFrom: '', 
    dateUntil: '' 
  });

  const handleAdd = (e) => {
    e.preventDefault();
    if (form.company && form.position && form.dateFrom && form.dateUntil) {
      onChange([...data, form]);
      setForm({ company: '', position: '', responsibilities: '', dateFrom: '', dateUntil: '' });
    }
  };

  const handleDelete = (index) => {
    onChange(data.filter((_, i) => i !== index));
  };

  return (
    <div className="section">
      <h3><Briefcase size={20} /> Experience</h3>
      
      <form onSubmit={handleAdd}>
        <input
          type="text"
          placeholder="Company Name"
          value={form.company}
          onChange={(e) => setForm({ ...form, company: e.target.value })}
        />
        <input
          type="text"
          placeholder="Position Title"
          value={form.position}
          onChange={(e) => setForm({ ...form, position: e.target.value })}
        />
        <textarea
          placeholder="Key Responsibilities"
          value={form.responsibilities}
          onChange={(e) => setForm({ ...form, responsibilities: e.target.value })}
          rows="3"
        />
        <div className="date-row">
          <input
            type="text"
            placeholder="From (e.g., Jan 2020)"
            value={form.dateFrom}
            onChange={(e) => setForm({ ...form, dateFrom: e.target.value })}
          />
          <input
            type="text"
            placeholder="To (e.g., Present)"
            value={form.dateUntil}
            onChange={(e) => setForm({ ...form, dateUntil: e.target.value })}
          />
        </div>
        <button type="submit" className="add-btn">
          <Plus size={18} /> Add Experience
        </button>
      </form>

      {data.length > 0 && (
        <div className="entries-list">
          {data.map((entry, index) => (
            <div key={index} className="entry-item">
              <div>
                <strong>{entry.company}</strong>
                <p>{entry.position}</p>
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

export default Experience;
