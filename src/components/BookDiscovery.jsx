import React, { useState } from 'react'
import { Search, Filter, Play, Heart, BookOpen } from 'lucide-react'
import BookCard from './BookCard'
import SearchInput from './ui/SearchInput'
import Button from './ui/Button'

const BookDiscovery = ({ books, soundtracks, onPlaySoundtrack, showTitle = false }) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedGenre, setSelectedGenre] = useState('all')
  const [sortBy, setSortBy] = useState('popular')

  const genres = ['all', 'fiction', 'non-fiction', 'fantasy', 'romance', 'mystery', 'sci-fi']

  const filteredBooks = books.filter(book => {
    const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         book.author.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesGenre = selectedGenre === 'all' || book.genre.toLowerCase() === selectedGenre
    return matchesSearch && matchesGenre
  })

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {showTitle && (
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-white mb-4">
              Discover Your Next Great Read
            </h1>
            <p className="text-lg text-white/80 max-w-2xl mx-auto">
              Find books with perfect soundtracks or discover new music through literature
            </p>
          </div>
        )}

        {/* Search and Filters */}
        <div className="glass-effect rounded-xl p-6 mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center">
            <div className="flex-1 w-full lg:max-w-md">
              <SearchInput
                placeholder="Search books or authors..."
                value={searchQuery}
                onChange={setSearchQuery}
              />
            </div>

            <div className="flex items-center gap-4 w-full lg:w-auto">
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {genres.map(genre => (
                  <option key={genre} value={genre} className="bg-gray-800 text-white">
                    {genre.charAt(0).toUpperCase() + genre.slice(1)}
                  </option>
                ))}
              </select>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                <option value="popular" className="bg-gray-800">Most Popular</option>
                <option value="newest" className="bg-gray-800">Newest</option>
                <option value="rating" className="bg-gray-800">Highest Rated</option>
              </select>

              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                <Filter className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredBooks.map(book => {
            const bookSoundtrack = soundtracks.find(s => s.bookId === book.bookId)
            return (
              <BookCard
                key={book.bookId}
                book={book}
                soundtrack={bookSoundtrack}
                onPlaySoundtrack={onPlaySoundtrack}
              />
            )
          })}
        </div>

        {filteredBooks.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-white/50 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No books found</h3>
            <p className="text-white/70">Try adjusting your search or filters</p>
          </div>
        )}
      </div>
    </section>
  )
}

export default BookDiscovery