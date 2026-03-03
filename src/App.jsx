import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Moon, Sun, Download, Trash2 } from 'lucide-react';
import GeneralInfo from './components/GeneralInfo';
import Education from './components/Education';
import Experience from './components/Experience';
import html2pdf from 'html2pdf.js';
import './styles/App.css';

function App() {
  const [darkMode, setDarkMode] = useState(() => 
    localStorage.getItem('darkMode') === 'true'
  );
  const [generalInfo, setGeneralInfo] = useState(() => 
    JSON.parse(localStorage.getItem('generalInfo')) || { fullName: '', email: '', phone: '' }
  );
  const [educationList, setEducationList] = useState(() => 
    JSON.parse(localStorage.getItem('educationList')) || []
  );
  const [experienceList, setExperienceList] = useState(() => 
    JSON.parse(localStorage.getItem('experienceList')) || []
  );

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode);
    localStorage.setItem('generalInfo', JSON.stringify(generalInfo));
    localStorage.setItem('educationList', JSON.stringify(educationList));
    localStorage.setItem('experienceList', JSON.stringify(experienceList));
  }, [darkMode, generalInfo, educationList, experienceList]);

  const downloadPDF = () => {
    const element = document.getElementById('cv-preview');
    const opt = {
      margin: 10,
      filename: `${generalInfo.fullName || 'CV'}.pdf`,
      image: { type: 'jpeg', quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' }
    };
    html2pdf().set(opt).from(element).save();
  };

  const clearAll = () => {
    if (confirm('Clear all data?')) {
      setGeneralInfo({ fullName: '', email: '', phone: '' });
      setEducationList([]);
      setExperienceList([]);
      localStorage.clear();
    }
  };

  return (
    <div className={`app ${darkMode ? 'dark-mode' : ''}`}>
      <header>
        <div className="logo">
          <h1>CV Forge</h1>
          <span className="tagline">Build your future</span>
        </div>
        <div className="header-actions">
          <button className="icon-btn" onClick={clearAll} title="Clear All">
            <Trash2 size={20} />
          </button>
          <button className="icon-btn" onClick={() => setDarkMode(!darkMode)} title="Toggle Theme">
            {darkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>
        </div>
      </header>

      <div className="container">
        <motion.div 
          className="form-section"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <GeneralInfo data={generalInfo} onChange={setGeneralInfo} />
          <Education data={educationList} onChange={setEducationList} />
          <Experience data={experienceList} onChange={setExperienceList} />
        </motion.div>

        <motion.div 
          className="preview-section" 
          id="cv-preview"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="preview-header">
            <h2>Live Preview</h2>
            {(generalInfo.fullName || educationList.length > 0 || experienceList.length > 0) && (
              <button className="download-btn" onClick={downloadPDF}>
                <Download size={18} /> PDF
              </button>
            )}
          </div>
          
          <div className="cv-content">
            {generalInfo.fullName && (
              <motion.div 
                className="preview-general"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
              >
                <h3>{generalInfo.fullName}</h3>
                <div className="contact-row">
                  {generalInfo.email && <span>✉ {generalInfo.email}</span>}
                  {generalInfo.phone && <span>📱 {generalInfo.phone}</span>}
                </div>
              </motion.div>
            )}

            {educationList.length > 0 && (
              <motion.div 
                className="preview-section-block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <h4 className="section-title">Education</h4>
                {educationList.map((edu, index) => (
                  <div key={index} className="preview-item">
                    <div className="item-header">
                      <h5>{edu.school}</h5>
                      <span className="date">{edu.date}</span>
                    </div>
                    <p className="subtitle">{edu.title}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {experienceList.length > 0 && (
              <motion.div 
                className="preview-section-block"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                <h4 className="section-title">Experience</h4>
                {experienceList.map((exp, index) => (
                  <div key={index} className="preview-item">
                    <div className="item-header">
                      <h5>{exp.company}</h5>
                      <span className="date">{exp.dateFrom} - {exp.dateUntil}</span>
                    </div>
                    <p className="subtitle">{exp.position}</p>
                    <p className="description">{exp.responsibilities}</p>
                  </div>
                ))}
              </motion.div>
            )}

            {!generalInfo.fullName && educationList.length === 0 && experienceList.length === 0 && (
              <div className="empty-state">
                <p>Start filling the form to see your CV preview</p>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default App;
