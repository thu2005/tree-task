import React, { useState, useEffect, useRef } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';
import Select from '../../../components/ui/Select';

const PomodoroTimer = ({ taskTitle }) => {
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes
  const [isActive, setIsActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [sessionType, setSessionType] = useState('work');
  const [completedSessions, setCompletedSessions] = useState(0);
  const [backgroundMusic, setBackgroundMusic] = useState('none');
  const [customYouTubeUrl, setCustomYouTubeUrl] = useState('');
  const [showCustomInput, setShowCustomInput] = useState(false);
  const [selectedSongIndex, setSelectedSongIndex] = useState(0);
  const intervalRef = useRef(null);
  const audioRef = useRef(null);

  // Curated music library with focus music and Vpop
  const musicLibrary = {
    'focus': [
      { id: 'jfKfPfyJRdk', title: 'Lofi Hip Hop Radio - beats to relax/study to' },
      { id: 'nDq6TstdEi8', title: 'Rain Sounds for Sleeping & Studying' },
      { id: 'ZXtimhT-ff4', title: 'White Noise for Focus' },
      { id: 'jgpJVI3tDbY', title: 'Classical Music for Studying & Brain Power' }
    ],
    'vpop': [
      { id: 'q0tvU2MFyVA', title: 'Những ngày trời bao la' },
      { id: 'UVmWLJVMBa8', title: 'Hẹn một mai' },
      { id: 'kzum5w6AtNQ', title: 'Playlist yêu đời của Bùi Công Nam' },
      { id: 'JgTZvDbaTtg', title: 'Một đời' },
      { id: 'IADhKnmQMtk', title: 'Giữ cho anh ngày hôm qua' },
      { id: 'fgpwTxIv76Q', title: 'Nhắm mắt thấy mùa hè' },
      { id: 'DQDu60-C-ns', title: 'Cảm ơn và xin lỗi' },
      { id: 'V1v5mAOgTJg', title: 'Nếu một mai tôi bay lên trời' },
      { id: 'f6QZrDBES-w', title: 'Playlist chữa lành tâm hồn' },
      { id: 'K_Edn8JNpns', title: 'Vẽ lại bức tranh' },
      { id: '4Q2LT8X2cM8', title: 'Bảo tàng của nuối tiếc (Full Album Experience)' },
      { id: 'DunmJ8xya4U', title: 'Playlist chill của Chillies, Vũ' }
    ]
  };

  const sessionOptions = [
    { value: 'work', label: 'Work Session (25 min)' }, // Back to 25 minutes
    { value: 'short-break', label: 'Short Break (5 min)' },
    { value: 'long-break', label: 'Long Break (15 min)' }
  ];

  const musicOptions = [
    { value: 'none', label: 'No Music' },
    { value: 'focus', label: 'Focus Music (Lo-fi, Classical, Nature)' },
    { value: 'vpop', label: 'Vietnamese Pop (Vpop)' },
    { value: 'custom', label: 'Search YouTube' }
  ];

  const getSessionDuration = (type) => {
    switch (type) {
      case 'work': return 25 * 60; // Back to 25 minutes
      case 'short-break': return 5 * 60;
      case 'long-break': return 15 * 60;
      default: return 25 * 60; // Back to 25 minutes default
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins?.toString()?.padStart(2, '0')}:${secs?.toString()?.padStart(2, '0')}`;
  };

  // Extract YouTube video ID from various URL formats
  const extractYouTubeId = (url) => {
    const regExp = /^.*((youtu.be\/)|(v\/)|(\/u\/\w\/)|(embed\/)|(watch\?))\??v?=?([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[7].length === 11) ? match[7] : null;
  };

  // Get the current video ID to display
  const getCurrentVideoId = () => {
    if (backgroundMusic === 'custom' && customYouTubeUrl) {
      const extractedId = extractYouTubeId(customYouTubeUrl);
      return extractedId || customYouTubeUrl; // If extraction fails, assume it's already an ID
    }
    
    if (backgroundMusic !== 'none' && musicLibrary[backgroundMusic]) {
      const songs = musicLibrary[backgroundMusic];
      return songs[selectedSongIndex]?.id || songs[0]?.id;
    }
    
    return null;
  };

  const getCurrentSong = () => {
    if (backgroundMusic !== 'none' && backgroundMusic !== 'custom' && musicLibrary[backgroundMusic]) {
      const songs = musicLibrary[backgroundMusic];
      return songs[selectedSongIndex] || songs[0];
    }
    return null;
  };

  const handleCustomUrlChange = (url) => {
    setCustomYouTubeUrl(url);
  };

  const handleMusicChange = (musicType) => {
    setBackgroundMusic(musicType);
    if (musicType === 'custom') {
      setShowCustomInput(true);
    } else {
      setShowCustomInput(false);
      setCustomYouTubeUrl('');
    }
  };

  const startTimer = () => {
    setIsActive(true);
    setIsPaused(false);
  };

  const pauseTimer = () => {
    setIsActive(false);
    setIsPaused(true);
  };

  const resetTimer = () => {
    setIsActive(false);
    setIsPaused(false);
    setTimeLeft(getSessionDuration(sessionType));
  };

  // YouTube player functions
  const getYouTubeEmbedUrl = () => {
    const videoId = getCurrentVideoId();
    if (!videoId) return '';
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&loop=1&playlist=${videoId}&controls=1&modestbranding=1&rel=0`;
  };

  const playBackgroundMusic = () => {
    // YouTube player will be handled by the iframe in the UI
    // No need for manual play/stop since user can control directly
  };

  const stopBackgroundMusic = () => {
    // YouTube player will be handled by the iframe in the UI
    // User can pause directly on YouTube player
  };

  const playNotificationSound = () => {
    // Create a simple beep sound using Web Audio API
    try {
      const audioContext = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);
      
      oscillator.frequency.value = 800; // 800 Hz tone
      gainNode.gain.value = 0.1; // Low volume
      
      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.5); // Play for 0.5 seconds
    } catch (error) {
      console.log('Notification sound failed:', error);
    }
  };

  const handleSessionChange = (newSessionType) => {
    setSessionType(newSessionType);
    setTimeLeft(getSessionDuration(newSessionType));
    setIsActive(false);
    setIsPaused(false);
  };

  useEffect(() => {
    if (isActive && timeLeft > 0) {
      intervalRef.current = setInterval(() => {
        setTimeLeft(timeLeft => timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      setIsPaused(false);
      playNotificationSound(); // Play notification beep
      
      if (sessionType === 'work') {
        setCompletedSessions(prev => prev + 1);
        // Trigger water drop reward
        window.dispatchEvent(new CustomEvent('taskCompleted'));
      }
      
      // Auto-switch to break after work session
      if (sessionType === 'work') {
        const nextSession = completedSessions > 0 && (completedSessions + 1) % 4 === 0 
          ? 'long-break' :'short-break';
        handleSessionChange(nextSession);
      }
    } else {
      clearInterval(intervalRef?.current);
    }

    return () => clearInterval(intervalRef?.current);
  }, [isActive, timeLeft, sessionType, completedSessions]);

  const progress = ((getSessionDuration(sessionType) - timeLeft) / getSessionDuration(sessionType)) * 100;

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-semibold text-foreground">Pomodoro Timer</h2>
        <div className="flex items-center space-x-2 text-sm text-muted-foreground">
          <Icon name="Trophy" size={16} />
          <span>{completedSessions} sessions completed</span>
        </div>
      </div>
      {/* Timer Display */}
      <div className="text-center mb-6">
        <div className="relative inline-block">
          <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 120 120">
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="var(--color-border)"
              strokeWidth="8"
              fill="transparent"
            />
            <circle
              cx="60"
              cy="60"
              r="54"
              stroke="var(--color-primary)"
              strokeWidth="8"
              fill="transparent"
              strokeDasharray={`${2 * Math.PI * 54}`}
              strokeDashoffset={`${2 * Math.PI * 54 * (1 - progress / 100)}`}
              className="progress-transition"
            />
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{formatTime(timeLeft)}</div>
              <div className="text-xs text-muted-foreground capitalize">{sessionType?.replace('-', ' ')}</div>
            </div>
          </div>
        </div>
      </div>
      {/* Controls */}
      <div className="flex items-center justify-center space-x-3 mb-6">
        {!isActive && !isPaused ? (
          <Button
            variant="default"
            onClick={startTimer}
            iconName="Play"
            iconPosition="left"
            size="lg"
          >
            Start
          </Button>
        ) : isActive ? (
          <Button
            variant="outline"
            onClick={pauseTimer}
            iconName="Pause"
            iconPosition="left"
            size="lg"
          >
            Pause
          </Button>
        ) : (
          <Button
            variant="default"
            onClick={startTimer}
            iconName="Play"
            iconPosition="left"
            size="lg"
          >
            Resume
          </Button>
        )}

        <Button
          variant="outline"
          onClick={resetTimer}
          iconName="RotateCcw"
          size="lg"
        >
          Reset
        </Button>
      </div>
      {/* Session Type Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <Select
          label="Session Type"
          options={sessionOptions}
          value={sessionType}
          onChange={handleSessionChange}
          disabled={isActive}
        />

        <Select
          label="Background Music"
          options={musicOptions}
          value={backgroundMusic}
          onChange={handleMusicChange}
        />
      </div>
      
      {/* Song Selection */}
      {backgroundMusic !== 'none' && backgroundMusic !== 'custom' && musicLibrary[backgroundMusic] && (
        <div className="mb-4">
          <div className="bg-muted rounded-lg p-4">
            <label className="block text-sm font-medium text-foreground mb-3">
              <div className="flex items-center space-x-2">
                <Icon name="Music" size={16} color="var(--color-primary)" />
                <span>Choose your {backgroundMusic === 'focus' ? 'Focus Music' : 'Vpop Song'}</span>
              </div>
            </label>
            <div className="space-y-2">
              {musicLibrary[backgroundMusic].map((song, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedSongIndex(index)}
                  className={`w-full text-left p-3 rounded-lg border transition-all ${
                    selectedSongIndex === index
                      ? 'border-primary bg-primary/10 text-primary'
                      : 'border-border bg-background text-foreground hover:border-primary/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <Icon 
                      name={selectedSongIndex === index ? "Play" : "Music"} 
                      size={16} 
                      color={selectedSongIndex === index ? "var(--color-primary)" : "var(--color-muted-foreground)"}
                    />
                    <span className="font-medium truncate">{song.title}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
      
      {/* Custom YouTube URL Input */}
      {showCustomInput && (
        <div className="mb-4">
          <div className="bg-muted rounded-lg p-4">
            <label className="block text-sm font-medium text-foreground mb-2">
              <div className="flex items-center space-x-2">
                <Icon name="Search" size={16} color="var(--color-primary)" />
                <span>YouTube URL or Video ID</span>
              </div>
            </label>
            <input
              type="text"
              value={customYouTubeUrl}
              onChange={(e) => handleCustomUrlChange(e.target.value)}
              placeholder="Paste YouTube URL (e.g., https://youtu.be/abc123) or Video ID (e.g., abc123)"
              className="w-full px-3 py-2 border border-border rounded-lg bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
            <p className="text-xs text-muted-foreground mt-2 flex items-center">
              <Icon name="Lightbulb" className="w-4 h-4 mr-1" />
              Copy any YouTube video URL and paste it here, or just paste the video ID
            </p>
          </div>
        </div>
      )}
      
      {/* YouTube Music Player */}
      {backgroundMusic !== 'none' && backgroundMusic !== 'custom' && (
        <div className="mb-4">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="Music" size={16} color="var(--color-primary)" />
              <div className="flex-1">
                <span className="text-sm font-medium text-foreground capitalize">
                  {backgroundMusic === 'focus' ? 'Focus Music' : 'Vietnamese Pop'}
                </span>
                {getCurrentSong() && (
                  <p className="text-xs text-muted-foreground truncate">
                    Now playing: {getCurrentSong().title}
                  </p>
                )}
              </div>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src={getYouTubeEmbedUrl()}
                title={`${backgroundMusic} music`}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg"
              ></iframe>
            </div>
            <p className="text-xs text-muted-foreground mt-2 flex items-center">
              <Icon name="Lightbulb" className="w-4 h-4 mr-1" />
              You can search for your preferred {backgroundMusic.replace('-', ' ')} music on YouTube and play it while working
            </p>
          </div>
        </div>
      )}
      
      {/* Custom YouTube Music Player */}
      {backgroundMusic === 'custom' && customYouTubeUrl && getCurrentVideoId() && (
        <div className="mb-4">
          <div className="bg-muted rounded-lg p-4">
            <div className="flex items-center space-x-2 mb-3">
              <Icon name="Music" size={16} color="var(--color-primary)" />
              <span className="text-sm font-medium text-foreground">
                Your Custom Music
              </span>
            </div>
            <div className="aspect-video rounded-lg overflow-hidden">
              <iframe
                width="100%"
                height="100%"
                src={getYouTubeEmbedUrl()}
                title="Custom music"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="rounded-lg"
              ></iframe>
            </div>
            <p className="text-xs text-muted-foreground mt-2 flex items-center space-x-1">
              <Icon name="Music" size={12} />
              <span>Playing your custom YouTube music</span>
            </p>
          </div>
        </div>
      )}
      
      {/* Current Task Info */}
      <div className="bg-muted rounded-lg p-4">
        <div className="flex items-center space-x-2 mb-2">
          <Icon name="Target" size={16} color="var(--color-primary)" />
          <span className="text-sm font-medium text-foreground">Working on:</span>
        </div>
        <p className="text-sm text-muted-foreground truncate">{taskTitle}</p>
      </div>
      {/* Session Stats */}
      {completedSessions > 0 && (
        <div className="mt-4 pt-4 border-t border-border">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold text-primary">{completedSessions}</div>
              <div className="text-xs text-muted-foreground">Sessions</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-success">
                {Math.floor(completedSessions * 25 / 60)}h {(completedSessions * 25) % 60}m
              </div>
              <div className="text-xs text-muted-foreground">Focus Time</div>
            </div>
            <div>
              <div className="text-lg font-semibold text-warning">
                {Math.floor(completedSessions / 4)}
              </div>
              <div className="text-xs text-muted-foreground">Long Breaks</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default PomodoroTimer;