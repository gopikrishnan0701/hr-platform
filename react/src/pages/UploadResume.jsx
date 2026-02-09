import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';

const UploadResume = () => {
  const navigate = useNavigate();
  
  // State to manage the file and loading status
  const [selectedFile, setSelectedFile] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Dummy data for display
  const dummyCandidates = [
    { id: 1, name: "Alice Johnson", score: 95, status: "Shortlisted" },
    { id: 2, name: "Bob Smith", score: 82, status: "Shortlisted" },
    { id: 3, name: "Charlie Brown", score: 45, status: "Rejected" },
  ];

  // Handle when a user picks a file
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  // Simulate the Upload/Scanning process
  const handleUpload = () => {
    if (!selectedFile) {
      alert("Please select a file first!");
      return;
    }

    setIsUploading(true);

    // Simulate a 2-second delay for "AI Analysis"
    setTimeout(() => {
      setIsUploading(false);
      alert(`Successfully processed: ${selectedFile.name}`);
      // In a real app, we would add the new candidate to the list here
    }, 2000);
  };

  return (
    <>
      <Navbar />
      <div className="container">
        <button 
          onClick={() => navigate('/dashboard')} 
          style={{ background: 'none', color: '#007bff', padding: 0, marginBottom: '1rem', border: 'none' }}
        >
          &larr; Back to Dashboard
        </button>

        <h2>Upload Resumes</h2>
        
        {/* File Upload Area */}
        <div style={{ padding: '2rem', border: '2px dashed #ccc', textAlign: 'center', marginBottom: '2rem', background: '#fafafa' }}>
          
          <input 
            type="file" 
            accept=".pdf,.doc,.docx" 
            onChange={handleFileChange}
            style={{ display: 'none' }} 
            id="fileInput"
          />
          
          <label htmlFor="fileInput" style={{ cursor: 'pointer', color: '#007bff', fontSize: '1.1rem' }}>
            {selectedFile ? (
              <span style={{ color: '#333', fontWeight: 'bold' }}>📄 {selectedFile.name}</span>
            ) : (
              "Click to Select Resume (PDF/DOC)"
            )}
          </label>

          {selectedFile && (
             <p style={{ marginTop: '0.5rem', fontSize: '0.9rem', color: '#666' }}>
               Ready to upload
             </p>
          )}
        </div>

        {/* Upload Button */}
        {selectedFile && (
          <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
            <button 
              onClick={handleUpload} 
              disabled={isUploading}
              style={{ 
                background: isUploading ? '#6c757d' : '#28a745', 
                cursor: isUploading ? 'wait' : 'pointer' 
              }}
            >
              {isUploading ? "Scanning Resume..." : "Upload & Analyze"}
            </button>
          </div>
        )}

        <h3>Processed Candidates</h3>
        <table>
          <thead>
            <tr>
              <th>Candidate Name</th>
              <th>Match Score</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {dummyCandidates.map(c => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>
                  <span style={{ 
                    fontWeight: 'bold', 
                    color: c.score > 80 ? 'green' : 'orange' 
                  }}>
                    {c.score}%
                  </span>
                </td>
                <td>
                  <span style={{
                    padding: '4px 8px',
                    borderRadius: '4px',
                    fontSize: '0.85rem',
                    backgroundColor: c.status === 'Shortlisted' ? '#d4edda' : '#f8d7da',
                    color: c.status === 'Shortlisted' ? '#155724' : '#721c24'
                  }}>
                    {c.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
};

export default UploadResume;