import { useMemo, useRef, useState } from 'react'

import Badge from './Badge.jsx'
import Button from './Button.jsx'
import styles from './AssignmentCard.module.css'

function formatBytes(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return '0 B'
  const units = ['B', 'KB', 'MB', 'GB']
  const idx = Math.min(
    units.length - 1,
    Math.floor(Math.log(bytes) / Math.log(1024)),
  )
  const value = bytes / 1024 ** idx
  const decimals = idx === 0 ? 0 : value < 10 ? 1 : 0
  return `${value.toFixed(decimals)} ${units[idx]}`
}

function CloudUploadIcon() {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={styles.uploadIcon}
      aria-hidden="true"
    >
      <path
        d="M8 16H6.5C4.567 16 3 14.433 3 12.5C3 10.79 4.226 9.366 5.852 9.06C6.492 6.73 8.62 5 11.15 5C14.08 5 16.53 7.267 16.79 10.14C18.61 10.486 20 12.085 20 14C20 15.657 18.657 17 17 17H16"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M12 12V21"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M9 14L12 11L15 14"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function AssignmentCard({ assignment }) {
  const [expanded, setExpanded] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState([])
  const fileInputRef = useRef(null)

  const isSubmitted = assignment.status === 'submitted'
  const isPending = assignment.status === 'pending'

  const actionLabel = useMemo(() => {
    if (!expanded) return isSubmitted ? 'View Submission' : 'Upload Files'
    return isSubmitted ? 'Hide Submission' : 'Cancel'
  }, [expanded, isSubmitted])

  function toggleExpanded() {
    setExpanded((prev) => !prev)
    if (expanded && isPending) setSelectedFiles([])
  }

  function openFilePicker() {
    fileInputRef.current?.click()
  }

  function addFiles(files) {
    const next = Array.from(files ?? [])
    if (next.length === 0) return
    setSelectedFiles((prev) => [...prev, ...next])
  }

  function handleFileInputChange(e) {
    addFiles(e.target.files)
    e.target.value = ''
  }

  function handleDrop(e) {
    e.preventDefault()
    addFiles(e.dataTransfer.files)
  }

  function handleDragOver(e) {
    e.preventDefault()
  }

  function handleSubmit() {
    setExpanded(false)
    setSelectedFiles([])
  }

  const rootClass = `${styles.card} ${expanded ? styles.expanded : ''}`
  const headClass = `${styles.headRow} ${expanded ? styles.headBorder : ''}`

  return (
    <div className={rootClass}>
      <div className={headClass}>
        <div className={styles.left}>
          <div className={styles.title}>{assignment.title}</div>
          <div className={styles.due}>Due: {assignment.due}</div>
          <div className={styles.description}>{assignment.description}</div>
        </div>

        <div className={styles.right}>
          <Badge status={assignment.status} />
          <Button
            className={styles.actionButton}
            variant={isSubmitted ? 'outline' : 'primary'}
            onClick={toggleExpanded}
          >
            {actionLabel}
          </Button>
        </div>
      </div>

      {expanded && isSubmitted ? (
        <div className={styles.submittedSection}>
          <div className={styles.sectionTitle}>Submitted Files</div>

          <div className={styles.fileList}>
            {assignment.files.map((f) => (
              <div key={f.name} className={styles.fileRow}>
                <div className={styles.fileName}>{f.name}</div>
                <div className={styles.fileSize}>{f.size}</div>
              </div>
            ))}
          </div>

          <div className={styles.note}>
            Note: This is mock data. In a real app, files would be downloadable or
            viewable.
          </div>
        </div>
      ) : null}

      {expanded && isPending ? (
        <div className={styles.uploadSection}>
          <div
            className={styles.dropzone}
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={openFilePicker}
          >
            <CloudUploadIcon />
            <div className={styles.dropText}>
              Drag and drop files here, or{' '}
              <button
                type="button"
                className={styles.browse}
                onClick={(e) => {
                  e.stopPropagation()
                  openFilePicker()
                }}
              >
                browse
              </button>
            </div>
            <input
              ref={fileInputRef}
              className={styles.fileInput}
              type="file"
              multiple
              onChange={handleFileInputChange}
              aria-hidden="true"
              tabIndex={-1}
            />
          </div>

          {selectedFiles.length > 0 ? (
            <div className={styles.selectedFiles}>
              {selectedFiles.map((f) => (
                <div key={`${f.name}-${f.size}-${f.lastModified}`} className={styles.selectedRow}>
                  <div className={styles.selectedName}>{f.name}</div>
                  <div className={styles.selectedSize}>{formatBytes(f.size)}</div>
                </div>
              ))}
            </div>
          ) : null}

          <div className={styles.submitRow}>
            <Button variant="primary" onClick={handleSubmit}>
              Submit
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export default AssignmentCard
