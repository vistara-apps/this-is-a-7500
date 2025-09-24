import React, { useState } from 'react'
import { User, Music, BookOpen, TrendingUp, Download, Share2, Edit } from 'lucide-react'
import Button from './ui/Button'
import PlaylistList from './PlaylistList'

const CreatorProfile = ({ user, soundtracks, onPlaySoundtrack }) => {
  const [activeTab, setActiveTab] = useState('soundtracks')

  const stats = {
    totalSoundtracks: soundtracks.length,
    totalPlays: soundtracks.reduce((acc, s) => acc + (s.plays || 0), 0),
    followers: 142,
    engagement: '8.4%'
  }

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Profile Header */}
        <div className="glass-effect rounded-xl p-8 mb-8">
          <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6">
            {/* Avatar */}
            <div className="w-24 h-24 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center flex-shrink-0">
              <span className="text-2xl font-bold text-white">
                {user?.username?.charAt(0).toUpperCase() || 'U'}
              </span>
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center sm:text-left">
              <div className="flex flex-col sm:flex-row sm:items-center sm:space-x-4 mb-2">
                <h1 className="text-2xl sm:text-3xl font-bold text-white">
                  {user?.username || 'Creator Profile'}
                </h1>
                <span className="text-accent text-sm font-medium bg-accent/20 px-3 py-1 rounded-full inline-block mt-2 sm:mt-0">
                  Creator
                </span>
              </div>
              <p className="text-white/70 mb-4">
                Crafting immersive soundscapes for literary adventures
              </p>
              <div className="flex flex-wrap justify-center sm:justify-start gap-4 text-sm">
                <div className="text-white/60">
                  <span className="text-white font-medium">{stats.totalSoundtracks}</span> Soundtracks
                </div>
                <div className="text-white/60">
                  <span className="text-white font-medium">{stats.totalPlays}</span> Total Plays
                </div>
                <div className="text-white/60">
                  <span className="text-white font-medium">{stats.followers}</span> Followers
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center space-x-2">
              <Button
                variant="outline"
                size="sm"
                className="text-white border-white/30 hover:bg-white/10"
              >
                <Edit className="w-4 h-4 mr-2" />
                Edit Profile
              </Button>
              <Button
                variant="ghost"
                size="sm"
                className="text-white hover:bg-white/10"
              >
                <Share2 className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="glass-effect rounded-lg p-4 text-center">
            <div className="w-10 h-10 bg-primary/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <Music className="w-5 h-5 text-primary" />
            </div>
            <div className="text-white text-lg font-semibold">{stats.totalSoundtracks}</div>
            <div className="text-white/60 text-sm">Soundtracks</div>
          </div>
          <div className="glass-effect rounded-lg p-4 text-center">
            <div className="w-10 h-10 bg-accent/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-accent" />
            </div>
            <div className="text-white text-lg font-semibold">{stats.totalPlays}</div>
            <div className="text-white/60 text-sm">Total Plays</div>
          </div>
          <div className="glass-effect rounded-lg p-4 text-center">
            <div className="w-10 h-10 bg-purple-400/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <User className="w-5 h-5 text-purple-400" />
            </div>
            <div className="text-white text-lg font-semibold">{stats.followers}</div>
            <div className="text-white/60 text-sm">Followers</div>
          </div>
          <div className="glass-effect rounded-lg p-4 text-center">
            <div className="w-10 h-10 bg-orange-400/20 rounded-lg flex items-center justify-center mx-auto mb-2">
              <TrendingUp className="w-5 h-5 text-orange-400" />
            </div>
            <div className="text-white text-lg font-semibold">{stats.engagement}</div>
            <div className="text-white/60 text-sm">Engagement</div>
          </div>
        </div>

        {/* Tabs */}
        <div className="glass-effect rounded-xl p-6">
          <div className="flex space-x-6 mb-6 border-b border-white/10">
            <button
              onClick={() => setActiveTab('soundtracks')}
              className={`pb-3 px-1 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'soundtracks'
                  ? 'text-white border-primary'
                  : 'text-white/60 border-transparent hover:text-white/80'
              }`}
            >
              My Soundtracks
            </button>
            <button
              onClick={() => setActiveTab('analytics')}
              className={`pb-3 px-1 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'analytics'
                  ? 'text-white border-primary'
                  : 'text-white/60 border-transparent hover:text-white/80'
              }`}
            >
              Analytics
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className={`pb-3 px-1 text-sm font-medium transition-colors border-b-2 ${
                activeTab === 'settings'
                  ? 'text-white border-primary'
                  : 'text-white/60 border-transparent hover:text-white/80'
              }`}
            >
              Settings
            </button>
          </div>

          {/* Tab Content */}
          {activeTab === 'soundtracks' && (
            <div>
              {soundtracks.length > 0 ? (
                <PlaylistList
                  soundtracks={soundtracks}
                  onPlaySoundtrack={onPlaySoundtrack}
                  variant="creatorOwned"
                />
              ) : (
                <div className="text-center py-12">
                  <Music className="w-16 h-16 text-white/50 mx-auto mb-4" />
                  <h3 className="text-xl font-semibold text-white mb-2">No soundtracks yet</h3>
                  <p className="text-white/70 mb-6">Start creating soundtracks to see them here</p>
                  <Button
                    className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white"
                  >
                    <Music className="w-4 h-4 mr-2" />
                    Create Soundtrack
                  </Button>
                </div>
              )}
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="text-center py-12">
                <TrendingUp className="w-16 h-16 text-white/50 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Analytics Dashboard</h3>
                <p className="text-white/70">Detailed analytics coming soon</p>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div className="text-center py-12">
                <User className="w-16 h-16 text-white/50 mx-auto mb-4" />
                <h3 className="text-xl font-semibold text-white mb-2">Profile Settings</h3>
                <p className="text-white/70">Customization options coming soon</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}

export default CreatorProfile