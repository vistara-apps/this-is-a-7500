import React from 'react'
import { Play, Heart, BookOpen, Music } from 'lucide-react'
import Button from './ui/Button'

const BookCard = ({ book, soundtrack, onPlaySoundtrack, variant = 'default' }) => {
  const handlePlay = () => {
    if (soundtrack && onPlaySoundtrack) {
      onPlaySoundtrack(soundtrack)
    }
  }

  return (
    <div className="glass-effect rounded-xl p-4 hover:bg-white/5 transition-all duration-200 group">
      {/* Book Cover */}
      <div className="relative mb-4">
        <div className="w-full h-48 bg-gradient-to-br from-orange-400 via-red-500 to-pink-500 rounded-lg flex items-center justify-center">
          <BookOpen className="w-12 h-12 text-white" />
        </div>
        
        {soundtrack && (
          <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <Button
              onClick={handlePlay}
              className="w-12 h-12 bg-white/20 hover:bg-white/30 text-white rounded-full backdrop-blur-sm border border-white/20"
            >
              <Play className="w-5 h-5 ml-0.5" />
            </Button>
          </div>
        )}

        {soundtrack && (
          <div className="absolute top-2 right-2">
            <div className="w-8 h-8 bg-primary/80 rounded-full flex items-center justify-center backdrop-blur-sm">
              <Music className="w-4 h-4 text-white" />
            </div>
          </div>
        )}
      </div>

      {/* Book Info */}
      <div className="space-y-2">
        <h3 className="text-white font-semibold text-sm line-clamp-2">{book.title}</h3>
        <p className="text-white/70 text-xs">by {book.author}</p>
        <p className="text-white/60 text-xs">{book.genre}</p>
        
        {soundtrack && (
          <div className="flex items-center space-x-2 pt-2">
            <div className="flex items-center space-x-1">
              <Music className="w-3 h-3 text-accent" />
              <span className="text-accent text-xs font-medium">
                {soundtrack.tracks?.length || 0} tracks
              </span>
            </div>
            <div className="text-white/60 text-xs">
              • {soundtrack.moodTags?.[0] || 'Atmospheric'}
            </div>
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex items-center justify-between pt-3 mt-3 border-t border-white/10">
        <div className="flex items-center space-x-2">
          {soundtrack ? (
            <Button
              onClick={handlePlay}
              size="sm"
              className="bg-primary/20 hover:bg-primary/30 text-primary border border-primary/30"
            >
              <Play className="w-3 h-3 mr-1" />
              Play
            </Button>
          ) : (
            <Button
              size="sm"
              variant="outline"
              className="text-white/70 border-white/20 hover:bg-white/10 text-xs"
            >
              Generate
            </Button>
          )}
        </div>
        
        <Button
          variant="ghost"
          size="sm"
          className="text-white/60 hover:text-white hover:bg-white/10"
        >
          <Heart className="w-3 h-3" />
        </Button>
      </div>
    </div>
  )
}

export default BookCard