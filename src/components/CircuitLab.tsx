import React, { useState } from 'react';
import { Zap, AlertTriangle, Lightbulb, RotateCcw, Award, CheckCircle } from 'lucide-react';

interface TerminalPoint {
  id: string;
  name: string;
  type: 'battery_pos' | 'battery_neg' | 'res_left' | 'res_right' | 'led_anode' | 'led_cathode';
  color: string;
  cx: number;
  cy: number;
}

interface Wire {
  from: string;
  to: string;
  color: string;
}

export const CircuitLab: React.FC = () => {
  // Define terminal points on the interactive canvas
  const terminals: TerminalPoint[] = [
    { id: 'bat_pos', name: 'Battery (+)', type: 'battery_pos', color: '#ef4444', cx: 80, cy: 90 },
    { id: 'bat_neg', name: 'Battery (-)', type: 'battery_neg', color: '#1e293b', cx: 80, cy: 190 },
    { id: 'res_l', name: 'Resistor Left', type: 'res_left', color: '#d97706', cx: 240, cy: 140 },
    { id: 'res_r', name: 'Resistor Right', type: 'res_right', color: '#d97706', cx: 380, cy: 140 },
    { id: 'led_a', name: 'LED Anode (+)', type: 'led_anode', color: '#3b82f6', cx: 520, cy: 100 },
    { id: 'led_c', name: 'LED Cathode (-)', type: 'led_cathode', color: '#3b82f6', cx: 520, cy: 180 }
  ];

  const [wires, setWires] = useState<Wire[]>([]);
  const [selectedTerminal, setSelectedTerminal] = useState<string | null>(null);
  const [isPowerOn, setIsPowerOn] = useState<boolean>(false);
  const [circuitStatus, setCircuitStatus] = useState<string>('Circuit offline. Draw wires to connect terminals, then turn on Power.');
  const [circuitType, setCircuitType] = useState<'offline' | 'success' | 'blown' | 'error'>('offline');
  const [activeLedColor, setActiveLedColor] = useState<string>('#ff5a5f'); // Red, Green, Blue
  const [wireColor, setWireColor] = useState<string>('#ef4444'); // Color of wires to draw
  const [earnedBadge, setEarnedBadge] = useState<boolean>(false);

  // Handle Terminal click
  const handleTerminalClick = (termId: string) => {
    if (isPowerOn) return; // Can't edit circuit while live

    if (selectedTerminal === null) {
      setSelectedTerminal(termId);
    } else {
      if (selectedTerminal === termId) {
        setSelectedTerminal(null); // Deselect
        return;
      }
      
      // Check if connection already exists
      const exists = wires.some(
        w => (w.from === selectedTerminal && w.to === termId) || (w.from === termId && w.to === selectedTerminal)
      );

      if (exists) {
        // Remove connection
        setWires(wires.filter(
          w => !((w.from === selectedTerminal && w.to === termId) || (w.from === termId && w.to === selectedTerminal))
        ));
      } else {
        // Add new connection wire
        setWires([...wires, { from: selectedTerminal, to: termId, color: wireColor }]);
      }
      
      setSelectedTerminal(null);
    }
  };

  // Check if two terminals are connected directly or indirectly
  const getConnectedTerminals = (start: string): string[] => {
    const visited = new Set<string>();
    const queue: string[] = [start];
    visited.add(start);

    while (queue.length > 0) {
      const curr = queue.shift()!;
      wires.forEach(w => {
        if (w.from === curr && !visited.has(w.to)) {
          visited.add(w.to);
          queue.push(w.to);
        } else if (w.to === curr && !visited.has(w.from)) {
          visited.add(w.from);
          queue.push(w.from);
        }
      });
    }

    return Array.from(visited);
  };

  // Validate the circuit
  const handleTogglePower = () => {
    if (isPowerOn) {
      setIsPowerOn(false);
      setCircuitStatus('Power turned off. Circuit offline.');
      setCircuitType('offline');
      return;
    }

    // Evaluate connections
    const posConns = getConnectedTerminals('bat_pos');
    const negConns = getConnectedTerminals('bat_neg');

    // 1. Check direct connection from Bat(+) to LED Anode AND LED Cathode to Bat(-)
    // This is overcurrent if no resistor is in series between Bat(+) and LED Anode
    const isDirectPosToLED = posConns.includes('led_a');
    const isDirectNegToLED = negConns.includes('led_c');
    
    // Check if resistor is in the loop correctly:
    // A correct loop must go: bat_pos -> Resistor (either end) -> Resistor (other end) -> led_a
    // AND led_c -> bat_neg.
    const hasResistorInSeries = (
      // Pos connected to res_l, res_r connected to led_a, led_c connected to neg
      (posConns.includes('res_l') && getConnectedTerminals('res_r').includes('led_a') && negConns.includes('led_c')) ||
      (posConns.includes('res_r') && getConnectedTerminals('res_l').includes('led_a') && negConns.includes('led_c')) ||
      // Or resistor is placed on negative side: pos connected to led_a, led_c connected to res_l, res_r to neg
      (posConns.includes('led_a') && getConnectedTerminals('led_c').includes('res_l') && getConnectedTerminals('res_r').includes('bat_neg')) ||
      (posConns.includes('led_a') && getConnectedTerminals('led_c').includes('res_r') && getConnectedTerminals('res_l').includes('bat_neg'))
    );

    if (hasResistorInSeries) {
      setIsPowerOn(true);
      setCircuitStatus('SUCCESS! LED is glowing safely. The Resistor limits current flow to a perfect 20mA.');
      setCircuitType('success');
      setEarnedBadge(true);
    } 
    else if (isDirectPosToLED && isDirectNegToLED) {
      // Burnout! Short circuit / Overcurrent
      setIsPowerOn(true);
      setCircuitStatus('BOOM! The LED burned out! 💥 You forgot the Resistor. Direct 9V current exceeds the 20mA LED limit.');
      setCircuitType('blown');
    }
    else if (posConns.includes('led_c') && negConns.includes('led_a')) {
      // Reverse Polarity
      setIsPowerOn(true);
      setCircuitStatus('POLARITY WARNING: Circuit is closed, but LED is backwards! Diodes only allow current in one direction (+ to -).');
      setCircuitType('error');
    }
    else {
      // Open / incomplete circuit
      setIsPowerOn(true);
      setCircuitStatus('OPEN CIRCUIT: Loop incomplete. Connect Bat (+) to LED Anode (via Resistor) and LED Cathode to Bat (-).');
      setCircuitType('error');
    }
  };

  const handleReset = () => {
    setWires([]);
    setSelectedTerminal(null);
    setIsPowerOn(false);
    setCircuitStatus('Circuit reset. Connect battery terminals, resistor legs, and LED pins.');
    setCircuitType('offline');
  };

  return (
    <div className="circuit-workspace glass-panel" style={{
      display: 'grid',
      gridTemplateColumns: '1fr 340px',
      gap: '24px',
      padding: '24px',
      maxWidth: '1100px',
      margin: '0 auto',
      borderRadius: '24px',
      background: 'var(--bg-card)'
    }}>
      <style>{`
        .breadboard-container {
          position: relative;
          background: #f4eee1;
          border: 4px solid #dcd5c4;
          border-radius: 20px;
          height: 380px;
          overflow: hidden;
          box-shadow: inset 0 2px 10px rgba(0,0,0,0.1);
        }
        .breadboard-pin-grid {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background-image: radial-gradient(#6c6555 1.5px, transparent 1.5px);
          background-size: 20px 20px;
          opacity: 0.15;
          pointer-events: none;
        }
        .wire-btn {
          width: 28px;
          height: 28px;
          border-radius: 50%;
          border: 2px solid #fff;
          cursor: pointer;
          transition: transform 0.2s;
        }
        .wire-btn:hover {
          transform: scale(1.15);
        }
        .wire-btn.active {
          box-shadow: 0 0 10px currentColor;
          transform: scale(1.2);
        }
        .led-glow-ring {
          position: absolute;
          border-radius: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          mix-blend-mode: screen;
          animation: glowPulse 2s infinite ease-in-out;
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.4; transform: translate(-50%, -50%) scale(1); }
          50% { opacity: 0.8; transform: translate(-50%, -50%) scale(1.2); }
        }
        .circuit-control-panel {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }
      `}</style>

      {/* Left Column: Interactive Circuit Board */}
      <div className="breadboard-scroll-wrapper" style={{ width: '100%', overflowX: 'auto', paddingBottom: '16px' }}>
        <div className="breadboard-container" style={{ minWidth: '600px' }}>
          <div className="breadboard-pin-grid" />
        
        {/* Draw Component Visuals (Battery, Resistor, LED) */}
        <svg style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 1 }}>
          {/* 1. BATTERY DRAWING */}
          <rect x="40" y="50" width="80" height="180" rx="10" fill="#1e293b" stroke="#334155" strokeWidth="3" />
          <rect x="55" y="40" width="50" height="10" fill="#475569" />
          {/* Sockets */}
          <circle cx="80" cy="90" r="16" fill="#7f1d1d" />
          <circle cx="80" cy="190" r="16" fill="#0f172a" />
          <text x="80" y="94" fill="#ff8888" fontSize="13" fontWeight="bold" textAnchor="middle">+</text>
          <text x="80" y="194" fill="#a6b1b7" fontSize="13" fontWeight="bold" textAnchor="middle">-</text>
          <text x="80" y="145" fill="#a6b1b7" fontSize="11" textAnchor="middle" transform="rotate(-90 80 145)" letterSpacing="1">9V BATTERY</text>

          {/* 2. RESISTOR DRAWING */}
          <line x1="200" y1="140" x2="420" y2="140" stroke="#94a3b8" strokeWidth="4" />
          {/* Resistor Body */}
          <rect x="250" y="125" width="120" height="30" rx="6" fill="#f0dca8" stroke="#d97706" strokeWidth="2.5" />
          {/* Color Bands (220 Ohm: Red, Red, Brown, Gold) */}
          <rect x="270" y="125" width="8" height="30" fill="#ef4444" />
          <rect x="290" y="125" width="8" height="30" fill="#ef4444" />
          <rect x="310" y="125" width="8" height="30" fill="#78350f" />
          <rect x="340" y="125" width="8" height="30" fill="#eab308" />
          <text x="310" y="175" fill="#3c4852" fontSize="11" fontWeight="600" textAnchor="middle">RESISTOR (220Ω)</text>

          {/* 3. LED DRAWING */}
          {/* Anode/Cathode Legs */}
          <line x1="520" y1="100" x2="520" y2="135" stroke="#94a3b8" strokeWidth="3.5" />
          <line x1="520" y1="145" x2="520" y2="180" stroke="#94a3b8" strokeWidth="3.5" />
          
          {/* LED Plastic Dome */}
          {circuitType === 'blown' ? (
            // Blown LED (Smoky black)
            <circle cx="520" cy="140" r="22" fill="#1e293b" stroke="#334155" strokeWidth="2" />
          ) : (
            // Colored LED
            <circle cx="520" cy="140" r="22" fill={isPowerOn && circuitType === 'success' ? activeLedColor : shadeColor(activeLedColor, 0.45)} stroke={activeLedColor} strokeWidth="2" />
          )}
          <circle cx="520" cy="140" r="14" fill="rgba(255,255,255,0.2)" />
          <text x="520" y="75" fill="#3c4852" fontSize="11" fontWeight="600" textAnchor="middle">DIODE LED</text>

          {/* Draw connecting Wires */}
          {wires.map((w, idx) => {
            const startPt = terminals.find(t => t.id === w.from);
            const endPt = terminals.find(t => t.id === w.to);
            if (!startPt || !endPt) return null;

            // Draw wire as curved bezier curve
            const midX = (startPt.cx + endPt.cx) / 2;
            const midY = Math.min(startPt.cy, endPt.cy) - 60; // dip path up
            const pathD = `M ${startPt.cx} ${startPt.cy} Q ${midX} ${midY} ${endPt.cx} ${endPt.cy}`;

            return (
              <g key={idx}>
                {/* Solid base wire */}
                <path
                  d={pathD}
                  fill="none"
                  stroke={w.color}
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  opacity="0.95"
                />
                
                {/* Flowing dashed current stroke overlay */}
                {isPowerOn && circuitType === 'success' && (
                  <path
                    d={pathD}
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray="6 12"
                    className="flowing-wire-path"
                    opacity="0.9"
                  />
                )}

                {/* Glowing current particles (electrons moving along path) */}
                {isPowerOn && circuitType === 'success' && (
                  <circle r="4.5" fill="#ffd700" style={{ filter: 'drop-shadow(0 0 4px #ffd700)' }}>
                    <animateMotion dur="1.8s" repeatCount="indefinite" path={pathD} />
                  </circle>
                )}
              </g>
            );
          })}
        </svg>

        {/* 4. Interactive Clickable Terminals (Hotspots) */}
        {terminals.map(t => (
          <button
            key={t.id}
            onClick={() => handleTerminalClick(t.id)}
            disabled={isPowerOn}
            style={{
              position: 'absolute',
              top: `${t.cy}px`,
              left: `${t.cx}px`,
              transform: 'translate(-50%, -50%)',
              width: '24px',
              height: '24px',
              borderRadius: '50%',
              backgroundColor: t.color,
              border: selectedTerminal === t.id ? '3px solid #fff' : '2px solid rgba(0,0,0,0.3)',
              cursor: isPowerOn ? 'not-allowed' : 'pointer',
              zIndex: 10,
              boxShadow: selectedTerminal === t.id ? '0 0 10px rgba(0,0,0,0.5)' : 'none'
            }}
            title={t.name}
          />
        ))}

        {/* Glowing Aura Ring overlaying when LED lights up successfully */}
        {isPowerOn && circuitType === 'success' && (
          <div className="led-glow-ring" style={{
            top: '140px',
            left: '520px',
            width: '120px',
            height: '120px',
            background: `radial-gradient(circle, ${activeLedColor} 20%, transparent 70%)`
          }} />
        )}

        {/* Smoke Puff indicator if LED blows up */}
        {isPowerOn && circuitType === 'blown' && (
          <div style={{
            position: 'absolute',
            top: '120px',
            left: '520px',
            transform: 'translate(-50%, -50%)',
            fontSize: '32px',
            animation: 'float 2s infinite ease-out',
            pointerEvents: 'none',
            zIndex: 12
          }}>
            💥💨
          </div>
        )}

        {/* Dynamic spark explosion particles if circuit blows up */}
        {isPowerOn && circuitType === 'blown' && (
          <>
            {Array.from({ length: 14 }).map((_, i) => {
              const angle = (i * Math.PI * 2) / 14;
              const distance = 50 + Math.random() * 60;
              const dx = `${Math.cos(angle) * distance}px`;
              const dy = `${Math.sin(angle) * distance}px`;
              return (
                <div
                  key={i}
                  className="spark-particle"
                  style={{
                    '--dx': dx,
                    '--dy': dy,
                    animationDelay: `${Math.random() * 0.12}s`
                  } as React.CSSProperties}
                />
              );
            })}
          </>
        )}

        {/* Dynamic Spark Sparkles if circuit lights up */}
        {isPowerOn && circuitType === 'success' && (
          <div style={{
            position: 'absolute',
            top: '110px',
            left: '520px',
            color: activeLedColor,
            fontSize: '18px',
            animation: 'glowPulse 1s infinite alternate',
            zIndex: 12
          }}>
            ✨
          </div>
        )}
        </div>
      </div>

      {/* Right Column: Information & Wiring tools */}
      <div className="circuit-control-panel">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Zap size={20} style={{ color: 'var(--accent-orange)' }} />
            <h3 style={{ fontSize: '18px', color: 'var(--text-bright)' }}>Circuit Builder</h3>
          </div>

          {/* Color Selector */}
          <div style={{ marginBottom: '16px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
              1. CHOOSE WIRE COLOR
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              {['#ef4444', '#1e293b', '#2563eb', '#10b981'].map(color => (
                <button
                  key={color}
                  onClick={() => setWireColor(color)}
                  className={`wire-btn ${wireColor === color ? 'active' : ''}`}
                  style={{ backgroundColor: color, color: color }}
                />
              ))}
            </div>
          </div>

          {/* LED Color selector */}
          <div style={{ marginBottom: '16px' }}>
            <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)', display: 'block', marginBottom: '8px' }}>
              2. CHOOSE LED BEAM COLOR
            </span>
            <div style={{ display: 'flex', gap: '8px' }}>
              {[
                { name: 'Red', hex: '#ff5a5f' },
                { name: 'Green', hex: '#2ecc71' },
                { name: 'Blue', hex: '#1e88e5' }
              ].map(led => (
                <button
                  key={led.hex}
                  onClick={() => setActiveLedColor(led.hex)}
                  disabled={isPowerOn}
                  className="btn btn-outline"
                  style={{
                    padding: '6px 12px',
                    fontSize: '12px',
                    borderColor: activeLedColor === led.hex ? led.hex : 'var(--border-glass)',
                    color: activeLedColor === led.hex ? led.hex : 'var(--text-secondary)',
                    background: activeLedColor === led.hex ? `${led.hex}0f` : 'transparent'
                  }}
                >
                  {led.name}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Validation Dashboard */}
        <div>
          <div className="telemetry-screen" style={{
            background: circuitType === 'success' ? '#ecfdf5' :
                        circuitType === 'blown' ? '#fef2f2' :
                        circuitType === 'error' ? '#fffbeb' : 'var(--bg-input)',
            border: `2px solid ${
              circuitType === 'success' ? '#059669' :
              circuitType === 'blown' ? '#dc2626' :
              circuitType === 'error' ? '#d97706' : 'var(--border-glass)'
            }`,
            color: circuitType === 'success' ? '#065f46' :
                   circuitType === 'blown' ? '#991b1b' :
                   circuitType === 'error' ? '#92400e' : 'var(--text-primary)',
            minHeight: '110px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 'bold', fontSize: '11px', marginBottom: '4px' }}>
              {circuitType === 'success' ? <CheckCircle size={12} /> : <AlertTriangle size={12} />}
              SYSTEM_DIAGNOSTICS
            </div>
            <p style={{ fontSize: '12px', color: 'inherit', margin: 0, fontWeight: 500, lineHeight: '1.4' }}>
              {circuitStatus}
            </p>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button
              onClick={handleTogglePower}
              className="btn btn-cyan"
              style={{
                padding: '10px',
                fontSize: '13px',
                backgroundColor: isPowerOn ? 'var(--text-secondary)' : 'var(--accent-cyan)'
              }}
            >
              <Lightbulb size={14} /> {isPowerOn ? 'Power OFF' : 'Power ON'}
            </button>
            <button
              onClick={handleReset}
              className="btn btn-outline"
              style={{ padding: '10px', fontSize: '13px' }}
            >
              <RotateCcw size={14} /> Clear Board
            </button>
          </div>
        </div>

        {/* Badge popups */}
        {earnedBadge && (
          <div className="glass-panel" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '12px',
            padding: '12px',
            border: '2px solid var(--accent-green)',
            background: 'rgba(46, 204, 113, 0.05)',
            marginTop: '16px'
          }}>
            <Award size={32} style={{ color: 'var(--accent-green)', flexShrink: 0 }} />
            <div>
              <h4 style={{ fontSize: '13px', color: 'var(--text-bright)' }}>Circuit Designer Badge!</h4>
              <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>You successfully routed 9V of current through a resistor in series to safely illuminate the LED.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Helper hex shade functions
function shadeColor(color: string, percent: number) {
  if (color.startsWith('#')) {
    let R = parseInt(color.substring(1, 3), 16);
    let G = parseInt(color.substring(3, 5), 16);
    let B = parseInt(color.substring(5, 7), 16);

    R = Math.min(255, Math.max(0, Math.round(R * percent)));
    G = Math.min(255, Math.max(0, Math.round(G * percent)));
    B = Math.min(255, Math.max(0, Math.round(B * percent)));

    const rHex = R.toString(16).padStart(2, '0');
    const gHex = G.toString(16).padStart(2, '0');
    const bHex = B.toString(16).padStart(2, '0');

    return `#${rHex}${gHex}${bHex}`;
  }
  return color;
}
