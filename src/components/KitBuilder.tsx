import React, { useState } from 'react';
import { Cpu, DollarSign, Weight, Battery, Check, AlertCircle, ShoppingCart } from 'lucide-react';

interface PartOption {
  id: string;
  name: string;
  type: 'chassis' | 'controller' | 'sensor' | 'actuator';
  price: number;
  weight: number;
  currentDraw: number; // in mA
  specLabel: string;
  description: string;
}

export const KitBuilder: React.FC = () => {
  // Part options database
  const chassisOptions: PartOption[] = [
    { id: 'wheel', name: 'Tri-Wheel Cruiser', type: 'chassis', price: 15, weight: 140, currentDraw: 80, specLabel: 'Dual DC Motors', description: 'Fast, agile wheeled platform. Ideal for racing and simple line tracking.' },
    { id: 'track', name: 'Heavy Tank Tracks', type: 'chassis', price: 25, weight: 280, currentDraw: 150, specLabel: 'High-Grip Belts', description: 'All-terrain rubber tracks. Easily climbs slopes and rolls over obstacles.' },
    { id: 'legs', name: 'Quad-Legged Walker', type: 'chassis', price: 38, weight: 220, currentDraw: 260, specLabel: '4x Micro-Servos', description: 'Biomimetic walking robot. High power draw, but navigates uneven steps.' }
  ];

  const controllerOptions: PartOption[] = [
    { id: 'uno', name: 'Edukkit UNO Core', type: 'controller', price: 12, weight: 25, currentDraw: 20, specLabel: '8-Bit ATmega', description: 'Standard microcontroller. Easy block-programming interface for beginners.' },
    { id: 'esp32', name: 'ESP32 IoT Advanced', type: 'controller', price: 22, weight: 30, currentDraw: 75, specLabel: '32-Bit WiFi/BT', description: 'Dual-core computing brain. Enables wireless remote dashboards and IoT smart nodes.' }
  ];

  const accessoryOptions: PartOption[] = [
    { id: 'sonar', name: 'Ultrasonic Sonar', type: 'sensor', price: 8, weight: 15, currentDraw: 15, specLabel: 'Distance eyes', description: 'Measures distances. Crucial for autonomous obstacle avoidance.' },
    { id: 'line', name: '3-Way Line Follower', type: 'sensor', price: 6, weight: 10, currentDraw: 12, specLabel: 'IR Reflection', description: 'Downwards-facing sensor strip that follows dark tracks.' },
    { id: 'servo', name: 'Micro-Gripper Arm', type: 'actuator', price: 18, weight: 75, currentDraw: 180, specLabel: 'Articulated Grabber', description: 'Single-axis claw for picking up blocks and moving objects.' },
    { id: 'light', name: 'Dual Photoresistors', type: 'sensor', price: 4, weight: 5, currentDraw: 5, specLabel: 'Light Seeker', description: 'Allows the robot to track flashlight beams or navigate towards light.' }
  ];

  // Selected state configurations
  const [selectedChassis, setSelectedChassis] = useState<string>('wheel');
  const [selectedController, setSelectedController] = useState<string>('uno');
  const [selectedAccessories, setSelectedAccessories] = useState<string[]>(['sonar']);

  const activeChassis = chassisOptions.find(c => c.id === selectedChassis) || chassisOptions[0];
  const activeController = controllerOptions.find(c => c.id === selectedController) || controllerOptions[0];
  
  const activeAccessories = accessoryOptions.filter(acc => selectedAccessories.includes(acc.id));

  // Toggle accessories selections (checkbox behavior)
  const toggleAccessory = (accId: string) => {
    if (selectedAccessories.includes(accId)) {
      setSelectedAccessories(selectedAccessories.filter(id => id !== accId));
    } else {
      setSelectedAccessories([...selectedAccessories, accId]);
    }
  };

  // Calculations
  const totalPrice = activeChassis.price + activeController.price + activeAccessories.reduce((sum, item) => sum + item.price, 0);
  const totalWeight = activeChassis.weight + activeController.weight + activeAccessories.reduce((sum, item) => sum + item.weight, 0);
  const totalCurrentDraw = activeChassis.currentDraw + activeController.currentDraw + activeAccessories.reduce((sum, item) => sum + item.currentDraw, 0);
  
  // Power budget calculations (Standard 1500mAh Li-ion battery capacity)
  const batteryCapacity = 1800; // mAh
  const batteryLife = (batteryCapacity / totalCurrentDraw).toFixed(1);

  // Evaluate Capabilities
  const getRobotCapability = () => {
    const hasSonar = selectedAccessories.includes('sonar');
    const hasLine = selectedAccessories.includes('line');
    const hasGripper = selectedAccessories.includes('servo');
    const hasLight = selectedAccessories.includes('light');
    const isESP32 = selectedController === 'esp32';

    if (hasSonar && hasLine && hasGripper && isESP32) return 'Ultimate IoT Explorer Rover';
    if (hasGripper && selectedChassis === 'legs') return 'Precision Walking Manipulator';
    if (hasLine && selectedChassis === 'wheel') return 'High-Speed Line Follower';
    if (hasSonar && selectedChassis === 'track') return 'Rugged All-Terrain Rover';
    if (hasLight) return 'Solar Phototropic Seeker';
    
    return 'Custom STEM Experiment Kit';
  };

  return (
    <div className="builder-container" style={{
      maxWidth: '1100px',
      margin: '0 auto'
    }}>
      <style>{`
        .builder-container {
          display: grid;
          grid-template-columns: 340px 1fr 300px;
          gap: 24px;
        }
        .builder-sidebar {
          background: rgba(5, 8, 22, 0.6);
          border: 1px solid var(--border-glass);
          border-radius: 16px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 20px;
          overflow-y: auto;
          max-height: 520px;
        }
        .builder-option-card {
          padding: 10px 12px;
          border-radius: 10px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-glass);
          cursor: pointer;
          transition: all 0.2s ease;
          text-align: left;
          width: 100%;
        }
        .builder-option-card:hover {
          border-color: rgba(0, 240, 255, 0.2);
          background: rgba(255, 255, 255, 0.04);
        }
        .builder-option-card.selected {
          border-color: var(--accent-cyan);
          background: rgba(0, 240, 255, 0.05);
        }
        .option-header {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-heading);
          font-size: 13px;
          font-weight: 600;
          color: var(--text-primary);
        }
        .accessory-checkbox {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 12px;
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid var(--border-glass);
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.2s ease;
          width: 100%;
          text-align: left;
        }
        .accessory-checkbox:hover {
          border-color: rgba(157, 78, 221, 0.2);
        }
        .accessory-checkbox.selected {
          border-color: var(--accent-purple);
          background: rgba(157, 78, 221, 0.05);
        }
        .accessory-checkbox-indicator {
          width: 18px;
          height: 18px;
          border-radius: 4px;
          border: 1px solid var(--border-glass);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-bright);
        }
        .accessory-checkbox.selected .accessory-checkbox-indicator {
          background: var(--accent-purple);
          border-color: var(--accent-purple);
        }
        .schematic-viewport {
          height: 520px;
          border-radius: 20px;
          border: 1px solid var(--border-glass);
          background: radial-gradient(circle at center, #0e162d 0%, #040816 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        .schematic-grid {
          position: absolute;
          width: 100%;
          height: 100%;
          background-image: 
            linear-gradient(rgba(0, 240, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.03) 1px, transparent 1px);
          background-size: 20px 20px;
          pointer-events: none;
        }
        .stat-card-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 12px;
          border-radius: 10px;
          background: rgba(5, 8, 22, 0.6);
          border: 1px solid var(--border-glass);
          font-family: var(--font-body);
        }
        .builder-title {
          font-size: 11px;
          font-weight: 600;
          color: var(--text-secondary);
          margin-bottom: 8px;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
        @media (max-width: 990px) {
          .builder-container {
            grid-template-columns: 1fr;
          }
          .schematic-viewport {
            height: 380px;
          }
          .builder-sidebar {
            max-height: none;
          }
        }
      `}</style>

      {/* Left Column: Component Catalog Selection */}
      <div className="builder-sidebar">
        {/* Chassis selection */}
        <div>
          <div className="builder-title" style={{ color: 'var(--accent-cyan)' }}>1. CHASSIS TYPE</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {chassisOptions.map(opt => (
              <button
                key={opt.id}
                onClick={() => setSelectedChassis(opt.id)}
                className={`builder-option-card ${selectedChassis === opt.id ? 'selected' : ''}`}
              >
                <div className="option-header">
                  <span>{opt.name}</span>
                  <span style={{ color: 'var(--accent-cyan)' }}>${opt.price}</span>
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', margin: '2px 0 4px' }}>{opt.specLabel}</div>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{opt.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Controller selection */}
        <div>
          <div className="builder-title" style={{ color: 'var(--accent-cyan)' }}>2. CONTROLLER BOARD</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {controllerOptions.map(opt => (
              <button
                key={opt.id}
                onClick={() => setSelectedController(opt.id)}
                className={`builder-option-card ${selectedController === opt.id ? 'selected' : ''}`}
              >
                <div className="option-header">
                  <span>{opt.name}</span>
                  <span style={{ color: 'var(--accent-cyan)' }}>${opt.price}</span>
                </div>
                <div style={{ fontSize: '10px', color: 'var(--text-muted)', margin: '2px 0 4px' }}>{opt.specLabel}</div>
                <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>{opt.description}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Accessory checks */}
        <div>
          <div className="builder-title" style={{ color: 'var(--accent-purple)' }}>3. MODULAR ACCESSORIES</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {accessoryOptions.map(opt => (
              <button
                key={opt.id}
                onClick={() => toggleAccessory(opt.id)}
                className={`accessory-checkbox ${selectedAccessories.includes(opt.id) ? 'selected' : ''}`}
              >
                <div className="accessory-checkbox-indicator">
                  {selectedAccessories.includes(opt.id) && <Check size={12} />}
                </div>
                <div style={{ flexGrow: 1 }}>
                  <div className="option-header">
                    <span>{opt.name}</span>
                    <span style={{ color: 'var(--accent-purple)' }}>${opt.price}</span>
                  </div>
                  <p style={{ fontSize: '10px', color: 'var(--text-secondary)', marginTop: '2px' }}>{opt.specLabel}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Center Column: Live Vector Schematic Renderer */}
      <div className="schematic-viewport">
        <div className="schematic-grid" />
        
        {/* Dynamic Robot SVG Schematic Assembler */}
        <svg width="240" height="240" viewBox="0 0 100 100" style={{ position: 'relative', zIndex: 2 }}>
          {/* Grid target pointer */}
          <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(0, 240, 255, 0.08)" strokeWidth="0.5" />
          <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(0, 240, 255, 0.08)" strokeWidth="0.5" />
          <circle cx="50" cy="50" r="46" fill="none" stroke="rgba(0, 240, 255, 0.05)" strokeWidth="0.5" strokeDasharray="3" />

          {/* CHASSIS RENDERINGS */}
          {selectedChassis === 'wheel' && (
            <g style={{ transition: 'all 0.3s ease' }}>
              {/* Cruiser base frame */}
              <rect x="25" y="35" width="50" height="35" rx="6" fill="#1e293b" stroke="var(--accent-cyan)" strokeWidth="1.5" />
              {/* Wheels */}
              <rect x="18" y="40" width="7" height="15" rx="2" fill="#0f172a" stroke="var(--accent-cyan)" strokeWidth="1" />
              <rect x="75" y="40" width="7" height="15" rx="2" fill="#0f172a" stroke="var(--accent-cyan)" strokeWidth="1" />
              {/* Front swivel caster */}
              <circle cx="50" cy="65" r="4" fill="#64748b" />
            </g>
          )}

          {selectedChassis === 'track' && (
            <g style={{ transition: 'all 0.3s ease' }}>
              {/* Tank plate */}
              <rect x="22" y="32" width="56" height="42" rx="4" fill="#0f172a" stroke="var(--accent-cyan)" strokeWidth="1.5" />
              {/* Left treads */}
              <rect x="14" y="28" width="8" height="50" rx="3" fill="#1e293b" stroke="var(--accent-cyan)" strokeWidth="1.2" strokeDasharray="2" />
              {/* Right treads */}
              <rect x="78" y="28" width="8" height="50" rx="3" fill="#1e293b" stroke="var(--accent-cyan)" strokeWidth="1.2" strokeDasharray="2" />
            </g>
          )}

          {selectedChassis === 'legs' && (
            <g style={{ transition: 'all 0.3s ease' }}>
              {/* Walker main hub */}
              <rect x="30" y="38" width="40" height="30" rx="5" fill="#1e293b" stroke="var(--accent-cyan)" strokeWidth="1.5" />
              {/* Leg joints (angled polylines) */}
              <polyline points="30,42 16,36 12,48" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5" />
              <polyline points="70,42 84,36 88,48" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5" />
              <polyline points="30,62 16,68 12,58" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5" />
              <polyline points="70,62 84,68 88,58" fill="none" stroke="var(--accent-cyan)" strokeWidth="1.5" />
            </g>
          )}

          {/* CONTROLLER RENDERINGS */}
          {selectedController === 'uno' ? (
            <g style={{ transition: 'all 0.3s ease' }}>
              {/* Blue Uno Board */}
              <rect x="34" y="42" width="32" height="22" rx="2" fill="#1d4ed8" stroke="#fff" strokeWidth="0.8" />
              {/* Pins strip */}
              <line x1="38" y1="44" x2="62" y2="44" stroke="#000" strokeWidth="1" strokeDasharray="1.5" />
              <rect x="52" y="48" width="10" height="12" fill="#000" /> {/* ATmega Chip */}
            </g>
          ) : (
            <g style={{ transition: 'all 0.3s ease' }}>
              {/* Black ESP32 IoT Board */}
              <rect x="34" y="42" width="32" height="22" rx="2" fill="#111827" stroke="var(--accent-orange)" strokeWidth="1" />
              {/* Gold WiFi metal box */}
              <rect x="38" y="46" width="12" height="14" fill="#d97706" rx="1" />
              {/* Antenna line */}
              <polyline points="38,44 38,40 34,40" fill="none" stroke="#fff" strokeWidth="0.5" />
            </g>
          )}

          {/* ACCESSORY OVERLAYS */}
          {selectedAccessories.includes('sonar') && (
            <g style={{ transition: 'all 0.3s ease' }}>
              {/* Sonar Eyes looking forward/upwards */}
              <rect x="38" y="22" width="24" height="8" rx="2" fill="#0f172a" stroke="var(--accent-purple)" strokeWidth="1" />
              <circle cx="43" cy="26" r="3" fill="none" stroke="var(--accent-purple)" strokeWidth="1" />
              <circle cx="57" cy="26" r="3" fill="none" stroke="var(--accent-purple)" strokeWidth="1" />
              <line x1="50" y1="30" x2="50" y2="35" stroke="var(--accent-purple)" strokeWidth="1" />
            </g>
          )}

          {selectedAccessories.includes('line') && (
            <g style={{ transition: 'all 0.3s ease' }}>
              {/* Bottom sensor strip */}
              <line x1="35" y1="78" x2="65" y2="78" stroke="var(--accent-purple)" strokeWidth="2" />
              <circle cx="38" cy="78" r="1.5" fill="#f43f5e" />
              <circle cx="50" cy="78" r="1.5" fill="#f43f5e" />
              <circle cx="62" cy="78" r="1.5" fill="#f43f5e" />
            </g>
          )}

          {selectedAccessories.includes('servo') && (
            <g style={{ transition: 'all 0.3s ease' }}>
              {/* Grabber base */}
              <line x1="50" y1="46" x2="50" y2="18" stroke="var(--accent-orange)" strokeWidth="2.5" />
              {/* Claw */}
              <path d="M 40 18 Q 45 10 50 14" fill="none" stroke="var(--accent-orange)" strokeWidth="1.5" />
              <path d="M 60 18 Q 55 10 50 14" fill="none" stroke="var(--accent-orange)" strokeWidth="1.5" />
            </g>
          )}

          {selectedAccessories.includes('light') && (
            <g style={{ transition: 'all 0.3s ease' }}>
              {/* Light sensitive antennas */}
              <polyline points="34,42 26,30" fill="none" stroke="#eab308" strokeWidth="1" />
              <polyline points="66,42 74,30" fill="none" stroke="#eab308" strokeWidth="1" />
              <circle cx="26" cy="30" r="2" fill="#eab308" />
              <circle cx="74" cy="30" r="2" fill="#eab308" />
            </g>
          )}
        </svg>

        {/* Floating schematic label */}
        <div style={{
          position: 'absolute',
          bottom: '20px',
          fontFamily: 'var(--font-mono)',
          fontSize: '11px',
          color: 'var(--accent-cyan)',
          textShadow: '0 0 5px rgba(0, 240, 255, 0.4)',
          background: 'rgba(5, 8, 22, 0.8)',
          border: '1px solid var(--border-glass)',
          borderRadius: '20px',
          padding: '6px 16px',
          textAlign: 'center'
        }}>
          SCHEMATIC_VIEW: {getRobotCapability().toUpperCase()}
        </div>
      </div>

      {/* Right Column: Spec Analyzer Dashboard */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div>
          <div className="builder-title">Capabilities Check</div>
          <div className="glass-panel" style={{ padding: '16px', borderLeft: '3px solid var(--accent-cyan)' }}>
            <h4 style={{ fontSize: '15px', color: '#fff', marginBottom: '6px' }}>Configuration Class</h4>
            <div style={{ fontSize: '13px', color: 'var(--accent-cyan)', fontWeight: 600 }}>{getRobotCapability()}</div>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)' }} />

        {/* Real-time stats */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div className="builder-title">Power & Physics Analysis</div>

          {/* Weight */}
          <div className="stat-card-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Weight size={16} style={{ color: 'var(--text-secondary)' }} />
              <span style={{ fontSize: '13px' }}>Gross Weight</span>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: '#fff' }}>{totalWeight} g</span>
          </div>

          {/* Cost */}
          <div className="stat-card-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <DollarSign size={16} style={{ color: 'var(--text-secondary)' }} />
              <span style={{ fontSize: '13px' }}>Build Cost</span>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: '#fff' }}>${totalPrice}</span>
          </div>

          {/* Current Draw */}
          <div className="stat-card-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Cpu size={16} style={{ color: 'var(--text-secondary)' }} />
              <span style={{ fontSize: '13px' }}>Current Amperage</span>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: 'var(--accent-orange)' }}>{totalCurrentDraw} mA</span>
          </div>

          {/* Battery calculation */}
          <div className="stat-card-row">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Battery size={16} style={{ color: 'var(--text-secondary)' }} />
              <span style={{ fontSize: '13px' }}>Est. Battery Run</span>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '13px', color: '#10b981' }}>{batteryLife} Hours</span>
          </div>
        </div>

        <hr style={{ border: 'none', borderTop: '1px solid var(--border-glass)' }} />

        {/* Summary note */}
        <div className="stat-card-row" style={{ background: 'rgba(255, 112, 42, 0.04)', border: '1px solid rgba(255, 112, 42, 0.15)', display: 'flex', flexDirection: 'column', gap: '8px', alignItems: 'start' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--accent-orange)' }}>
            <AlertCircle size={16} />
            <span style={{ fontSize: '12px', fontWeight: 600 }}>STEM Design Rule</span>
          </div>
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)', lineHeight: '1.4' }}>
            Adding more accessories increases the robot's functionality, but elevates **Gross Weight** and **Current Amperage**, reducing **Battery Runtime**. Great engineers design for balance!
          </p>
        </div>

        <button onClick={() => alert(`Your custom ${getRobotCapability()} build order has been simulated!\nParts breakdown cost: $${totalPrice}`)} className="btn btn-purple" style={{ marginTop: 'auto', padding: '12px' }}>
          <ShoppingCart size={16} /> Simulate Order
        </button>
      </div>
    </div>
  );
};
