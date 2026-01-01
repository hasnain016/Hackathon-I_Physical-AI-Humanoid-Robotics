import React from 'react';

const AIIllustrations = () => {
  return (
    <div className="ai-illustrations-container" style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      flexWrap: 'wrap',
      gap: '2rem',
      padding: '2rem 0',
      maxWidth: '1000px',
      margin: '0 auto'
    }}>
      {/* Robot illustration */}
      <div className="illustration-card" style={{
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: '16px',
        padding: '1.5rem',
        width: '200px',
        height: '200px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.3)'
      }}>
        <div style={{
          fontSize: '3rem',
          marginBottom: '1rem'
        }}>🤖</div>
        <h3 style={{ margin: 0, color: '#333' }}>Robotics</h3>
      </div>

      {/* AI illustration */}
      <div className="illustration-card" style={{
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: '16px',
        padding: '1.5rem',
        width: '200px',
        height: '200px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.3)'
      }}>
        <div style={{
          fontSize: '3rem',
          marginBottom: '1rem'
        }}>🧠</div>
        <h3 style={{ margin: 0, color: '#333' }}>AI Intelligence</h3>
      </div>

      {/* Digital Twin illustration */}
      <div className="illustration-card" style={{
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: '16px',
        padding: '1.5rem',
        width: '200px',
        height: '200px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.3)'
      }}>
        <div style={{
          fontSize: '3rem',
          marginBottom: '1rem'
        }}>🔄</div>
        <h3 style={{ margin: 0, color: '#333' }}>Digital Twin</h3>
      </div>

      {/* Neural Network illustration */}
      <div className="illustration-card" style={{
        backgroundColor: 'rgba(255, 255, 255, 0.8)',
        borderRadius: '16px',
        padding: '1.5rem',
        width: '200px',
        height: '200px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: '0 4px 8px rgba(0, 0, 0, 0.1)',
        border: '1px solid rgba(255, 255, 255, 0.3)'
      }}>
        <div style={{
          fontSize: '3rem',
          marginBottom: '1rem'
        }}>🌐</div>
        <h3 style={{ margin: 0, color: '#333' }}>Neural Networks</h3>
      </div>
    </div>
  );
};

export default AIIllustrations;