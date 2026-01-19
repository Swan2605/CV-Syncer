import React, { useState } from 'react';
import './App.css';

function App() {
  const [resumeFile, setResumeFile] = useState(null);
  const [jdFile, setJdFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [results, setResults] = useState(null);
  const [error, setError] = useState(null);
  const [showTextBoxes, setShowTextBoxes] = useState(false);

  const handleAnalyze = async () => {
    if (!resumeFile || !jdFile) {
      setError('Please upload both Resume and Job Description');
      return;
    }

    setLoading(true);
    setError(null);

    const formData = new FormData();
    formData.append('resume', resumeFile);
    formData.append('jd', jdFile);

    try {
      console.log('Sending request to http://localhost:5000/api/analyze');
      const response = await fetch('http://localhost:5000/api/analyze', {
        method: 'POST',
        body: formData,
      });

      console.log('Response status:', response.status);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || 'Analysis failed');
      }

      console.log('Analysis successful:', data);
      setResults(data);
    } catch (err) {
      console.error('Error:', err);
      setError(err.message || 'Error during analysis');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setResumeFile(null);
    setJdFile(null);
    setResults(null);
    setError(null);
  };

  const getMatchLevel = (score) => {
    if (score > 70) return { text: 'Excellent', color: '#22c55e' };
    if (score > 50) return { text: 'Good', color: '#eab308' };
    if (score > 30) return { text: 'Moderate', color: '#f97316' };
    return { text: 'Low', color: '#ef4444' };
  };

  const getGaugeColor = (score) => {
    if (score > 70) return '#22c55e';
    if (score > 50) return '#eab308';
    if (score > 30) return '#f97316';
    return '#ef4444';
  };

  const CircularGauge = ({ score }) => {
    const circumference = 2 * Math.PI * 45;
    const offset = circumference - (score / 100) * circumference;
    const gaugeColor = getGaugeColor(score);

    return (
      <div className="gauge-container">
        <svg className="gauge" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="45" className="gauge-background" />
          <circle
            cx="60"
            cy="60"
            r="45"
            className="gauge-progress"
            style={{
              strokeDashoffset: offset,
              stroke: gaugeColor,
            }}
          />
        </svg>
        <div className="gauge-text">
          <div className="gauge-score">{score.toFixed(1)}%</div>
          <div className="gauge-label">{getMatchLevel(score).text}</div>
        </div>
      </div>
    );
  };

  return (
    <div className="app">
      <header className="header">
        <h1> CV-SYNCER AI</h1>
        <p>Upload your Resume and Job Description to analyze the match</p>
      </header>

      <main className="container">
        <div className="upload-section">
          <div className="file-input-group">
            <label htmlFor="resume" className="file-label">
              Upload Resume
            </label>
            <input
              id="resume"
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => setResumeFile(e.target.files[0])}
              className="file-input"
            />
            {resumeFile && <p className="file-name">✓ {resumeFile.name}</p>}
          </div>

          <div className="file-input-group">
            <label htmlFor="jd" className="file-label">
              Upload Job Description
            </label>
            <input
              id="jd"
              type="file"
              accept=".pdf,.docx"
              onChange={(e) => setJdFile(e.target.files[0])}
              className="file-input"
            />
            {jdFile && <p className="file-name">✓ {jdFile.name}</p>}
          </div>
        </div>

        <div className="button-group">
          <button
            onClick={handleAnalyze}
            disabled={loading || !resumeFile || !jdFile}
            className="btn btn-primary"
          >
            {loading ? 'Analyzing...' : 'Analyze Match'}
          </button>
          <button onClick={handleReset} className="btn btn-secondary">
            Clear All
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}

        {results && (
          <div className="results-section">
            <h2>Analysis Results</h2>

            <div className="analysis-container">
              <div className="gauge-card">
                <CircularGauge score={results.similarity_score} />
              </div>

              <div className="stats-card">
                <div className="stat-item">
                  <div className="stat-info">
                    <div className="stat-label">Resume Length</div>
                    <div className="stat-value">{results.resume_length}</div>
                    <div className="stat-unit">characters</div>
                  </div>
                </div>
                <div className="stat-item">
                  <div className="stat-info">
                    <div className="stat-label">JD Length</div>
                    <div className="stat-value">{results.jd_length}</div>
                    <div className="stat-unit">characters</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="feedback-box">
              <div className="feedback-content">
                <h3>AI Feedback</h3>
                <p>{results.feedback}</p>
              </div>
            </div>

            <div className="text-boxes-container">
              <div className="text-box-wrapper">
                <div
                  className="text-box-header"
                  onClick={() => setShowTextBoxes(!showTextBoxes)}
                >
                  <span>Resume Content</span>
                  <span className="toggle-icon">{showTextBoxes ? '▼' : '▶'}</span>
                </div>
                {showTextBoxes && <div className="scrollable-box">{results.resume_text}</div>}
              </div>

              <div className="text-box-wrapper">
                <div
                  className="text-box-header"
                  onClick={() => setShowTextBoxes(!showTextBoxes)}
                >
                  <span>Job Description</span>
                  <span className="toggle-icon">{showTextBoxes ? '▼' : '▶'}</span>
                </div>
                {showTextBoxes && <div className="scrollable-box">{results.jd_text}</div>}
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="footer">
        <p>Powered by Hugging Face SBERT | Resume vs JD Analyzer</p>
      </footer>
    </div>
  );
}

export default App;