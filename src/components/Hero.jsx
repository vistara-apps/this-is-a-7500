import React from 'react'
import { Sparkles, BookOpen, Music } from 'lucide-react'
import Button from './ui/Button'

const Hero = ({ onGetStarted }) => {
  return (
    <section className="relative py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto text-center">
        {/* Hero Content */}
        <div className="glass-effect rounded-xl p-8 sm:p-12 mb-12 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6">
            Discover Stories Through Sound
          </h1>
          
          <p className="text-lg sm:text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Experience stories like never before with AI-curated soundtracks that match your reading journey
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <Button
              onClick={onGetStarted}
              size="lg"
              className="bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transform transition-all duration-200 hover:scale-105"
            >
              <Music className="w-5 h-5 mr-2" />
              Generate Soundtrack
            </Button>
            
            <Button
              variant="outline"
              size="lg"
              className="text-white border-white/30 hover:bg-white/10 font-semibold px-8 py-3 rounded-lg"
            >
              <BookOpen className="w-5 h-5 mr-2" />
              Explore Books
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-2">50K+</div>
              <div className="text-white/70 text-sm">Books Soundtracked</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-2">10K+</div>
              <div className="text-white/70 text-sm">Active Readers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-bold text-white mb-2">1M+</div>
              <div className="text-white/70 text-sm">Soundtracks Created</div>
            </div>
          </div>
        </div>

        {/* Feature Preview */}
        <div className="glass-effect rounded-xl p-6 max-w-md mx-auto animate-fade-in" style={{animationDelay: '0.2s'}}>
          <div className="text-white/90 text-sm mb-3">Featured Book</div>
          <div className="flex items-center space-x-4">
            <div className="w-12 h-16 bg-gradient-to-br from-orange-400 to-red-500 rounded-md flex items-center justify-center">
              <BookOpen className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1 text-left">
              <div className="text-white font-medium">The Ocean of Time</div>
              <div className="text-white/70 text-sm">Ambient, Ethereal, Deep</div>
            </div>
            <Button size="sm" variant="ghost" className="text-white hover:bg-white/10">
              <Music className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero