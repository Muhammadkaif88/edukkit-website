import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { RobotCanvas3D } from './components/RobotCanvas3D';
import { CircuitLab } from './components/CircuitLab';
import { KitShowroom } from './components/KitShowroom';
import { RoboticsLab } from './components/RoboticsLab';
import { LearningHub } from './components/LearningHub';
import { KitBuilder } from './components/KitBuilder';
import { HeroRoboticMascot3D } from './components/HeroRoboticMascot3D';
import { CourseOverview } from './components/CourseOverview';
import { Cpu, Rocket, BookOpen, Users, Star, GraduationCap, Wrench, Terminal, Play, Globe, Image as ImageIcon, Mail, Phone, Zap, Settings, Activity } from 'lucide-react';
import './App.css';

// Global Background Animation Component
const FloatingBackgroundIcons: React.FC = () => {
  return (
    <div style={{
      position: 'fixed',
      top: 0,
      left: 0,
      width: '100vw',
      height: '100vh',
      pointerEvents: 'none',
      zIndex: -1,
      overflow: 'hidden',
      opacity: 0.15
    }}>
      <style>{`
        @keyframes float-icon-1 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          33% { transform: translate(30px, -50px) rotate(45deg); }
          66% { transform: translate(-20px, 20px) rotate(-15deg); }
        }
        @keyframes float-icon-2 {
          0%, 100% { transform: translate(0, 0) rotate(0deg); }
          50% { transform: translate(-40px, -30px) rotate(-90deg); }
        }
        @keyframes float-icon-3 {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(20px, 40px) scale(1.2); }
        }
        .bg-icon {
          position: absolute;
          color: var(--accent-cyan);
        }
      `}</style>
      
      <div className="bg-icon" style={{ top: '15%', left: '5%', animation: 'float-icon-1 25s infinite ease-in-out' }}>
        <Cpu size={48} />
      </div>
      <div className="bg-icon" style={{ top: '65%', left: '10%', animation: 'float-icon-2 30s infinite ease-in-out', color: 'var(--accent-purple)' }}>
        <Settings size={64} />
      </div>
      <div className="bg-icon" style={{ top: '40%', right: '8%', animation: 'float-icon-3 22s infinite ease-in-out', color: 'var(--accent-orange)' }}>
        <Zap size={40} />
      </div>
      <div className="bg-icon" style={{ top: '80%', right: '15%', animation: 'float-icon-1 28s infinite ease-in-out reverse' }}>
        <Wrench size={52} />
      </div>
      <div className="bg-icon" style={{ top: '25%', right: '25%', animation: 'float-icon-2 20s infinite ease-in-out', color: 'var(--accent-purple)' }}>
        <Terminal size={36} />
      </div>
      <div className="bg-icon" style={{ top: '85%', left: '40%', animation: 'float-icon-3 26s infinite ease-in-out', color: 'var(--accent-orange)' }}>
        <Activity size={44} />
      </div>
      
      {/* Additional Icons */}
      <div className="bg-icon" style={{ top: '5%', left: '45%', animation: 'float-icon-2 35s infinite ease-in-out reverse', color: 'var(--accent-cyan)' }}>
        <Rocket size={32} />
      </div>
      <div className="bg-icon" style={{ top: '55%', left: '25%', animation: 'float-icon-3 24s infinite ease-in-out', color: 'var(--accent-cyan)' }}>
        <Globe size={48} />
      </div>
      <div className="bg-icon" style={{ top: '10%', right: '12%', animation: 'float-icon-1 32s infinite ease-in-out', color: 'var(--accent-purple)' }}>
        <Cpu size={36} />
      </div>
      <div className="bg-icon" style={{ top: '90%', right: '45%', animation: 'float-icon-2 27s infinite ease-in-out', color: 'var(--accent-orange)' }}>
        <Settings size={50} />
      </div>
      <div className="bg-icon" style={{ top: '35%', left: '70%', animation: 'float-icon-1 21s infinite ease-in-out reverse', color: 'var(--text-secondary)' }}>
        <Terminal size={40} />
      </div>
      <div className="bg-icon" style={{ top: '75%', left: '75%', animation: 'float-icon-3 29s infinite ease-in-out', color: 'var(--accent-cyan)' }}>
        <Zap size={32} />
      </div>
      <div className="bg-icon" style={{ top: '50%', right: '35%', animation: 'float-icon-2 31s infinite ease-in-out', color: 'var(--text-secondary)' }}>
        <Wrench size={42} />
      </div>
      <div className="bg-icon" style={{ top: '20%', left: '20%', animation: 'float-icon-3 26s infinite ease-in-out reverse', color: 'var(--accent-orange)' }}>
        <Activity size={38} />
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<string>('home');

  const handleStartExploring = () => {
    setActiveTab('kits');
  };

  return (
    <div className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', paddingBottom: '40px' }}>
      <FloatingBackgroundIcons />
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      <main className="container" style={{ flexGrow: 1, marginTop: '40px' }}>
        {/* HOMEPAGE VIEW */}
        {activeTab === 'home' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '80px' }}>
            {/* HERO SECTION */}
            <section style={{
              position: 'relative',
              borderRadius: '28px',
              overflow: 'hidden',
              padding: '80px 60px',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              border: '2.5px solid var(--border-cyan)',
              boxShadow: 'var(--shadow-box)',
              minHeight: '520px',
              background: '#0f172a', /* Deep slate fallback */
              transition: 'all 0.3s ease'
            }} className="hero-section">
              <style>{`
                @media (max-width: 900px) {
                  .hero-section {
                    text-align: center;
                    padding: 40px 20px !important;
                    justify-content: center !important;
                  }
                  .hero-actions {
                    justify-content: center;
                  }
                }
              `}</style>

              {/* Autoplaying, Loopable Muted Background Video (Clear, High Opacity) */}
              <video
                autoPlay
                loop
                muted
                playsInline
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  zIndex: 0,
                  pointerEvents: 'none',
                  opacity: 0.85
                }}
              >
                <source src="/edukkit-hero-video.mp4" type="video/mp4" />
              </video>

              {/* Grid overlay lines */}
              <div className="hero-grid-overlay-lines" style={{ opacity: 0.3 }} />

              {/* Semi-transparent dark overlay gradient to pop white texts */}
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, rgba(15, 23, 42, 0.8) 0%, rgba(15, 23, 42, 0.45) 60%, rgba(15, 23, 42, 0.15) 100%)',
                zIndex: 1,
                pointerEvents: 'none'
              }} />

              {/* Animated Robotic Design Elements Background */}
              <div style={{
                position: 'absolute',
                top: 0,
                right: 0,
                width: '100%',
                height: '100%',
                overflow: 'hidden',
                zIndex: 1,
                pointerEvents: 'none',
                opacity: 0.4
              }}>
                <style>{`
                  @keyframes hero-spin {
                    from { transform: rotate(0deg); }
                    to { transform: rotate(360deg); }
                  }
                  @keyframes hero-pulse-glow {
                    0%, 100% { opacity: 0.4; filter: drop-shadow(0 0 4px currentColor); }
                    50% { opacity: 0.8; filter: drop-shadow(0 0 10px currentColor); }
                  }
                  @keyframes robot-walk-across {
                    0% { left: -150px; }
                    100% { left: 110%; }
                  }
                  @keyframes robot-waddle {
                    0%, 100% { transform: translateY(0) rotate(-4deg); }
                    25% { transform: translateY(-15px) rotate(0deg); }
                    50% { transform: translateY(0) rotate(4deg); }
                    75% { transform: translateY(-15px) rotate(0deg); }
                  }
                `}</style>
                {/* Circuit paths */}
                <svg width="100%" height="100%" style={{ position: 'absolute' }}>
                  <path d="M 75% 0 L 75% 30% L 60% 45% L 60% 100%" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5" strokeDasharray="8 16" opacity="0.6">
                    <animate attributeName="stroke-dashoffset" from="100" to="0" dur="4s" repeatCount="indefinite" />
                  </path>
                  <path d="M 85% 100% L 85% 65% L 95% 55% L 95% 0%" fill="none" stroke="var(--accent-purple)" strokeWidth="1.5" strokeDasharray="12 24" opacity="0.6">
                    <animate attributeName="stroke-dashoffset" from="0" to="150" dur="5s" repeatCount="indefinite" />
                  </path>
                  <circle cx="75%" cy="30%" r="4" fill="var(--accent-cyan)">
                    <animate attributeName="r" values="3;6;3" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx="85%" cy="65%" r="4" fill="var(--accent-purple)">
                    <animate attributeName="r" values="3;6;3" dur="2.5s" repeatCount="indefinite" />
                  </circle>
                </svg>

                {/* Rotating Tech Gears */}
                <div style={{
                  position: 'absolute',
                  top: '15%',
                  right: '12%',
                  animation: 'hero-spin 12s linear infinite',
                  color: 'var(--accent-cyan)',
                  opacity: 0.3
                }}>
                  <svg width="180" height="180" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="50" cy="50" r="38" strokeDasharray="8 8" />
                    <circle cx="50" cy="50" r="25" />
                    <circle cx="50" cy="50" r="10" />
                    <line x1="50" y1="12" x2="50" y2="25" />
                    <line x1="50" y1="75" x2="50" y2="88" />
                    <line x1="12" y1="50" x2="25" y2="50" />
                    <line x1="75" y1="50" x2="88" y2="50" />
                  </svg>
                </div>
                
                {/* Secondary Interlocking Gear */}
                <div style={{
                  position: 'absolute',
                  top: '28%',
                  right: '4%',
                  animation: 'hero-spin 18s linear infinite reverse',
                  color: 'var(--accent-purple)',
                  opacity: 0.3
                }}>
                  <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="50" cy="50" r="40" strokeDasharray="15 10" />
                    <circle cx="50" cy="50" r="18" />
                    <polygon points="50,10 60,32 50,28 40,32" />
                    <polygon points="50,90 60,68 50,72 40,68" />
                  </svg>
                </div>
              </div>

              {/* Text content overlaying background video */}
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '24px',
                  position: 'relative',
                  zIndex: 2,
                  textAlign: 'left',
                  maxWidth: '750px',
                  width: '100%'
                }}
              >
                <div>
                  {/* Dynamic HUD header bar */}
                  <div className="hud-dashboard-header" style={{ borderBottom: '1px dashed rgba(255, 255, 255, 0.18)' }}>
                    <span className="hud-metric" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      <span className="hud-dot glow-green"></span>
                      AI_CORE: STABLE
                    </span>
                    <span className="hud-metric" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      <span className="hud-dot glow-blue"></span>
                      DRIVE_SYS: ONLINE
                    </span>
                    <span className="hud-metric" style={{ color: 'rgba(255, 255, 255, 0.8)' }}>
                      <span className="hud-dot glow-purple"></span>
                      WIFI_LINK: UP
                    </span>
                  </div>

                  <div style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: 'rgba(255, 255, 255, 0.08)',
                    border: '1.5px solid rgba(255, 255, 255, 0.25)',
                    padding: '6px 14px',
                    borderRadius: '50px',
                    fontSize: '12px',
                    fontFamily: 'var(--font-mono)',
                    color: '#a7f3d0', // Kiwi Green tint
                    fontWeight: 600,
                    marginBottom: '16px'
                  }}>
                    <Cpu size={14} className="glow-pulse" />
                    STEM EDUCATION FOR NEXT-GEN ENGINEERS
                  </div>

                  <h1 style={{
                    fontSize: 'clamp(32px, 4.5vw, 44px)',
                    lineHeight: '1.15',
                    marginBottom: '16px',
                    color: '#ffffff',
                    textShadow: '0 2px 10px rgba(0,0,0,0.5)'
                  }}>
                    Educate with Kits.<br />
                    <span style={{
                      background: 'linear-gradient(135deg, #38bdf8 0%, #a78bfa 100%)',
                      WebkitBackgroundClip: 'text',
                      WebkitTextFillColor: 'transparent'
                    }}>
                      Build the Future.
                    </span>
                  </h1>

                  <p style={{
                    fontSize: '15px',
                    lineHeight: '1.65',
                    color: 'rgba(255, 255, 255, 0.95)',
                    fontWeight: 500,
                    textShadow: '0 1px 6px rgba(0,0,0,0.5)'
                  }}>
                    Edukkit merges high-fidelity hands-on robotics hardware kits with engaging digital coding environments. We empower students to master circuits, mechanical torque, and algorithms in one cohesive curriculum.
                  </p>
                </div>

                <div className="hero-actions" style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
                  <button onClick={handleStartExploring} className="btn btn-cyan">
                    <Rocket size={16} /> Explore Our Kits
                  </button>
                  <button
                    onClick={() => setActiveTab('simulator')}
                    className="btn btn-outline"
                    style={{
                      color: '#ffffff',
                      borderColor: 'rgba(255, 255, 255, 0.45)',
                      background: 'rgba(255, 255, 255, 0.05)'
                    }}
                  >
                    <BookOpen size={16} /> Open Robotics Lab
                  </button>
                </div>

                {/* Micro STEM stats banner */}
                <div style={{
                  display: 'flex',
                  gap: '24px',
                  marginTop: '10px',
                  flexWrap: 'wrap'
                }}>
                  <div>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', textShadow: '0 2px 5px rgba(0,0,0,0.4)' }}>15K+</div>
                    <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.7)', textTransform: 'uppercase', fontWeight: 600 }}>Students Trained</div>
                  </div>
                  <div style={{ width: '1px', background: 'rgba(255, 255, 255, 0.15)' }} />
                  <div>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', textShadow: '0 2px 5px rgba(0,0,0,0.4)' }}>98%</div>
                    <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.7)', textTransform: 'uppercase', fontWeight: 600 }}>Teacher Satisfaction</div>
                  </div>
                  <div style={{ width: '1px', background: 'rgba(255, 255, 255, 0.15)' }} />
                  <div>
                    <div style={{ fontSize: '24px', fontWeight: 700, color: '#ffffff', textShadow: '0 2px 5px rgba(0,0,0,0.4)' }}>3 Kits</div>
                    <div style={{ fontSize: '11px', color: 'rgba(255, 255, 255, 0.7)', textTransform: 'uppercase', fontWeight: 600 }}>Progressive Levels</div>
                  </div>
                </div>
              </div>

              {/* Animated Cute Walking Robot Image */}
              <div style={{
                position: 'absolute',
                bottom: '-5px',
                left: '-150px',
                zIndex: 4,
                pointerEvents: 'none',
                animation: 'robot-walk-across 25s linear infinite'
              }}>
                <img 
                  src="/cute-robot-hq.png" 
                  alt="Cute Walking Robot" 
                  style={{ 
                    height: '150px', 
                    width: 'auto', 
                    objectFit: 'contain',
                    transformOrigin: 'bottom center',
                    animation: 'robot-waddle 0.9s ease-in-out infinite'
                  }} 
                />
              </div>
            </section>

            {/* INTERACTIVE 3D COMPANION SECTION */}
            <section style={{
              display: 'grid',
              gridTemplateColumns: '1.1fr 0.9fr',
              gap: '40px',
              alignItems: 'center',
              padding: '40px',
              borderRadius: '24px',
              background: 'rgba(255, 255, 255, 0.65)',
              backdropFilter: 'blur(12px)',
              WebkitBackdropFilter: 'blur(12px)',
              border: '1.5px solid var(--border-glass)',
              boxShadow: 'var(--shadow-box)'
            }} className="mascot-section">
              <style>{`
                @media (max-width: 900px) {
                  .mascot-section {
                    grid-template-columns: 1fr !important;
                    text-align: center;
                    padding: 30px 20px !important;
                  }
                }
              `}</style>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', textAlign: 'left' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-purple)', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                  COOPERATIVE AI COMPANION
                </span>
                <h2 style={{ fontSize: '32px', lineHeight: '1.2' }}>Meet your Interactive 3D Robotics Assistant</h2>
                <p style={{ fontSize: '15px', color: 'var(--text-primary)', lineHeight: '1.6' }}>
                  Engage directly with the simulated Edukkit hardware agent. Drag the viewport to rotate, trigger operational modes (such as flight propulsion, visual scans, and waves), and observe automated telemetry sensors updated in real-time.
                </p>
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginTop: '8px' }}>
                  <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: 'var(--accent-cyan)' }} className="glow-pulse" />
                  <span style={{ fontSize: '12px', fontFamily: 'var(--font-mono)', color: 'var(--accent-cyan)', fontWeight: 600 }}>AGENT STATUS: READY TO COMMUNICATE</span>
                </div>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                <HeroRoboticMascot3D />
              </div>
            </section>

            {/* CURRICULUM OVERVIEW SECTION */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
              <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-purple)', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                  STEM CORE CURRICULUM
                </span>
                <h2 style={{ fontSize: '32px', marginTop: '8px' }}>Designed for Progressive Growth</h2>
                <p style={{ fontSize: '14px', marginTop: '10px' }}>
                  Our hardware kits correspond with structured, gamified software simulations to take students from absolute beginners to advanced IoT creators.
                </p>
              </div>

              <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                gap: '24px'
              }}>
                {/* Card 1: Assembly */}
                <div className="glass-panel tilt-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="inner-3d" style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
                    {/* Embedded spinning 3D Toy Brick */}
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60px', marginBottom: '8px' }}>
                      <div className="toy-brick-3d">
                        <div className="face front"></div>
                        <div className="face back"></div>
                        <div className="face left"></div>
                        <div className="face right"></div>
                        <div className="face top"></div>
                        <div className="face bottom"></div>
                      </div>
                    </div>
                    <div>
                      <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>1. Hands-on Assembly</h3>
                      <p style={{ fontSize: '13px' }}>
                        Construct tactile robotic frames from structural panels, wire breadboards, and hook up microcontrollers.
                      </p>
                    </div>
                    <button onClick={() => setActiveTab('kits')} style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--accent-cyan)',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      marginTop: 'auto',
                      textAlign: 'left'
                    }}>
                      Learn more &rarr;
                    </button>
                  </div>
                </div>

                {/* Card 2: Programming */}
                <div className="glass-panel tilt-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="inner-3d" style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
                    {/* Embedded pitching 3D Processor Board */}
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60px', marginBottom: '8px' }}>
                      <div className="proc-board-3d">
                        <div className="pcb">
                          <div className="chip"></div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>2. Logic & Programming</h3>
                      <p style={{ fontSize: '13px' }}>
                        Translate visual code blocks into mechanical coordinates, avoiding collisions and programming route parameters.
                      </p>
                    </div>
                    <button onClick={() => setActiveTab('simulator')} style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--accent-purple)',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      marginTop: 'auto',
                      textAlign: 'left'
                    }}>
                      Start Coding &rarr;
                    </button>
                  </div>
                </div>

                {/* Card 3: Advanced Analytics */}
                <div className="glass-panel tilt-card" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div className="inner-3d" style={{ display: 'flex', flexDirection: 'column', gap: '16px', height: '100%' }}>
                    {/* Embedded flexing 3D Mechanical Joint */}
                    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '60px', marginBottom: '8px' }}>
                      <div className="hinge-3d">
                        <div className="bar">
                          <div className="joint"></div>
                        </div>
                      </div>
                    </div>
                    <div>
                      <h3 style={{ fontSize: '18px', marginBottom: '8px' }}>3. Advanced STEM Analytics</h3>
                      <p style={{ fontSize: '13px' }}>
                        Unlock wireless controls (ESP32) and calibrate sensors, developing crucial real-world engineering documentation.
                      </p>
                    </div>
                    <button onClick={() => setActiveTab('learning')} style={{
                      background: 'none',
                      border: 'none',
                      color: 'var(--accent-orange)',
                      fontFamily: 'var(--font-heading)',
                      fontSize: '12px',
                      fontWeight: 600,
                      cursor: 'pointer',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '4px',
                      marginTop: 'auto',
                      textAlign: 'left'
                    }}>
                      Open Tutorials &rarr;
                    </button>
                  </div>
                </div>
              </div>
            </section>

            {/* THE LEARNING JOURNEY TIMELINE */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '40px', padding: '40px 0' }}>
              <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                  THE LEARNING JOURNEY
                </span>
                <h2 style={{ fontSize: '32px', marginTop: '8px' }}>From Parts to Production</h2>
              </div>
              <div style={{
                position: 'relative',
                display: 'flex',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '24px',
                padding: '20px 0'
              }} className="timeline-container">
                <style>{`
                  .timeline-container::before {
                    content: '';
                    position: absolute;
                    top: 60px;
                    left: 5%;
                    right: 5%;
                    height: 2px;
                    background: linear-gradient(90deg, var(--accent-cyan), var(--accent-purple), var(--accent-orange));
                    z-index: 0;
                    opacity: 0.5;
                  }
                  @media (max-width: 768px) {
                    .timeline-container::before { display: none; }
                    .timeline-container { flex-direction: column; align-items: center; }
                    .timeline-step { width: 100% !important; max-width: 320px; }
                  }
                  .timeline-step {
                    position: relative;
                    z-index: 1;
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                    gap: 16px;
                    width: 22%;
                    min-width: 200px;
                    background: rgba(255, 255, 255, 0.5);
                    padding: 24px 16px;
                    border-radius: 20px;
                    border: 1px solid var(--border-glass);
                    backdrop-filter: blur(8px);
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                  }
                  .timeline-step:hover {
                    transform: translateY(-8px);
                    box-shadow: var(--shadow-box);
                    background: rgba(255, 255, 255, 0.8);
                  }
                  .timeline-icon-wrap {
                    width: 64px;
                    height: 64px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    background: #fff;
                    box-shadow: 0 4px 12px rgba(0,0,0,0.08);
                    border: 2px solid;
                  }
                `}</style>
                <div className="timeline-step">
                  <div className="timeline-icon-wrap" style={{ borderColor: 'var(--accent-cyan)', color: 'var(--accent-cyan)' }}>
                    <Wrench size={28} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>1. Hardware Assembly</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Build tactile mechanical frames using real motors, servos, and structural elements.</p>
                  </div>
                </div>
                <div className="timeline-step">
                  <div className="timeline-icon-wrap" style={{ borderColor: 'var(--accent-purple)', color: 'var(--accent-purple)' }}>
                    <Terminal size={28} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>2. Visual Coding</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Design control logic with block-based programming to command your robot's brain.</p>
                  </div>
                </div>
                <div className="timeline-step">
                  <div className="timeline-icon-wrap" style={{ borderColor: 'var(--accent-orange)', color: 'var(--accent-orange)' }}>
                    <Play size={28} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>3. Simulation Run</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Test your algorithms in our physics-accurate digital twin simulator first.</p>
                  </div>
                </div>
                <div className="timeline-step">
                  <div className="timeline-icon-wrap" style={{ borderColor: 'var(--accent-blue)', color: 'var(--accent-blue)' }}>
                    <Globe size={28} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '16px', marginBottom: '8px' }}>4. Real-World Action</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>Deploy compiled code to the microcontroller and watch your robot come alive.</p>
                  </div>
                </div>
              </div>
            </section>

            {/* LIVE SIMULATION SANDBOX ON HOMEPAGE */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '32px', alignItems: 'center', background: 'rgba(0,0,0,0.02)', padding: '60px 20px', borderRadius: '32px', border: '1px solid var(--border-glass)' }}>
              <div style={{ textAlign: 'center', maxWidth: '600px' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-orange)', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                  INTERACTIVE SANDBOX
                </span>
                <h2 style={{ fontSize: '32px', marginTop: '8px' }}>Control a 3D Robotic Arm</h2>
                <p style={{ fontSize: '14px', marginTop: '10px' }}>
                  Learn how mechanical axes coordinate. Adjust the sliders to rotate the base and links, trigger preset macros, and **drag on the screen to orbit the camera in 3D!**
                </p>
              </div>
              <RobotCanvas3D />
            </section>

            {/* STUDENT SHOWCASE / PROJECTS GALLERY */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: '40px', padding: '20px 0' }}>
              <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
                <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-purple)', textTransform: 'uppercase', letterSpacing: '1.5px' }}>
                  STUDENT SHOWCASE
                </span>
                <h2 style={{ fontSize: '32px', marginTop: '8px' }}>Projects Built with Edukkit</h2>
                <p style={{ fontSize: '14px', marginTop: '10px', color: 'var(--text-secondary)' }}>
                  Get inspired by amazing real-world IoT and robotics projects developed by students using our curriculum.
                </p>
              </div>
              
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
                <style>{`
                  .project-card {
                    background: var(--bg-card);
                    border: 1.5px solid var(--border-glass);
                    border-radius: 20px;
                    padding: 24px;
                    display: flex;
                    flex-direction: column;
                    gap: 16px;
                    transition: transform 0.3s ease, box-shadow 0.3s ease;
                    cursor: pointer;
                    overflow: hidden;
                    position: relative;
                  }
                  .project-card:hover {
                    transform: translateY(-6px);
                    box-shadow: var(--shadow-box);
                    border-color: rgba(255,255,255,0.8);
                  }
                  .project-tag {
                    font-size: 10px;
                    font-weight: 700;
                    padding: 4px 10px;
                    border-radius: 20px;
                    background: rgba(0,0,0,0.05);
                    color: var(--text-secondary);
                  }
                  .project-img-placeholder {
                    height: 140px;
                    border-radius: 12px;
                    background: linear-gradient(135deg, rgba(0,0,0,0.02) 0%, rgba(0,0,0,0.08) 100%);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: var(--text-muted);
                    font-size: 12px;
                    font-weight: 600;
                    border: 1px dashed rgba(0,0,0,0.1);
                  }
                `}</style>
                
                <div className="project-card">
                  <img src="/mars-rover.png" alt="Autonomous Mars Rover" style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <div>
                    <h3 style={{ fontSize: '18px', marginBottom: '6px' }}>Autonomous Mars Rover</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>A 4-wheel drive rover equipped with ultrasonic sensors to autonomously navigate around classroom obstacles.</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <span className="project-tag">C++</span>
                    <span className="project-tag">Ultrasonic</span>
                    <span className="project-tag">Motors</span>
                  </div>
                </div>

                <div className="project-card">
                  <img src="/smart-greenhouse.png" alt="Smart IoT Greenhouse" style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <div>
                    <h3 style={{ fontSize: '18px', marginBottom: '6px' }}>Smart IoT Greenhouse</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>An automated plant care system that monitors soil moisture and triggers a water pump when dry.</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <span className="project-tag">ESP32</span>
                    <span className="project-tag">Sensors</span>
                    <span className="project-tag">IoT</span>
                  </div>
                </div>

                <div className="project-card">
                  <img src="/sorting-arm.png" alt="Industrial Sorting Arm" style={{ width: '100%', height: '180px', objectFit: 'cover', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.1)' }} />
                  <div>
                    <h3 style={{ fontSize: '18px', marginBottom: '6px' }}>Industrial Sorting Arm</h3>
                    <p style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>A 3-axis robotic arm that uses a color sensor to detect and sort colored blocks into different bins.</p>
                  </div>
                  <div style={{ display: 'flex', gap: '8px', marginTop: 'auto' }}>
                    <span className="project-tag">Servos</span>
                    <span className="project-tag">Kinematics</span>
                    <span className="project-tag">Vision</span>
                  </div>
                </div>
              </div>
            </section>

            {/* JUNIOR ROBOTICS ENGINEER COURSE */}
            <CourseOverview />

            {/* IMPACT / ACCREDITATION BANNER */}
            <section className="glass-panel" style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '24px',
              padding: '40px',
              alignItems: 'center',
              border: '1px solid var(--border-glass)',
              borderRadius: '20px',
              textAlign: 'center'
            }}>
              {/* NGSS Aligned with rotating CW gear */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{ position: 'relative', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg className="gear-rotate-cw" style={{ position: 'absolute', width: '100%', height: '100%', color: 'var(--accent-cyan)', opacity: 0.18, pointerEvents: 'none' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M6.29 18.36l-1.42 1.42M20.28 4.22l-1.42 1.42" />
                    <path d="M12 6a6 6 0 0 1 6 6M12 18a6 6 0 0 1-6-6" strokeDasharray="2" />
                  </svg>
                  <GraduationCap size={28} style={{ color: 'var(--accent-cyan)', position: 'relative', zIndex: 1 }} />
                </div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-bright)' }}>NGSS ALIGNED</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Classroom STEM Standards</div>
              </div>

              {/* School Support with rotating CCW gear */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{ position: 'relative', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg className="gear-rotate-ccw" style={{ position: 'absolute', width: '100%', height: '100%', color: 'var(--accent-purple)', opacity: 0.18, pointerEvents: 'none' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M6.29 18.36l-1.42 1.42M20.28 4.22l-1.42 1.42" />
                    <path d="M12 6a6 6 0 0 1 6 6M12 18a6 6 0 0 1-6-6" strokeDasharray="2" />
                  </svg>
                  <Users size={28} style={{ color: 'var(--accent-purple)', position: 'relative', zIndex: 1 }} />
                </div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-bright)' }}>SCHOOL SUPPORT</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Pre-made Teacher Lesson Slides</div>
              </div>

              {/* Safety Certified with CW gear */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <div style={{ position: 'relative', width: '56px', height: '56px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <svg className="gear-rotate-cw" style={{ position: 'absolute', width: '100%', height: '100%', color: 'var(--accent-orange)', opacity: 0.18, pointerEvents: 'none' }} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1">
                    <circle cx="12" cy="12" r="3" />
                    <path d="M12 2v2M12 20v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M2 12h2M20 12h2M6.29 18.36l-1.42 1.42M20.28 4.22l-1.42 1.42" />
                    <path d="M12 6a6 6 0 0 1 6 6M12 18a6 6 0 0 1-6-6" strokeDasharray="2" />
                  </svg>
                  <Star size={28} style={{ color: 'var(--accent-orange)', position: 'relative', zIndex: 1 }} />
                </div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-bright)' }}>SAFETY CERTIFIED</div>
                <div style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Low-voltage child friendly designs</div>
              </div>
            </section>
          </div>
        )}

        {/* MODULAR SECTION PANELS */}
        {activeTab === 'kits' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                HARDWARE LINEUP
              </span>
              <h1 style={{ fontSize: '36px', marginTop: '6px' }}>Tactile Robotics Kits</h1>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Edukkit offers progressive modules. Assemble wooden & acrylic chassis layouts, plug sensors into breadboards, and connect microcontrollers.
              </p>
            </div>
            <KitShowroom />
          </div>
        )}

        {activeTab === 'simulator' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                VIRTUAL WORKSPACE
              </span>
              <h1 style={{ fontSize: '36px', marginTop: '6px' }}>Robotics Lab Simulator</h1>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Learn algorithmic logic by building program instruction paths. Compile block codes to drive the simulated rover through obstacle debris.
              </p>
            </div>
            <RoboticsLab />
          </div>
        )}

        {activeTab === 'learning' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-purple)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                STEM ACADEMY
              </span>
              <h1 style={{ fontSize: '36px', marginTop: '6px' }}>Interactive Learning Hub</h1>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Deep-dive into microelectronics theory and physics. Take evaluation quizzes, log diagnostic telemetry, and earn Explorer Badges.
              </p>
            </div>
            <LearningHub />
          </div>
        )}

        {activeTab === 'builder' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-cyan)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                SANDBOX CONFIGURATOR
              </span>
              <h1 style={{ fontSize: '36px', marginTop: '6px' }}>Custom Kit Builder</h1>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Select bases, microcontrollers, and hardware sensors to design your own custom smart machine. Analyze the weight, power draw, and costs.
              </p>
            </div>
            <KitBuilder />
          </div>
        )}

        {activeTab === 'circuit' && (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '32px' }}>
            <div style={{ textAlign: 'center', maxWidth: '600px', margin: '0 auto' }}>
              <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--accent-orange)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                MICROELECTRONICS LAB
              </span>
              <h1 style={{ fontSize: '36px', marginTop: '6px' }}>Circuit Board Simulator</h1>
              <p style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
                Learn how loops and resistance work. Wire up a battery, resistor, and LED. Turn on power to see if your circuit works safely or overflows!
              </p>
            </div>
            <CircuitLab />
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer style={{
        marginTop: '80px',
        borderTop: '1px solid var(--border-glass)',
        padding: '32px 0 10px',
        textAlign: 'center'
      }}>
        <div className="container" style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: '12px'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '8px' }}>
            <img src="/edukkit-logo.png" alt="Edukkit Logo" style={{ height: '36px', objectFit: 'contain' }} />
            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '24px', fontWeight: 800, color: 'var(--brand-blue)', letterSpacing: '-0.5px' }}>edukkit</span>
          </div>
          
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '16px', margin: '8px 0 16px', fontSize: '13px', color: 'var(--text-secondary)' }}>
            <a href="mailto:edukkitofficial@gmail.com" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--brand-blue)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <Mail size={14} /> edukkitofficial@gmail.com
            </a>
            <a href="tel:+918075100930" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'inherit', textDecoration: 'none', transition: 'color 0.2s' }} onMouseOver={(e) => e.currentTarget.style.color = 'var(--brand-blue)'} onMouseOut={(e) => e.currentTarget.style.color = 'var(--text-secondary)'}>
              <Phone size={14} /> 8075100930
            </a>
          </div>
          
          <p style={{ fontSize: '12px', color: 'var(--text-muted)' }}>
            &copy; {new Date().getFullYear()} Edukkit Inc. Educate with Kits. Designed with precision for STEM classrooms worldwide.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
