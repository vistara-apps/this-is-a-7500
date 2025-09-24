import React, { useState } from 'react'
import { Play, Pause, SkipBack, SkipForward, Volume2, X, Heart, Share2 } from 'lucide-react'
import Button from './ui/Button'

const Player = ({ soundtrack, onClose }) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTrack, setCurrentTrack] = useState(0)
  const [isExpanded, setIsExpanded] = useState(false)
  const [volume, setVolume] = useState(75)
  const [progress, setProgress] = useState(0)

  if (!soundtrack) return null

  const tracks = soundtrack.tracks || []
  const currentTrackData = tracks[currentTrack]

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
  }

  const nextTrack = () => {
    setCurrentTrack((prev) => (prev + 1) % tracks.length)
  }

  const prevTrack = () => {
    setCurrentTrack((prev) => (prev - 1 + tracks.length) % tracks.length)
  }

  return (
    <div className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-300 ${
      isExpanded ? 'h-96' : 'h-20'
    }`}>
      <div className="glass-effect border-t border-white/10 h-full flex flex-col">
        {isExpanded && (
          <div className="flex-1 p-6 overflow-y-auto">
            <div className="max-w-4xl mx-auto">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-xl font-semibold text-white">{soundtrack.playlistName}</h3>
                  <p className="text-white/70">{soundtrack.bookTitle}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                    <Share2 className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-white font-medium mb-4">Playlist ({tracks.length} tracks)</h4>
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {tracks.map((track, index) => (
                      <div
                        key={index}
                        onClick={() => setCurrentTrack(index)}
                        className={`p-3 rounded-lg cursor-pointer transition-all ${
                          index === currentTrack
                            ? 'bg-primary/20 border border-primary/30'
                            : 'bg-white/5 hover:bg-white/10'
                        }`}
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-md flex items-center justify-center">
                            <span className="text-white text-sm font-medium">{index + 1}</span>
                          </div>
                          <div className="flex-1">
                            <div className="text-white text-sm font-medium">{track.title}</div>
                            <div className="text-white/60 text-xs">{track.artist}</div>
                          </div>
                          <div className="text-white/60 text-xs">{track.duration}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-white font-medium mb-4">Mood & Tags</h4>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {soundtrack.moodTags?.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-primary/20 text-primary text-xs rounded-full border border-primary/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <h4 className="text-white font-medium mb-4">Scene Tags</h4>
                  <div className="flex flex-wrap gap-2">
                    {soundtrack.sceneTags?.map((tag, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-accent/20 text-accent text-xs rounded-full border border-accent/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Mini Player */}
        <div className="h-20 flex items-center px-4 sm:px-6">
          <div className="flex items-center space-x-4 flex-1">
            {/* Current Track Info */}
            <div 
              className="flex items-center space-x-3 flex-1 cursor-pointer"
              onClick={() => setIsExpanded(!isExpanded)}
            >
              <div className="w-12 h-12 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white text-sm font-medium">{currentTrack + 1}</span>
              </div>
              <div className="hidden sm:block flex-1 min-w-0">
                <div className="text-white text-sm font-medium truncate">
                  {currentTrackData?.title || 'Select a track'}
                </div>
                <div className="text-white/60 text-xs truncate">
                  {currentTrackData?.artist || soundtrack.playlistName}
                </div>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center space-x-2">
              <Button
                variant="ghost"
                size="sm"
                onClick={prevTrack}
                disabled={tracks.length === 0}
                className="text-white hover:bg-white/10"
              >
                <SkipBack className="w-4 h-4" />
              </Button>
              <Button
                onClick={togglePlay}
                disabled={tracks.length === 0}
                className="w-10 h-10 bg-white/20 hover:bg-white/30 text-white rounded-full"
              >
                {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
              </Button>
              <Button
                variant="ghost"
                size="sm"
                onClick={nextTrack}
                disabled={tracks.length === 0}
                className="text-white hover:bg-white/10"
              >
                <SkipForward className="w-4 h-4" />
              </Button>
            </div>

            {/* Volume & Close */}
            <div className="flex items-center space-x-2">
              <div className="hidden md:flex items-center space-x-2">
                <Volume2 className="w-4 h-4 text-white/70" />
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={volume}
                  onChange={(e) => setVolume(e.target.value)}
                  className="w-16 h-1 bg-white/20 rounded-lg appearance-none cursor-pointer"
                />
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-white/70 hover:text-white hover:bg-white/10"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="h-1 bg-white/20 relative">
          <div 
            className="h-full bg-gradient-to-r from-primary to-accent transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  )
}

export default Player