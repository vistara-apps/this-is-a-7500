import React, { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import BookDiscovery from './components/BookDiscovery'
import SoundtrackGenerator from './components/SoundtrackGenerator'
import Player from './components/Player'
import CreatorProfile from './components/CreatorProfile'
import { mockBooks, mockSoundtracks } from './data/mockData'

function App() {
  const [currentView, setCurrentView] = useState('home')
  const [currentSoundtrack, setCurrentSoundtrack] = useState(null)
  const [user, setUser] = useState(null)
  const [userSoundtracks, setUserSoundtracks] = useState([])

  const handleLogin = (userData) => {
    setUser(userData)
  }

  const handleGenerateSoundtrack = (book, soundtrack) => {
    const newSoundtrack = {
      ...soundtrack,
      soundtrackId: Date.now(),
      userId: user?.userId || 'guest',
      bookId: book.bookId,
      bookTitle: book.title
    }
    setUserSoundtracks(prev => [...prev, newSoundtrack])
    setCurrentSoundtrack(newSoundtrack)
  }

  const handlePlaySoundtrack = (soundtrack) => {
    setCurrentSoundtrack(soundtrack)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Floating Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-10 w-8 h-8 bg-white/10 rounded-lg animate-float"></div>
        <div className="absolute top-40 right-20 w-6 h-6 bg-accent/20 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
        <div className="absolute bottom-40 left-20 w-10 h-10 bg-primary/20 rounded-xl animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute bottom-20 right-40 w-4 h-4 bg-white/15 rounded-md animate-float" style={{animationDelay: '3s'}}></div>
      </div>

      <Header 
        user={user} 
        onLogin={handleLogin} 
        currentView={currentView}
        setCurrentView={setCurrentView}
      />

      <main className="relative z-10">
        {currentView === 'home' && (
          <>
            <Hero onGetStarted={() => setCurrentView('generate')} />
            <BookDiscovery 
              books={mockBooks}
              soundtracks={mockSoundtracks}
              onPlaySoundtrack={handlePlaySoundtrack}
            />
          </>
        )}

        {currentView === 'generate' && (
          <SoundtrackGenerator 
            books={mockBooks}
            onGenerateSoundtrack={handleGenerateSoundtrack}
            user={user}
          />
        )}

        {currentView === 'discovery' && (
          <BookDiscovery 
            books={mockBooks}
            soundtracks={mockSoundtracks}
            onPlaySoundtrack={handlePlaySoundtrack}
            showTitle={true}
          />
        )}

        {currentView === 'creator' && (
          <CreatorProfile 
            user={user}
            soundtracks={userSoundtracks}
            onPlaySoundtrack={handlePlaySoundtrack}
          />
        )}
      </main>

      {currentSoundtrack && (
        <Player 
          soundtrack={currentSoundtrack}
          onClose={() => setCurrentSoundtrack(null)}
        />
      )}
    </div>
  )
}

export default App