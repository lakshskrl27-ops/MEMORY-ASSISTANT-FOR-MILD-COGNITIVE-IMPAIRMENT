import React from 'react';
import { ShieldCheck, Info } from 'lucide-react';

export const MedicalDisclaimer = () => {
  return (
    <footer className="disclaimer-footer">
      <div className="disclaimer-box">
        <Info size={22} style={{ color: '#0284c7', flexShrink: 0 }} />
        <div>
          <strong>Medical Disclaimer:</strong> Memory Assistant for MCI is an assistive and educational tool designed for an Information Science & Engineering project. It is intended to support daily activity scheduling and memory recall and is <em>not</em> a medical diagnostic or treatment system for Mild Cognitive Impairment, Alzheimer's, or other neurological conditions. Always consult a qualified medical professional for health advice.
        </div>
      </div>
    </footer>
  );
};
