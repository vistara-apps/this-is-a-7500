import React, { useState } from 'react'
import { Search, Wand2, Music, BookOpen, Sparkles } from 'lucide-react'
import Button from './ui/Button'
import SearchInput from './ui/SearchInput'
import { generateAISoundtrack } from '../utils/aiGenerator'

const SoundtrackGenerator = ({ books, onGenerateSoundtrack, user }) => {
  const [selectedBook, setSelectedBook] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [generating, setGenerating] = useState(false)
  const [customText, setCustomText] = useState('')
  const [mode, setMode] = useState('book') // 'book' or 'text'

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    book.author.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleGenerate = async () => {
    if (!selectedBook && !customText.trim()) return

    setGenerating(true)
    
    try {
      // Simulate AI processing delay
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      const source = selectedBook || { title: 'Custom Text', textContent: customText }
      const soundtrack = generateAISoundtrack(source)
      
      onGenerateSoundtrack(source, soundtrack)
    } catch (error) {
      console.error('Error generating soundtrack:', error)
    } finally {
      setGenerating(false)
    }
  }

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
            Generate Your Perfect Soundtrack
          </h1>
          <p className="text-lg text-white/80 max-w-2xl mx-auto">
            Our AI analyzes your book's mood, genre, and themes to create the perfect musical companion
          </p>
        </div>

        <div className="glass-effect rounded-xl p-8 mb-8">
          {/* Mode Selection */}
          <div className="flex justify-center mb-8">
            <div className="bg-white/10 rounded-lg p-1 flex">
              <button
                onClick={() => setMode('book')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                  mode === 'book'
                    ? 'bg-white text-gray-900'
                    : 'text-white hover:text-white/80'
                }`}
              >
                <BookOpen className="w-4 h-4 inline mr-2" />
                Select Book
              </button>
              <button
                onClick={() => setMode('text')}
                className={`px-6 py-2 rounded-md text-sm font-medium transition-all ${
                  mode === 'text'
                    ? 'bg-white text-gray-900'
                    : 'text-white hover:text-white/80'
                }`}
              >
                <Sparkles className="w-4 h-4 inline mr-2" />
                Custom Text
              </button>
            </div>
          </div>

          {mode === 'book' ? (
            <>
              {/* Book Search */}
              <div className="mb-6">
                <SearchInput
                  placeholder="Search for a book..."
                  value={searchQuery}
                  onChange={setSearchQuery}
                />
              </div>

              {/* Book Selection */}
              {searchQuery && (
                <div className="mb-6 max-h-64 overflow-y-auto">
                  <div className="space-y-3">
                    {filteredBooks.map(book => (
                      <div
                        key={book.bookId}
                        onClick={() => setSelectedBook(book)}
                        className={`p-4 rounded-lg cursor-pointer transition-all ${
                          selectedBook?.bookId === book.bookId
                            ? 'bg-primary/20 border-2 border-primary/50'
                            : 'bg-white/5 hover:bg-white/10 border border-white/10'
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <div className="w-12 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-md flex items-center justify-center flex-shrink-0">
                            <BookOpen className="w-6 h-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h3 className="text-white font-semibold">{book.title}</h3>
                            <p className="text-white/70 text-sm">by {book.author}</p>
                            <p className="text-white/60 text-xs">{book.genre}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Selected Book Display */}
              {selectedBook && (
                <div className="bg-white/10 rounded-lg p-4 mb-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-md flex items-center justify-center">
                      <BookOpen className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold">{selectedBook.title}</h3>
                      <p className="text-white/70 text-sm">by {selectedBook.author}</p>
                      <p className="text-white/60 text-xs">{selectedBook.genre}</p>
                    </div>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setSelectedBook(null)}
                      className="text-white/70 hover:text-white hover:bg-white/10"
                    >
                      Remove
                    </Button>
                  </div>
                </div>
              )}
            </>
          ) : (
            /* Custom Text Mode */
            <div className="mb-6">
              <label className="block text-white text-sm font-medium mb-2">
                Enter text passage or description:
              </label>
              <textarea
                value={customText}
                onChange={(e) => setCustomText(e.target.value)}
                placeholder="Paste a passage from your book, or describe the mood and setting you want music for..."
                className="w-full h-32 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
              />
            </div>
          )}

          {/* Generate Button */}
          <div className="text-center">
            <Button
              onClick={handleGenerate}
              disabled={(!selectedBook && !customText.trim()) || generating}
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transform transition-all duration-200 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {generating ? (
                <>
                  <Wand2 className="w-5 h-5 mr-2 animate-spin" />
                  Generating Soundtrack...
                </>
              ) : (
                <>
                  <Music className="w-5 h-5 mr-2" />
                  Generate Soundtrack
                </>
              )}
            </Button>
          </div>

          {!user && (
            <div className="mt-6 p-4 bg-yellow-500/10 border border-yellow-500/20 rounded-lg">
              <p className="text-yellow-200 text-sm text-center">
                <strong>Sign in</strong> to save and access your generated soundtracks
              </p>
            </div>
          )}
        </div>

        {/* How it Works */}
        <div className="glass-effect rounded-xl p-6">
          <h3 className="text-xl font-semibold text-white mb-4 text-center">How It Works</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <BookOpen className="w-6 h-6 text-primary" />
              </div>
              <h4 className="text-white font-medium mb-2">1. Select Content</h4>
              <p className="text-white/70 text-sm">Choose a book or enter custom text</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-accent/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Wand2 className="w-6 h-6 text-accent" />
              </div>
              <h4 className="text-white font-medium mb-2">2. AI Analysis</h4>
              <p className="text-white/70 text-sm">Our AI analyzes mood, genre, and themes</p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-purple-400/20 rounded-full flex items-center justify-center mx-auto mb-3">
                <Music className="w-6 h-6 text-purple-400" />
              </div>
              <h4 className="text-white font-medium mb-2">3. Perfect Match</h4>
              <p className="text-white/70 text-sm">Get a curated soundtrack that enhances your reading</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default SoundtrackGenerator