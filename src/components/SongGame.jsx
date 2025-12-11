import { useState, useEffect, useRef } from 'react'
import './SongGame.css'

function SongGame() {
  const [songs, setSongs] = useState([])
  const [currentSong, setCurrentSong] = useState(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [showAnswer, setShowAnswer] = useState(false)
  const [loading, setLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const audioRef = useRef(null)
  const intervalRef = useRef(null)
  const animationFrameRef = useRef(null)

  useEffect(() => {
    // Load metadata.json
    const baseUrl = import.meta.env.BASE_URL
    fetch(`${baseUrl}musics/metadata.json`)
      .then(res => res.json())
      .then(data => {
        setSongs(data.music || [])
        setLoading(false)
        if (data.music && data.music.length > 0) {
          selectRandomSong(data.music)
        }
      })
      .catch(err => {
        console.error('Error loading metadata:', err)
        setLoading(false)
      })
  }, [])

  const selectSong = (song) => {
    setCurrentSong(song)
    setShowAnswer(false)
    
    // Load the audio file
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
    if (intervalRef.current) {
      clearTimeout(intervalRef.current)
    }
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current)
    }
    
    const baseUrl = import.meta.env.BASE_URL
    const audio = new Audio(`${baseUrl}musics/${song.path}`)
    audioRef.current = audio
    
    // Wait for audio to load, then play a random section
    audio.addEventListener('loadedmetadata', () => {
      setDuration(audio.duration)
      playRandomSection(audio)
    })
    
    audio.addEventListener('timeupdate', () => {
      if (audioRef.current) {
        setCurrentTime(audioRef.current.currentTime)
      }
    })
    
    audio.addEventListener('play', () => {
      animationFrameRef.current = requestAnimationFrame(updateProgress)
    })
    
    audio.addEventListener('pause', () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
      if (audioRef.current) {
        setCurrentTime(audioRef.current.currentTime)
      }
    })
    
    audio.addEventListener('ended', () => {
      setIsPlaying(false)
      if (intervalRef.current) {
        clearTimeout(intervalRef.current)
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    })
  }

  const updateProgress = () => {
    if (audioRef.current && !audioRef.current.paused) {
      setCurrentTime(audioRef.current.currentTime)
      animationFrameRef.current = requestAnimationFrame(updateProgress)
    }
  }

  const selectRandomSong = (songsList) => {
    if (songsList.length === 0) return
    
    const randomSong = songsList[Math.floor(Math.random() * songsList.length)]
    selectSong(randomSong)
  }

  const selectSongByIndex = (index) => {
    if (songs.length > 0 && index >= 0 && index < songs.length) {
      selectSong(songs[index])
    }
  }

  const playRandomSection = (audio) => {
    const audioDuration = audio.duration
    // Play a 15-second section (or shorter if song is shorter)
    const sectionLength = Math.min(15, audioDuration * 0.3)
    const maxStartTime = Math.max(0, audioDuration - sectionLength)
    const startTime = Math.random() * maxStartTime
    
    audio.currentTime = startTime
    audio.play()
    setIsPlaying(true)
    
    // Music will continue playing - no auto-pause
  }

  const handleNextSong = () => {
    if (songs.length > 0) {
      selectRandomSong(songs)
    }
  }

  const handleReveal = () => {
    setShowAnswer(true)
    // Cancel the timeout that would stop playback
    if (intervalRef.current) {
      clearTimeout(intervalRef.current)
      intervalRef.current = null
    }
    // Keep playing and let it play the full song
    if (audioRef.current && !isPlaying) {
      audioRef.current.play()
      setIsPlaying(true)
    }
  }

  const handlePlayAgain = () => {
    if (audioRef.current && currentSong) {
      playRandomSection(audioRef.current)
    }
  }

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause()
        setIsPlaying(false)
      } else {
        audioRef.current.play()
        setIsPlaying(true)
      }
    }
  }

  const handleSeek = (e) => {
    if (audioRef.current && duration > 0) {
      const rect = e.currentTarget.getBoundingClientRect()
      const percent = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
      const newTime = percent * duration
      audioRef.current.currentTime = newTime
      setCurrentTime(newTime)
    }
  }

  const formatTime = (seconds) => {
    if (isNaN(seconds)) return '0:00'
    const mins = Math.floor(seconds / 60)
    const secs = Math.floor(seconds % 60)
    return `${mins}:${secs.toString().padStart(2, '0')}`
  }

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause()
        audioRef.current = null
      }
      if (intervalRef.current) {
        clearTimeout(intervalRef.current)
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  if (loading) {
    return <div className="loading">Loading songs...</div>
  }

  if (songs.length === 0) {
    return <div className="error">No songs found in metadata.json</div>
  }

  const sortedSongs = [...songs].sort((a, b) => a.name.localeCompare(b.name))

  return (
    <div className="song-game">
      <div className="sidebar">
        <h3>Track List</h3>
        <div className="track-list">
          {sortedSongs.map((song, index) => {
            const originalIndex = songs.findIndex(s => s.path === song.path)
            return (
              <button
                key={originalIndex}
                className="track-item"
                onClick={() => selectSongByIndex(originalIndex)}
              >
                {song.name}
              </button>
            )
          })}
        </div>
      </div>
      <div className="game-container">
        {currentSong && (
          <>
            <div className="audio-section">
              <div className="player-controls">
                <button 
                  onClick={handlePlayPause} 
                  className="play-pause-button"
                >
                  {isPlaying ? '⏸️ Pause' : '▶️ Play'}
                </button>
                {!showAnswer && (
                  <button onClick={handlePlayAgain} className="play-button">
                    🔄 Play Random Section
                  </button>
                )}
              </div>
              
              <div className="progress-container">
                <div 
                  className="progress-bar" 
                  onClick={handleSeek}
                >
                  <div 
                    className="progress-fill" 
                    style={{ width: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                  />
                  <div 
                    className="progress-handle"
                    style={{ left: `${duration > 0 ? (currentTime / duration) * 100 : 0}%` }}
                  />
                </div>
                <div className="time-display">
                  <span>{formatTime(currentTime)}</span>
                  <span>{formatTime(duration)}</span>
                </div>
              </div>
            </div>

            <div className="controls">
              <button 
                onClick={handleReveal} 
                className="reveal-button"
                disabled={showAnswer}
              >
                {showAnswer ? '✓ Revealed' : '🔍 Show Answer'}
              </button>
              
              <button 
                onClick={handleNextSong} 
                className="next-button"
              >
                ➡️ Next Song
              </button>
            </div>

            {showAnswer && currentSong && (
              <div className="answer-card">
                <h2>Song Information</h2>
                <div className="answer-details">
                  <p><strong>Title:</strong> {currentSong.name}</p>
                  <p><strong>Artist:</strong> {currentSong.artist}</p>
                  <p><strong>Year:</strong> {currentSong.year}</p>
                  <p><strong>Genre:</strong> {currentSong.genre}</p>
                </div>
                {currentSong.moreInfo && currentSong.moreInfo.length > 0 && (
                  <div className="more-info">
                    <h3>More Information</h3>
                    <ul>
                      {currentSong.moreInfo.map((info, index) => (
                        <li key={index}>{info}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default SongGame

