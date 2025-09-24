import React from 'react'
import { Play, Heart, Share2, MoreHorizontal, Music, Clock } from 'lucide-react'
import Button from './ui/Button'

const PlaylistList = ({ soundtracks, onPlaySoundtrack, variant = 'default' }) => {
  return (
    <div className="space-y-4">
      {soundtracks.map((soundtrack) => (
        <div
          key={soundtrack.soundtrackId}
          className="bg-white/5 rounded-lg p-4 hover:bg-white/10 transition-all duration-200 group"
        >
          <div className="flex items-center space-x-4">
            {/* Artwork */}
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
              <Music className="w-8 h-8 text-white" />
            </div>

            {/* Playlist Info */}
            <div className="flex-1 min-w-0">
              <h3 className="text-white font-semibold truncate">{soundtrack.playlistName}</h3>
              <p className="text-white/70 text-sm truncate">{soundtrack.bookTitle}</p>
              <div className="flex items-center space-x-4 mt-1">
                <div className="flex items-center space-x-1 text-white/60 text-xs">
                  <Music className="w-3 h-3" />
                  <span>{soundtrack.tracks?.length || 0} tracks</span>
                </div>
                {soundtrack.plays && (
                  <div className="flex items-center space-x-1 text-white/60 text-xs">
                    <span>{soundtrack.plays} plays</span>
                  </div>
                )}
              </div>
            </div>

            {/* Tags */}
            <div className="hidden lg:flex flex-col items-end space-y-1">
              <div className="flex flex-wrap gap-1 justify-end">
                {soundtrack.moodTags?.slice(0, 2).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full border border-primary/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-1 justify-end">
                {soundtrack.sceneTags?.slice(0, 2).map((tag, index) => (
                  <span
                    key={index}
                    className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full border border-accent/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <Button
                onClick={() => onPlaySoundtrack(soundtrack)}
                size="sm"
                className="bg-white/20 hover:bg-white/30 text-white"
              >
                <Play className="w-4 h-4" />
              </Button>
              
              {variant === 'creatorOwned' ? (
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-white/60 hover:text-white hover:bg-white/10"
                >
                  <MoreHorizontal className="w-4 h-4" />
                </Button>
              ) : (
                <>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white/60 hover:text-white hover:bg-white/10"
                  >
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-white/60 hover:text-white hover:bg-white/10"
                  >
                    <Share2 className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>
          </div>

          {/* Mobile Tags */}
          <div className="lg:hidden mt-3 flex flex-wrap gap-2">
            {soundtrack.moodTags?.slice(0, 3).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-primary/20 text-primary text-xs rounded-full border border-primary/30"
              >
                {tag}
              </span>
            ))}
            {soundtrack.sceneTags?.slice(0, 2).map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-accent/20 text-accent text-xs rounded-full border border-accent/30"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

export default PlaylistList