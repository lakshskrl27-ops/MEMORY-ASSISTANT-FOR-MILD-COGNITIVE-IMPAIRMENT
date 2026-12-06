import React, { useState, useEffect } from 'react';
import { X, Camera, CheckCircle2, AlertCircle, RefreshCw, Image as ImageIcon } from 'lucide-react';

const DEFAULT_AVATAR = "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&q=80";

export const ProfilePhotoModal = ({ isOpen, onClose, currentPhotoUrl, onSavePhoto, title = "Change Profile Photo" }) => {
  const [urlInput, setUrlInput] = useState(currentPhotoUrl || '');
  const [errorMsg, setErrorMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [previewError, setPreviewError] = useState(false);

  useEffect(() => {
    setUrlInput(currentPhotoUrl || '');
    setErrorMsg('');
    setPreviewError(false);
  }, [currentPhotoUrl, isOpen]);

  if (!isOpen) return null;

  const validateAndSave = () => {
    setErrorMsg('');
    setPreviewError(false);
    const trimmed = urlInput.trim();

    if (!trimmed) {
      setErrorMsg("Please enter an image URL.");
      return;
    }

    // Basic URL format validation
    const urlPattern = /^(https?:\/\/|data:image\/)/i;
    if (!urlPattern.test(trimmed)) {
      setErrorMsg("Please enter a valid HTTP/HTTPS or base64 image URL (must start with http://, https://, or data:image/).");
      return;
    }

    // Test loading the image before saving
    setIsLoading(true);
    const testImg = new Image();
    testImg.onload = () => {
      setIsLoading(false);
      onSavePhoto(trimmed);
      onClose();
    };
    testImg.onerror = () => {
      setIsLoading(false);
      setPreviewError(true);
      setErrorMsg("Unable to load image from the provided URL. Please check the link and try again.");
    };
    testImg.src = trimmed;
  };

  const handleUseDefault = () => {
    setUrlInput(DEFAULT_AVATAR);
    setErrorMsg('');
    setPreviewError(false);
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-card" onClick={e => e.stopPropagation()} style={{ maxWidth: '520px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
          <h2 style={{ fontSize: '1.5rem', fontWeight: '800', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Camera style={{ color: '#0284c7' }} /> {title}
          </h2>
          <button onClick={onClose} style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px' }}>
            <X size={24} />
          </button>
        </div>

        {/* Live Image Preview */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '20px' }}>
          <div style={{ position: 'relative', width: '130px', height: '130px', borderRadius: '50%', overflow: 'hidden', border: '4px solid #0284c7', boxShadow: '0 6px 16px rgba(0,0,0,0.1)' }}>
            <img 
              src={previewError || !urlInput.trim() ? DEFAULT_AVATAR : urlInput.trim()} 
              alt="Profile Preview"
              onError={() => setPreviewError(true)}
              style={{ width: '100%', height: '100%', objectFit: 'cover' }}
            />
          </div>
          <span style={{ fontSize: '0.85rem', color: '#64748b', fontWeight: '700', marginTop: '8px' }}>
            Live Photo Preview
          </span>
        </div>

        {errorMsg && (
          <div style={{ background: '#fef2f2', border: '1px solid #fca5a5', color: '#dc2626', padding: '12px 16px', borderRadius: '12px', fontSize: '0.95rem', fontWeight: '600', marginBottom: '16px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <AlertCircle size={20} style={{ flexShrink: 0 }} /> {errorMsg}
          </div>
        )}

        <div className="form-group">
          <label className="form-label">Image URL Link</label>
          <input 
            type="text" 
            className="form-input" 
            placeholder="Paste image link (e.g. https://images.unsplash.com/...)" 
            value={urlInput}
            onChange={e => {
              setUrlInput(e.target.value);
              setErrorMsg('');
              setPreviewError(false);
            }}
          />
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '12px', marginTop: '20px' }}>
          <button type="button" className="btn btn-secondary" onClick={handleUseDefault} style={{ fontSize: '0.9rem' }}>
            <RefreshCw size={16} /> Use Default Photo
          </button>
          
          <button type="button" className="btn btn-primary" onClick={validateAndSave} disabled={isLoading}>
            {isLoading ? 'Verifying...' : <><CheckCircle2 size={18} /> Save New Photo</>}
          </button>
        </div>
      </div>
    </div>
  );
};
