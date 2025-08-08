import { useState, useEffect, useMemo } from "react";
import "./clock.css";

function MyEffect() {
  const [time, setTime] = useState(new Date());
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = String(time.getHours()).padStart(2, "0");
  const minutes = String(time.getMinutes()).padStart(2, "0");
  const seconds = String(time.getSeconds()).padStart(2, "0");
  const ampm = time.getHours() >= 12 ? "PM" : "AM";

  // Pre-generate particle positions to avoid Math.random() during render
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: i * 0.5
    }));
  }, []);

  return (
    <div className="extreme-clock-wrapper">
      <div 
        className={`extreme-clock-container ${isHovered ? 'hovered' : ''}`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Background effects */}
        <div className="background-effects">
          <div className="floating-orbs">
            <div className="orb orb-1"></div>
            <div className="orb orb-2"></div>
            <div className="orb orb-3"></div>
            <div className="orb orb-4"></div>
            <div className="orb orb-5"></div>
          </div>
          
          <div className="energy-waves">
            <div className="wave wave-1"></div>
            <div className="wave wave-2"></div>
            <div className="wave wave-3"></div>
          </div>
        </div>

        {/* Main clock display */}
        <div className="clock-display">
          <div className="time-container">
            <div className="time-segment hours">
              <span className="segment-label">HOURS</span>
              <span className="segment-value">{hours}</span>
            </div>
            
            <div className="time-separator">
              <span className="separator-dot"></span>
              <span className="separator-dot"></span>
            </div>
            
            <div className="time-segment minutes">
              <span className="segment-label">MINUTES</span>
              <span className="segment-value">{minutes}</span>
            </div>
            
            <div className="time-separator">
              <span className="separator-dot"></span>
              <span className="separator-dot"></span>
            </div>
            
            <div className="time-segment seconds">
              <span className="segment-label">SECONDS</span>
              <span className="segment-value">{seconds}</span>
            </div>
          </div>
          
          <div className="period-indicator">
            <span className="period-text">{ampm}</span>
          </div>
        </div>

        {/* Glow effects */}
        <div className="glow-effects">
          <div className="center-glow"></div>
          <div className="corner-glow corner-1"></div>
          <div className="corner-glow corner-2"></div>
          <div className="corner-glow corner-3"></div>
          <div className="corner-glow corner-4"></div>
        </div>

        {/* Particle system */}
        <div className="particle-system">
          {particles.map((particle) => (
            <div 
              key={particle.id} 
              className="particle" 
              style={{
                animationDelay: `${particle.delay}s`,
                left: `${particle.left}%`,
                top: `${particle.top}%`
              }}
            />
          ))}
        </div>

        {/* Shimmer effect */}
        <div className="shimmer-effect"></div>
      </div>
    </div>
  );
}

export default MyEffect;
