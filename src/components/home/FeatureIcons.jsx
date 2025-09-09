import React from 'react';

const features = [
  { id: 'staff', label: 'Staff', icon: '👩‍⚕️' },
  { id: 'campus', label: 'Campus', icon: '🏫' },
  { id: 'department', label: 'Department', icon: '🏥' },
  { id: 'hospital', label: 'Affiliated Hospital', icon: '🏨' },
  { id: 'training', label: 'Field Health Training', icon: '🩺' }
];

const FeatureIcons = () => {
  return (
    <div className="grid grid--5" style={{ marginTop: 16 }}>
      {features.map((f) => (
        <div key={f.id} className="card" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: 28 }} aria-hidden="true">{f.icon}</div>
          <div className="muted" style={{ marginTop: 8 }}>{f.label}</div>
        </div>
      ))}
    </div>
  );
};

export default FeatureIcons;

