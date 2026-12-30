import { useEffect } from 'react'
import { PROFILE, RESUME_DOWNLOAD_NAME, RESUME_URL } from '../data/resumeData'

export default function ResumeModal({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }

    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKeyDown)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-label={`${PROFILE.fullName} resume`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className="modal-box">
        <div className="modal-bar">
          <span className="modal-name">Ramesh Soni - Resume.pdf</span>
          <div className="modal-bar-actions">
            <a href={RESUME_URL} target="_blank" rel="noreferrer">
              Open in tab
            </a>
            <a href={RESUME_URL} download={RESUME_DOWNLOAD_NAME}>
              Download
            </a>
            <button type="button" onClick={onClose}>
              Close
            </button>
          </div>
        </div>
        <iframe
          src={`${RESUME_URL}#view=FitH`}
          title="Ramesh Soni Resume PDF"
          className="modal-iframe"
        />
      </div>
    </div>
  )
}
