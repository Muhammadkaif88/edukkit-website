import React, { useState } from 'react';
import { ShieldCheck, Info, Cpu } from 'lucide-react';

interface KitComponent {
  name: string;
  role: string;
  description: string;
  pos: { top: string; left: string };
}

interface KitDetails {
  id: string;
  name: string;
  age: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  color: string;
  description: string;
  skills: string[];
  imageDesc: string;
  components: KitComponent[];
}

export const KitShowroom: React.FC = () => {
  const [selectedKitId, setSelectedKitId] = useState<string>('starter');
  const [hoveredComponent, setHoveredComponent] = useState<KitComponent | null>(null);

  const kits: KitDetails[] = [
    {
      id: 'starter',
      name: 'Starter Rover Kit',
      age: 'Ages 8 - 11',
      difficulty: 'Beginner',
      color: 'var(--accent-cyan)',
      description: 'The ultimate introduction to autonomous movement. Students assemble a two-wheeled smart vehicle, learn about electrical polarity, and code their first obstacle-avoidance algorithms.',
      skills: ['Intro to Electronics', 'Basic Block Coding', 'Sonar Physics', 'Assembly Logic'],
      imageDesc: 'Two-wheeled robotic vehicle with ultrasonic eyes and breadboard layout.',
      components: [
        {
          name: 'Ultrasonic Sonar Sensor',
          role: 'The Eyes',
          description: 'Uses echolocation! Emits high-frequency sound waves and measures how long they take to bounce back, calculating distance to obstacles.',
          pos: { top: '22%', left: '50%' }
        },
        {
          name: 'Edukkit UNO Controller',
          role: 'The Brain',
          description: 'The microcontroller that stores and runs code. Reads sensor data and controls electrical output to motors.',
          pos: { top: '48%', left: '50%' }
        },
        {
          name: 'DC Geared Motors',
          role: 'The Muscles',
          description: 'Converts electrical energy from batteries into mechanical rotational force to drive wheels at variable speeds.',
          pos: { top: '70%', left: '25%' }
        },
        {
          name: 'Li-Ion Battery Shield',
          role: 'The Heart',
          description: 'Supplies stable electrical current to prevent component damage and power the motors safely.',
          pos: { top: '70%', left: '75%' }
        }
      ]
    },
    {
      id: 'explorer',
      name: 'Explorer Smart Lab Kit',
      age: 'Ages 12 - 14',
      difficulty: 'Intermediate',
      color: 'var(--accent-purple)',
      description: 'A multi-functional sensory kit. Build a robot that tracks black lines, responds to infrared remote control commands, and communicates through a custom LCD panel and buzzer.',
      skills: ['Light Reflection (IR)', 'Feedback Loops', 'Analog vs Digital Signals', 'Logic Operators'],
      imageDesc: 'Heavy-duty chassis with triple infrared sensors, LCD matrix screen, and modular sensors.',
      components: [
        {
          name: '3-Channel Line Tracking Module',
          role: 'Road Tracker',
          description: 'Emits infrared light and measures reflection. Since dark colors absorb light and light colors reflect it, the robot can follow dark tracks.',
          pos: { top: '82%', left: '50%' }
        },
        {
          name: '16x2 I2C LCD Display',
          role: 'The Mouth',
          description: 'Displays diagnostic readouts, custom text messages, and calibration indicators to aid debugging.',
          pos: { top: '35%', left: '50%' }
        },
        {
          name: 'Infrared Receiver',
          role: 'Ear / Receiver',
          description: 'Decodes modulated infrared light pulses sent from a hand remote to trigger custom pre-programmed routines.',
          pos: { top: '55%', left: '20%' }
        },
        {
          name: 'Piezo Active Buzzer',
          role: 'Acoustic Indicator',
          description: 'Vibrates at specific frequencies using electrical currents to sound alerts or play simple polyphonic melodies.',
          pos: { top: '55%', left: '80%' }
        }
      ]
    },
    {
      id: 'master',
      name: 'Master Robotics Arm Kit',
      age: 'Ages 15+',
      difficulty: 'Advanced',
      color: 'var(--accent-orange)',
      description: 'Unleash the power of mechanical manipulation. Assemble a multi-axis articulating robotic arm, study mechanical leverage, and interface with WiFi modules for smart IoT operation.',
      skills: ['Servo Coordination', 'Inverse Kinematics', 'Wireless Control', 'Mechanical Torque'],
      imageDesc: 'Articulating robotic arm on a heavy pivot chassis with high-torque servo motors.',
      components: [
        {
          name: 'MG996R High-Torque Servos',
          role: 'Joint Actuators',
          description: 'Advanced motors with internal feedback potentiometers. Rotate precisely to specific angles (0-180°) and hold load under torque.',
          pos: { top: '52%', left: '30%' }
        },
        {
          name: 'Pneumatic Gripper / Claw',
          role: 'End Effector',
          description: 'Mechanical linkage that converts circular servo rotation into opposing linear pinch actions to grab objects.',
          pos: { top: '15%', left: '50%' }
        },
        {
          name: 'ESP32 Wi-Fi Microcontroller',
          role: 'Wireless Brain',
          description: 'An advanced 32-bit controller with integrated Wi-Fi and Bluetooth. Enables hosting a local web control server.',
          pos: { top: '65%', left: '72%' }
        },
        {
          name: 'Rotary Encoders',
          role: 'Manual Controls',
          description: 'Input knobs that measure rotational step increments, allowing precise manual positioning of the robotic joints.',
          pos: { top: '80%', left: '50%' }
        }
      ]
    }
  ];

  const activeKit = kits.find(k => k.id === selectedKitId) || kits[0];

  return (
    <div className="showroom-container" style={{ maxWidth: '1100px', margin: '0 auto' }}>
      <style>{`
        .showroom-tabs {
          display: flex;
          justify-content: center;
          gap: 16px;
          margin-bottom: 40px;
        }
        .showroom-tab-btn {
          padding: 14px 28px;
          border-radius: 12px;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 16px;
          background: var(--bg-card);
          color: var(--text-secondary);
          border: 1px solid var(--border-glass);
          cursor: pointer;
          transition: all var(--transition-speed) var(--transition-ease);
        }
        .showroom-tab-btn:hover {
          color: var(--text-primary);
          border-color: rgba(255, 255, 255, 0.15);
        }
        .showroom-tab-btn.active {
          color: var(--text-bright);
          background: linear-gradient(135deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.01) 100%);
          border-color: var(--theme-color);
          box-shadow: 0 0 15px rgba(255, 255, 255, 0.05);
        }
        .showroom-grid {
          display: grid;
          grid-template-columns: 380px 1fr;
          gap: 32px;
        }
        .exploded-view-panel {
          height: 480px;
          position: relative;
          background: radial-gradient(circle at center, rgba(16, 24, 48, 0.6) 0%, rgba(5, 7, 15, 0.9) 100%);
          border-radius: 20px;
          border: 1px solid var(--border-glass);
          display: flex;
          align-items: center;
          justify-content: center;
          overflow: hidden;
        }
        .exploded-visual {
          width: 100%;
          height: 100%;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .part-hotspot {
          position: absolute;
          width: 28px;
          height: 28px;
          background: rgba(0, 240, 255, 0.2);
          border: 2px solid var(--accent-cyan);
          border-radius: 50%;
          cursor: pointer;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-bright);
          font-family: var(--font-mono);
          font-size: 12px;
          font-weight: bold;
          transform: translate(-50%, -50%);
          transition: all 0.2s ease;
          z-index: 5;
        }
        .part-hotspot::after {
          content: '';
          position: absolute;
          width: 100%;
          height: 100%;
          border: 1px solid var(--accent-cyan);
          border-radius: 50%;
          animation: pulseGlow 1.8s infinite ease-in-out;
        }
        .part-hotspot:hover {
          background: var(--accent-cyan);
          color: #000;
          transform: translate(-50%, -50%) scale(1.25);
          box-shadow: 0 0 15px var(--accent-cyan);
        }
        .part-details-overlay {
          position: absolute;
          bottom: 20px;
          left: 20px;
          right: 20px;
          background: rgba(8, 12, 28, 0.9);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 16px;
          backdrop-filter: blur(10px);
          -webkit-backdrop-filter: blur(10px);
          transition: opacity 0.3s ease, transform 0.3s ease;
          z-index: 10;
        }
        .skill-tag {
          background: rgba(255, 255, 255, 0.04);
          border: 1px solid var(--border-glass);
          color: var(--text-primary);
          padding: 6px 12px;
          border-radius: 8px;
          font-size: 13px;
          font-family: var(--font-heading);
          display: inline-flex;
          align-items: center;
          gap: 6px;
        }
        /* Custom SVG Graphics for the simulated kit layout */
        .kit-blueprint-svg {
          width: 320px;
          height: 320px;
          stroke-dasharray: 4;
          animation: rotateSlow 40s linear infinite;
        }
        @keyframes rotateSlow {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        @media (max-width: 900px) {
          .showroom-grid {
            grid-template-columns: 1fr;
          }
          .exploded-view-panel {
            height: 380px;
          }
        }
      `}</style>

      {/* Selector Tabs */}
      <div className="showroom-tabs">
        {kits.map(kit => (
          <button
            key={kit.id}
            onClick={() => {
              setSelectedKitId(kit.id);
              setHoveredComponent(null);
            }}
            className={`showroom-tab-btn ${selectedKitId === kit.id ? 'active' : ''}`}
            style={{ '--theme-color': kit.color } as React.CSSProperties}
          >
            {kit.name}
          </button>
        ))}
      </div>

      {/* Main Workspace Layout */}
      <div className="showroom-grid">
        {/* Left Column: Kit Profile Card */}
        <div className="glass-panel" style={{ padding: '32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: activeKit.color, textTransform: 'uppercase', letterSpacing: '1px' }}>
                {activeKit.difficulty} Kit
              </span>
              <span style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{activeKit.age}</span>
            </div>
            <h2 style={{ fontSize: '28px', color: 'var(--text-bright)' }}>{activeKit.name}</h2>
          </div>

          <p style={{ fontSize: '15px', lineHeight: '1.6' }}>{activeKit.description}</p>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)' }} />

          {/* STEM Skills Taught */}
          <div>
            <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '12px', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
              STEM SKILLS ACQUIRED
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              {activeKit.skills.map((skill, index) => (
                <div key={index} className="skill-tag">
                  <ShieldCheck size={14} style={{ color: activeKit.color }} />
                  {skill}
                </div>
              ))}
            </div>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)' }} />

          {/* Prompt instruction */}
          <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', background: 'rgba(255,255,255,0.02)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.03)' }}>
            <Info size={18} style={{ color: 'var(--accent-cyan)', flexShrink: 0, marginTop: '2px' }} />
            <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
              Hover over the flashing numbered nodes on the blueprint to inspect the kit's hardware components and their functions.
            </div>
          </div>
        </div>

        {/* Right Column: Interactive Exploded Blueprint Visual */}
        <div className="exploded-view-panel">
          <div className="exploded-visual">
            {/* SVG Background blueprint circles */}
            <svg className="kit-blueprint-svg" style={{ position: 'absolute', opacity: 0.25 }} viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="45" fill="none" stroke="var(--accent-cyan)" strokeWidth="0.5" />
              <circle cx="50" cy="50" r="35" fill="none" stroke="var(--accent-cyan)" strokeWidth="0.3" strokeDasharray="2" />
              <circle cx="50" cy="50" r="20" fill="none" stroke="var(--accent-cyan)" strokeWidth="0.2" />
              <line x1="50" y1="0" x2="50" y2="100" stroke="var(--accent-cyan)" strokeWidth="0.1" />
              <line x1="0" y1="50" x2="100" y2="50" stroke="var(--accent-cyan)" strokeWidth="0.1" />
            </svg>

            {/* Core Blueprint Schematic Box (Drawn using CSS / HTML) */}
            <div style={{
              width: '200px',
              height: '200px',
              border: `2px dashed ${activeKit.color}`,
              borderRadius: selectedKitId === 'starter' ? '50%' : selectedKitId === 'explorer' ? '8px' : '30% 70% 70% 30% / 30% 30% 70% 70%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: 'rgba(255, 255, 255, 0.1)',
              fontFamily: 'var(--font-mono)',
              fontSize: '11px',
              textAlign: 'center',
              position: 'relative',
              animation: 'float 5s infinite ease-in-out',
              boxShadow: `inset 0 0 20px rgba(${selectedKitId === 'starter' ? '0, 240, 255' : selectedKitId === 'explorer' ? '157, 78, 221' : '255, 112, 42'}, 0.08)`
            }}>
              {/* Graphic Icon overlaying */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                <Cpu size={48} style={{ color: activeKit.color, opacity: 0.4 }} />
                <span style={{ fontSize: '10px', letterSpacing: '2px', opacity: 0.6 }}>{selectedKitId.toUpperCase()}_CORE</span>
              </div>
            </div>

            {/* Interaction Hotspots mapping */}
            {activeKit.components.map((comp, index) => (
              <button
                key={index}
                className="part-hotspot"
                style={{
                  top: comp.pos.top,
                  left: comp.pos.left,
                  borderColor: activeKit.color,
                  boxShadow: `0 0 8px ${activeKit.color}`,
                  '--accent-cyan': activeKit.color
                } as React.CSSProperties}
                onMouseEnter={() => setHoveredComponent(comp)}
                onMouseLeave={() => setHoveredComponent(null)}
                onClick={() => setHoveredComponent(comp)}
              >
                {index + 1}
              </button>
            ))}

            {/* Exploded View lines pointing (Visual representation) */}
            <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: 1 }}>
              {hoveredComponent && (
                <g>
                  {/* Small pointer lines to connect component details to the center label */}
                  <line 
                    x1="50%" 
                    y1="50%" 
                    x2={hoveredComponent.pos.left} 
                    y2={hoveredComponent.pos.top} 
                    stroke={activeKit.color} 
                    strokeWidth="1.5" 
                    strokeDasharray="4"
                    opacity="0.7"
                  />
                </g>
              )}
            </svg>

            {/* Component Detail Card (Reveals on Hover / click) */}
            <div className="part-details-overlay" style={{
              opacity: hoveredComponent ? 1 : 0,
              transform: hoveredComponent ? 'translateY(0)' : 'translateY(10px)',
              pointerEvents: hoveredComponent ? 'auto' : 'none',
              borderLeft: `4px solid ${activeKit.color}`
            }}>
              {hoveredComponent && (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                    <h4 style={{ fontSize: '15px', color: 'var(--text-bright)' }}>{hoveredComponent.name}</h4>
                    <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: activeKit.color, textTransform: 'uppercase', background: 'rgba(255,255,255,0.05)', padding: '2px 6px', borderRadius: '4px' }}>
                      {hoveredComponent.role}
                    </span>
                  </div>
                  <p style={{ fontSize: '13px', color: 'var(--text-secondary)', margin: 0 }}>
                    {hoveredComponent.description}
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
