import { useRef, useEffect, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  className?: string;
  enableHoverSound?: boolean;
  showControls?: boolean;
  overlayContent?: React.ReactNode;
}

const VideoPlayer = ({ 
  src, 
  poster, 
  className = '', 
  enableHoverSound = true,
  showControls = false,
  overlayContent 
}: VideoPlayerProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Detect mobile devices
    const checkMobile = () => {
      setIsMobile(window.matchMedia('(max-width: 768px)').matches || 
                  ('ontouchstart' in window));
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Configuration initiale
    video.muted = true;
    video.loop = true;
    video.playsInline = true;
    
    // Tenter de lancer la lecture automatique
    const playVideo = async () => {
      try {
        await video.play();
      } catch (error) {
        console.log('Autoplay bloque, attente interaction utilisateur');
      }
    };

    playVideo();
  }, []);

  const handleMouseEnter = () => {
    if (!enableHoverSound || isMobile) return;
    
    const video = videoRef.current;
    if (!video) return;

    setIsHovered(true);
    video.muted = false;
    setIsMuted(false);
  };

  const handleMouseLeave = () => {
    if (!enableHoverSound || isMobile) return;
    
    const video = videoRef.current;
    if (!video) return;

    setIsHovered(false);
    video.muted = true;
    setIsMuted(true);
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    const newMutedState = !video.muted;
    video.muted = newMutedState;
    setIsMuted(newMutedState);
  };

  return (
    <div 
      className={`relative group overflow-hidden ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <video
        ref={videoRef}
        src={src}
        poster={poster}
        className="w-full h-full object-cover"
        muted
        loop
        playsInline
        controls={showControls}
      />
      
      {overlayContent && (
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent pointer-events-none">
          {overlayContent}
        </div>
      )}

      {/* Indicateur audio hover (desktop uniquement) */}
      {enableHoverSound && !isMobile && (
        <div className={`absolute bottom-4 right-4 bg-white/10 backdrop-blur-sm rounded-full p-3 transition-all duration-300 ${
          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
        }`}>
          <Volume2 className="w-5 h-5 text-white" />
        </div>
      )}

      {/* Bouton mute/unmute (mobile + contrôle manuel) */}
      <button
        onClick={toggleMute}
        className="absolute top-4 right-4 bg-white/20 hover:bg-white/30 backdrop-blur-sm rounded-full p-2 transition-all duration-200 z-10"
        aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
      >
        {isMuted ? (
          <VolumeX className="w-5 h-5 text-white" />
        ) : (
          <Volume2 className="w-5 h-5 text-white" />
        )}
      </button>

      {/* Indicateur hover pour desktop */}
      {enableHoverSound && !isMobile && (
        <div className={`absolute inset-0 pointer-events-none transition-all duration-300 ${
          isHovered ? 'ring-4 ring-purple-500/50' : ''
        }`} />
      )}
    </div>
  );
};

export default VideoPlayer;
