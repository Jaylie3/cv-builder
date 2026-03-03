import { Mail, Phone, User } from 'lucide-react';
import '../styles/GeneralInfo.css';

function GeneralInfo({ data, onChange }) {
  const handleChange = (field, value) => {
    onChange({ ...data, [field]: value });
  };

  return (
    <div className="section">
      <h3>Personal Information</h3>
      
      <div className="input-group">
        <User size={18} />
        <input
          type="text"
          placeholder="Full Name"
          value={data.fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
        />
      </div>

      <div className="input-group">
        <Mail size={18} />
        <input
          type="email"
          placeholder="Email Address"
          value={data.email}
          onChange={(e) => handleChange('email', e.target.value)}
        />
      </div>

      <div className="input-group">
        <Phone size={18} />
        <input
          type="tel"
          placeholder="Phone Number"
          value={data.phone}
          onChange={(e) => handleChange('phone', e.target.value)}
        />
      </div>
    </div>
  );
}

export default GeneralInfo;
