import { useEffect } from 'react'
import { useImageStore } from './store/useImageStore'
import { Header } from './components/Header'
import { ImageUploader } from './components/ImageUploader'
import { CanvasPreview } from './components/CanvasPreview'
import { ControlPanel } from './components/ControlPanel'
import { SlicePreview } from './components/SlicePreview'
import { Footer } from './components/Footer'

function App() {
  const { theme, image } = useImageStore()

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  return (
    <div className="h-screen flex flex-col bg-surface text-text-primary">
      <Header />
      {!image ? (
        <ImageUploader />
      ) : (
        <>
          <div className="flex-1 flex min-h-0">
            <div className="flex-1 flex flex-col min-w-0 p-4">
              <CanvasPreview />
            </div>
            <ControlPanel />
          </div>
          <SlicePreview />
        </>
      )}
      <Footer />
    </div>
  )
}

export default App
