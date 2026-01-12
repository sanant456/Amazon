import { useState, useEffect } from 'react'
import Upload from './components/Upload'
import Gallery from './components/Gallery'
import './styles/App.css'

function App() {
  const [activeTab, setActiveTab] = useState<'upload' | 'gallery'>('upload')
  const [images, setImages] = useState<string[]>(() => {
    // Load images from localStorage
    const saved = localStorage.getItem('uploadedImages')
    return saved ? JSON.parse(saved) : []
  })

  // Save images to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('uploadedImages', JSON.stringify(images))
  }, [images])

  const handleUploadSuccess = (url: string) => {
    setImages((prev) => [url, ...prev])
    // Switch to gallery tab after successful upload
    setActiveTab('gallery')
  }

  const handleDelete = (url: string) => {
    setImages((prev) => prev.filter((img) => img !== url))
  }

  return (
    <div className="app-container">
      <div className="app-header">
        <h1>📸 Image Storage App</h1>
        <p>Upload and manage your media files with Cloudinary</p>
      </div>

      <div className="tab-container">
        <button
          className={`tab-button ${activeTab === 'upload' ? 'active' : ''}`}
          onClick={() => setActiveTab('upload')}
        >
          📤 Upload
        </button>
        <button
          className={`tab-button ${activeTab === 'gallery' ? 'active' : ''}`}
          onClick={() => setActiveTab('gallery')}
        >
          🖼️ Gallery ({images.length})
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 'upload' ? (
          <Upload onUploadSuccess={handleUploadSuccess} />
        ) : (
          <Gallery images={images} onDelete={handleDelete} />
        )}
      </div>
    </div>
  )
}

export default App
