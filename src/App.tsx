import { useState, useEffect, useRef } from 'react';
import { Upload, RotateCcw } from 'lucide-react';
import { Button } from './components/ui/button';

function DateTimeDisplay() {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDate = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { 
      day: '2-digit', 
      month: 'long', 
      year: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options).toUpperCase().replace(',', ',');
  };

  const formatTime = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: true 
    };
    return `- ${date.toLocaleTimeString('en-US', options).toUpperCase()} -`;
  };

  return (
    <div className="content-stretch flex flex-col font-['OPPOSans',_'Inter',_'system-ui',_sans-serif] gap-5 items-center justify-center leading-[0] not-italic relative shrink-0 text-[20px] text-nowrap text-white font-light">
      <div className="relative shrink-0">
        <p className="leading-[normal] text-nowrap whitespace-pre">{formatDate(currentTime)}.</p>
      </div>
      <div className="relative shrink-0">
        <p className="leading-[normal] text-nowrap whitespace-pre">{formatTime(currentTime)}</p>
      </div>
    </div>
  );
}

export default function App() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [backgroundMedia, setBackgroundMedia] = useState<string | null>(null);
  const [mediaType, setMediaType] = useState<'image' | 'video' | null>(null);
  const [showUpload, setShowUpload] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  // Default anime wallpaper
  const defaultBackground = "https://images.unsplash.com/photo-1554310603-d39d43033735?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltZSUyMHdhbGxwYXBlciUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NTYzNTE0NzR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral";

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatDay = (date: Date) => {
    const options: Intl.DateTimeFormatOptions = { weekday: 'long' };
    return date.toLocaleDateString('en-US', options).toUpperCase();
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setBackgroundMedia(url);
      
      if (file.type.startsWith('image/')) {
        setMediaType('image');
      } else if (file.type.startsWith('video/')) {
        setMediaType('video');
      }
      
      setShowUpload(false);
    }
  };

  const resetBackground = () => {
    if (backgroundMedia) {
      URL.revokeObjectURL(backgroundMedia);
    }
    setBackgroundMedia(null);
    setMediaType(null);
    setShowUpload(false);
  };

  const renderBackground = () => {
    if (!backgroundMedia) {
      return (
        <div 
          className="absolute inset-0 bg-center bg-cover bg-no-repeat"
          style={{ backgroundImage: `url('${defaultBackground}')` }}
        />
      );
    }

    if (mediaType === 'video') {
      return (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          src={backgroundMedia}
          autoPlay
          loop
          muted
          playsInline
        />
      );
    }

    return (
      <div 
        className="absolute inset-0 bg-center bg-cover bg-no-repeat"
        style={{ backgroundImage: `url('${backgroundMedia}')` }}
      />
    );
  };

  return (
    <>
      {/* Load custom fonts */}
      <link rel="preconnect" href="https://fonts.cdnfonts.com" />
      <link 
        href="https://fonts.cdnfonts.com/css/anurati" 
        rel="stylesheet" 
      />
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link 
        href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500&display=swap" 
        rel="stylesheet" 
      />
      
      <div className="relative size-full">
        {renderBackground()}
        
        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-black/30" />
        
        {/* Upload Controls */}
        <div className="absolute top-4 right-4 z-10">
          <div className="flex gap-2">
            {!showUpload ? (
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setShowUpload(true)}
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-sm"
              >
                <Upload className="w-4 h-4 mr-2" />
                Upload Background
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-sm"
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Select File
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => setShowUpload(false)}
                  className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-sm"
                >
                  Cancel
                </Button>
              </div>
            )}
            
            {backgroundMedia && (
              <Button
                variant="secondary"
                size="sm"
                onClick={resetBackground}
                className="bg-white/10 hover:bg-white/20 text-white border-white/20 backdrop-blur-sm"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Reset
              </Button>
            )}
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,video/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>

        {/* Main Content */}
        <div className="flex flex-col items-center justify-center relative size-full">
          <div className="box-border content-stretch flex flex-col items-center justify-center p-[200px] relative size-full">
            <div className="font-['Anurati',_'monospace',_sans-serif] leading-[0] not-italic relative shrink-0 text-[72px] text-nowrap text-white tracking-[36px] drop-shadow-lg">
              <p className="leading-[normal] whitespace-pre">{formatDay(currentTime)}</p>
            </div>
            <div className="drop-shadow-lg">
              <DateTimeDisplay />
            </div>
          </div>
        </div>

      </div>
    </>
  );
}