import React, { useState, useEffect, useRef } from 'react';
import { Settings, Play, RefreshCw, Hand, Cpu } from 'lucide-react';

export const RoboticArm3D: React.FC = () => {
  // States for angles
  const [yaw, setYaw] = useState<number>(45);       // Base Rotation (0 - 360)
  const [pitch1, setPitch1] = useState<number>(-25); // Shoulder Joint (-60 - 60)
  const [pitch2, setPitch2] = useState<number>(35);  // Elbow Joint (-60 - 90)
  const [gripper, setGripper] = useState<number>(15); // Gripper Width (5 - 25)
  const [isAnimating, setIsAnimating] = useState<boolean>(false);
  const [activePreset, setActivePreset] = useState<string>('');
  
  // Animation ref
  const animIntervalRef = useRef<number | null>(null);

  // Stop animations on unmount
  useEffect(() => {
    return () => {
      if (animIntervalRef.current) clearInterval(animIntervalRef.current);
    };
  }, []);

  // Smooth transition interpolation
  const animateTo = (
    targetYaw: number,
    targetPitch1: number,
    targetPitch2: number,
    targetGripper: number,
    duration: number = 1000,
    callback?: () => void
  ) => {
    if (animIntervalRef.current) clearInterval(animIntervalRef.current);
    setIsAnimating(true);

    const startTime = Date.now();
    const startYaw = yaw;
    const startPitch1 = pitch1;
    const startPitch2 = pitch2;
    const startGripper = gripper;

    const tick = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing function (easeInOutCubic)
      const ease = progress < 0.5 
        ? 4 * progress * progress * progress 
        : 1 - Math.pow(-2 * progress + 2, 3) / 2;

      setYaw(startYaw + (targetYaw - startYaw) * ease);
      setPitch1(startPitch1 + (targetPitch1 - startPitch1) * ease);
      setPitch2(startPitch2 + (targetPitch2 - startPitch2) * ease);
      setGripper(startGripper + (targetGripper - startGripper) * ease);

      if (progress < 1) {
        animIntervalRef.current = requestAnimationFrame(tick) as any;
      } else {
        setIsAnimating(false);
        if (callback) callback();
      }
    };

    animIntervalRef.current = requestAnimationFrame(tick) as any;
  };

  // Robot Action Sequences
  const triggerPreset = (preset: string) => {
    setActivePreset(preset);
    
    if (preset === 'wave') {
      // Wave sequence
      animateTo(120, -10, 45, 15, 600, () => {
        animateTo(60, -10, 45, 15, 600, () => {
          animateTo(120, -10, 45, 15, 600, () => {
            animateTo(45, -25, 35, 15, 800, () => {
              setActivePreset('');
            });
          });
        });
      });
    } else if (preset === 'grab') {
      // Pick up action sequence
      // 1. Move down & open gripper
      animateTo(45, 30, -10, 25, 800, () => {
        // 2. Close gripper (grab)
        animateTo(45, 30, -10, 6, 400, () => {
          // 3. Lift up
          animateTo(45, -30, 40, 6, 800, () => {
            // 4. Move to new yaw
            animateTo(225, -30, 40, 6, 1000, () => {
              // 5. Move down
              animateTo(225, 25, -5, 6, 800, () => {
                // 6. Release gripper
                animateTo(225, 25, -5, 25, 400, () => {
                  // 7. Return home
                  animateTo(45, -25, 35, 15, 1000, () => {
                    setActivePreset('');
                  });
                });
              });
            });
          });
        });
      });
    } else if (preset === 'dance') {
      // Complex kinematics demonstration
      animateTo(180, 40, -40, 25, 600, () => {
        animateTo(270, -20, 70, 5, 600, () => {
          animateTo(90, 40, -30, 25, 600, () => {
            animateTo(45, -25, 35, 15, 800, () => {
              setActivePreset('');
            });
          });
        });
      });
    } else if (preset === 'reset') {
      animateTo(45, -25, 35, 15, 800, () => {
        setActivePreset('');
      });
    }
  };

  return (
    <div className="robotic-arm-workspace glass-panel" style={{
      display: 'grid',
      gridTemplateColumns: '1fr 340px',
      gap: '24px',
      padding: '24px',
      maxWidth: '1100px',
      margin: '0 auto',
      border: '1px solid var(--border-glass)',
      borderRadius: '20px'
    }}>
      <style>{`
        .viewport-3d {
          position: relative;
          perspective: 1200px;
          transform-style: preserve-3d;
          width: 100%;
          height: 480px;
          border-radius: 16px;
          background: radial-gradient(circle at center, #111827 0%, #030712 100%);
          overflow: hidden;
          border: 1px solid var(--border-glass);
        }
        .grid-floor-detailed {
          position: absolute;
          bottom: 0;
          width: 200%;
          height: 200%;
          background-image: 
            linear-gradient(rgba(0, 240, 255, 0.08) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 240, 255, 0.08) 1px, transparent 1px);
          background-size: 40px 40px;
          transform: rotateX(80deg) translateY(-50%) translateZ(-40px);
          transform-origin: center bottom;
          opacity: 0.6;
          pointer-events: none;
        }
        .scene-container {
          position: absolute;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        /* 3D Box Builder */
        .box-3d {
          position: absolute;
          transform-style: preserve-3d;
        }
        .face-3d {
          position: absolute;
          box-sizing: border-box;
          border: 1px solid rgba(0, 240, 255, 0.35);
          background: rgba(22, 30, 56, 0.85);
          box-shadow: inset 0 0 15px rgba(0, 240, 255, 0.15);
        }
        /* Controls & Readouts */
        .telemetry-readout {
          display: flex;
          flex-direction: column;
          gap: 6px;
          background: rgba(5, 8, 22, 0.6);
          border: 1px solid var(--border-glass);
          border-radius: 10px;
          padding: 12px;
          font-family: var(--font-mono);
          font-size: 11px;
          color: var(--accent-cyan);
        }
        .control-group {
          margin-bottom: 20px;
        }
        .control-label {
          display: flex;
          justify-content: space-between;
          font-family: var(--font-heading);
          font-size: 13px;
          font-weight: 500;
          color: var(--text-primary);
          margin-bottom: 6px;
        }
        .control-label span:last-child {
          color: var(--accent-cyan);
          font-family: var(--font-mono);
        }
        .slider-custom {
          width: 100%;
          -webkit-appearance: none;
          background: rgba(255, 255, 255, 0.1);
          height: 6px;
          border-radius: 3px;
          outline: none;
        }
        .slider-custom::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 16px;
          height: 16px;
          border-radius: 50%;
          background: var(--accent-cyan);
          cursor: pointer;
          box-shadow: 0 0 8px var(--accent-cyan);
          transition: transform 0.1s;
        }
        .slider-custom::-webkit-slider-thumb:hover {
          transform: scale(1.25);
        }
        .preset-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 10px;
          margin-top: 15px;
        }
        .telemetry-badge {
          position: absolute;
          top: 16px;
          left: 16px;
          background: rgba(0, 240, 255, 0.06);
          border: 1px solid var(--accent-cyan);
          color: var(--accent-cyan);
          padding: 4px 10px;
          border-radius: 20px;
          font-family: var(--font-mono);
          font-size: 11px;
          display: flex;
          align-items: center;
          gap: 6px;
          text-shadow: 0 0 5px rgba(0, 240, 255, 0.5);
          box-shadow: inset 0 0 8px rgba(0, 240, 255, 0.1);
          z-index: 10;
        }
        @media (max-width: 900px) {
          .robotic-arm-workspace {
            grid-template-columns: 1fr;
          }
          .viewport-3d {
            height: 360px;
          }
        }
      `}</style>

      {/* 3D Viewport Side */}
      <div style={{ position: 'relative' }}>
        <div className="telemetry-badge">
          <Cpu size={12} className="glow-pulse" />
          KINEMATICS ENGINE: ACTIVE
        </div>
        <div className="viewport-3d">
          <div className="grid-floor-detailed"></div>
          
          {/* 3D Scene Wrapper */}
          <div className="scene-container" style={{
            // Apply 3D perspective rotation controlled by Yaw state
            transform: `translateY(40px) rotateX(-20deg) rotateY(${yaw}deg)`
          }}>
            {/* Base Pedestal */}
            <div className="box-3d" style={{
              bottom: '-80px',
              left: '-50px',
              width: '100px',
              height: '30px',
              transform: 'translateZ(0)',
              transformStyle: 'preserve-3d'
            }}>
              {/* Front */}
              <div className="face-3d" style={{ width: '100px', height: '30px', transform: 'translateZ(50px)', background: '#1e293b' }} />
              {/* Back */}
              <div className="face-3d" style={{ width: '100px', height: '30px', transform: 'rotateY(180deg) translateZ(50px)', background: '#1e293b' }} />
              {/* Left */}
              <div className="face-3d" style={{ width: '100px', height: '30px', transform: 'rotateY(-90deg) translateZ(50px)', background: '#111827' }} />
              {/* Right */}
              <div className="face-3d" style={{ width: '100px', height: '30px', transform: 'rotateY(90deg) translateZ(50px)', background: '#111827' }} />
              {/* Top */}
              <div className="face-3d" style={{ width: '100px', height: '100px', transform: 'rotateX(90deg) translateZ(50px)', background: '#334155', border: '1px solid var(--accent-cyan)' }} />
            </div>

            {/* Rotating Base Joint Hub */}
            <div className="box-3d" style={{
              bottom: '-50px',
              left: '-25px',
              width: '50px',
              height: '40px',
              transform: 'translateZ(0)',
              transformStyle: 'preserve-3d'
            }}>
              <div className="face-3d" style={{ width: '50px', height: '40px', transform: 'translateZ(25px)', background: '#334155' }} />
              <div className="face-3d" style={{ width: '50px', height: '40px', transform: 'rotateY(180deg) translateZ(25px)', background: '#334155' }} />
              <div className="face-3d" style={{ width: '50px', height: '40px', transform: 'rotateY(-90deg) translateZ(25px)', background: '#1e293b' }} />
              <div className="face-3d" style={{ width: '50px', height: '40px', transform: 'rotateY(90deg) translateZ(25px)', background: '#1e293b' }} />
              <div className="face-3d" style={{ width: '50px', height: '50px', transform: 'rotateX(90deg) translateZ(25px)', background: 'var(--accent-cyan)', opacity: 0.8 }} />
            </div>

            {/* Link 1: Shoulder segment (rotates with pitch1) */}
            <div className="box-3d" style={{
              bottom: '-10px',
              left: '-15px',
              width: '30px',
              height: '110px',
              transformOrigin: 'center bottom',
              transform: `rotateZ(${pitch1}deg)`,
              transformStyle: 'preserve-3d'
            }}>
              {/* Front */}
              <div className="face-3d" style={{ width: '30px', height: '110px', transform: 'translateZ(15px)', background: 'linear-gradient(to top, #1e293b, #475569)' }} />
              {/* Back */}
              <div className="face-3d" style={{ width: '30px', height: '110px', transform: 'rotateY(180deg) translateZ(15px)', background: 'linear-gradient(to top, #1e293b, #475569)' }} />
              {/* Left */}
              <div className="face-3d" style={{ width: '30px', height: '110px', transform: 'rotateY(-90deg) translateZ(15px)', background: '#0f172a' }} />
              {/* Right */}
              <div className="face-3d" style={{ width: '30px', height: '110px', transform: 'rotateY(90deg) translateZ(15px)', background: '#0f172a' }} />
              {/* Joint Hub visual representation at the elbow (top of Link 1) */}
              <div className="face-3d" style={{ width: '30px', height: '30px', transform: 'rotateX(90deg) translateZ(15px)', background: 'var(--accent-purple)' }} />

              {/* Link 2: Forearm segment (nested inside shoulder rotation, rotates with pitch2) */}
              <div className="box-3d" style={{
                bottom: '100px', // Nest at the elbow of Link 1
                left: '5px',
                width: '20px',
                height: '90px',
                transformOrigin: 'center bottom',
                transform: `rotateZ(${pitch2}deg)`,
                transformStyle: 'preserve-3d'
              }}>
                {/* Front */}
                <div className="face-3d" style={{ width: '20px', height: '90px', transform: 'translateZ(10px)', background: 'linear-gradient(to top, #334155, #64748b)' }} />
                {/* Back */}
                <div className="face-3d" style={{ width: '20px', height: '90px', transform: 'rotateY(180deg) translateZ(10px)', background: 'linear-gradient(to top, #334155, #64748b)' }} />
                {/* Left */}
                <div className="face-3d" style={{ width: '20px', height: '90px', transform: 'rotateY(-90deg) translateZ(10px)', background: '#1e293b' }} />
                {/* Right */}
                <div className="face-3d" style={{ width: '20px', height: '90px', transform: 'rotateY(90deg) translateZ(10px)', background: '#1e293b' }} />

                {/* Gripper Wrist Assembly (at the top of Link 2) */}
                <div className="box-3d" style={{
                  bottom: '90px',
                  left: '-5px',
                  width: '30px',
                  height: '15px',
                  transformStyle: 'preserve-3d'
                }}>
                  <div className="face-3d" style={{ width: '30px', height: '15px', transform: 'translateZ(15px)', background: 'var(--accent-orange)' }} />
                  <div className="face-3d" style={{ width: '30px', height: '15px', transform: 'rotateY(180deg) translateZ(15px)', background: 'var(--accent-orange)' }} />
                  <div className="face-3d" style={{ width: '30px', height: '15px', transform: 'rotateY(-90deg) translateZ(15px)', background: '#334155' }} />
                  <div className="face-3d" style={{ width: '30px', height: '15px', transform: 'rotateY(90deg) translateZ(15px)', background: '#334155' }} />

                  {/* Gripper Left Claw */}
                  <div className="box-3d" style={{
                    bottom: '15px',
                    left: '2px',
                    width: '6px',
                    height: '25px',
                    transformOrigin: 'top right',
                    // Displace claw outward according to gripper state
                    transform: `translateX(${-gripper / 3}px) rotateZ(-10deg)`,
                    transformStyle: 'preserve-3d'
                  }}>
                    <div className="face-3d" style={{ width: '6px', height: '25px', transform: 'translateZ(5px)', background: 'var(--accent-cyan)' }} />
                    <div className="face-3d" style={{ width: '6px', height: '25px', transform: 'rotateY(180deg) translateZ(5px)', background: 'var(--accent-cyan)' }} />
                    <div className="face-3d" style={{ width: '10px', height: '25px', transform: 'rotateY(-90deg) translateZ(5px)', background: '#1e293b' }} />
                    <div className="face-3d" style={{ width: '10px', height: '25px', transform: 'rotateY(90deg) translateZ(5px)', background: '#1e293b' }} />
                  </div>

                  {/* Gripper Right Claw */}
                  <div className="box-3d" style={{
                    bottom: '15px',
                    right: '2px',
                    width: '6px',
                    height: '25px',
                    transformOrigin: 'top left',
                    // Displace claw outward according to gripper state
                    transform: `translateX(${gripper / 3}px) rotateZ(10deg)`,
                    transformStyle: 'preserve-3d'
                  }}>
                    <div className="face-3d" style={{ width: '6px', height: '25px', transform: 'translateZ(5px)', background: 'var(--accent-cyan)' }} />
                    <div className="face-3d" style={{ width: '6px', height: '25px', transform: 'rotateY(180deg) translateZ(5px)', background: 'var(--accent-cyan)' }} />
                    <div className="face-3d" style={{ width: '10px', height: '25px', transform: 'rotateY(-90deg) translateZ(5px)', background: '#1e293b' }} />
                    <div className="face-3d" style={{ width: '10px', height: '25px', transform: 'rotateY(90deg) translateZ(5px)', background: '#1e293b' }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Control Panel Side */}
      <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Settings size={20} className="glow-pulse" style={{ color: 'var(--accent-cyan)' }} />
            <h3 style={{ fontSize: '18px', fontFamily: 'var(--font-heading)' }}>Control Panel</h3>
          </div>

          {/* Slider 1: Base Rotation (Yaw) */}
          <div className="control-group">
            <div className="control-label">
              <span>Base Yaw</span>
              <span>{Math.round(yaw)}°</span>
            </div>
            <input
              type="range"
              min="0"
              max="360"
              value={yaw}
              onChange={(e) => setYaw(Number(e.target.value))}
              disabled={isAnimating}
              className="slider-custom"
            />
          </div>

          {/* Slider 2: Shoulder Pitch */}
          <div className="control-group">
            <div className="control-label">
              <span>Shoulder Pitch</span>
              <span>{Math.round(pitch1)}°</span>
            </div>
            <input
              type="range"
              min="-60"
              max="60"
              value={pitch1}
              onChange={(e) => setPitch1(Number(e.target.value))}
              disabled={isAnimating}
              className="slider-custom"
            />
          </div>

          {/* Slider 3: Elbow Pitch */}
          <div className="control-group">
            <div className="control-label">
              <span>Elbow Pitch</span>
              <span>{Math.round(pitch2)}°</span>
            </div>
            <input
              type="range"
              min="-60"
              max="90"
              value={pitch2}
              onChange={(e) => setPitch2(Number(e.target.value))}
              disabled={isAnimating}
              className="slider-custom"
            />
          </div>

          {/* Slider 4: Gripper Gap */}
          <div className="control-group">
            <div className="control-label">
              <span>Gripper Claw</span>
              <span>{Math.round(gripper)}mm</span>
            </div>
            <input
              type="range"
              min="5"
              max="25"
              value={gripper}
              onChange={(e) => setGripper(Number(e.target.value))}
              disabled={isAnimating}
              className="slider-custom"
            />
          </div>
        </div>

        {/* Action Presets */}
        <div>
          <div style={{ margin: '15px 0 10px', fontSize: '12px', fontWeight: 600, color: 'var(--text-secondary)' }}>
            MACRO SEQUENCES (AUTONOMOUS)
          </div>
          <div className="telemetry-readout" style={{ marginBottom: '15px' }}>
            <div>X_COORD: {(160 * Math.cos((yaw * Math.PI) / 180) * Math.cos((pitch1 * Math.PI) / 180)).toFixed(1)} mm</div>
            <div>Y_COORD: {(160 * Math.sin((yaw * Math.PI) / 180) * Math.cos((pitch1 * Math.PI) / 180)).toFixed(1)} mm</div>
            <div>Z_COORD: {(160 * Math.sin((pitch1 * Math.PI) / 180) + 110 * Math.sin((pitch2 * Math.PI) / 180)).toFixed(1)} mm</div>
            <div>STATUS: {isAnimating ? `EXECUTING PRESET [${activePreset.toUpperCase()}]` : 'AWAITING INPUT'}</div>
          </div>
          
          <div className="preset-grid">
            <button
              onClick={() => triggerPreset('wave')}
              disabled={isAnimating}
              className="btn btn-outline"
              style={{ padding: '8px 12px', fontSize: '12px' }}
            >
              <Hand size={14} /> Wave Hello
            </button>
            <button
              onClick={() => triggerPreset('grab')}
              disabled={isAnimating}
              className="btn btn-cyan"
              style={{ padding: '8px 12px', fontSize: '12px' }}
            >
              <Play size={14} /> Pick & Place
            </button>
            <button
              onClick={() => triggerPreset('dance')}
              disabled={isAnimating}
              className="btn btn-purple"
              style={{ padding: '8px 12px', fontSize: '12px' }}
            >
              <Cpu size={14} /> Robot Dance
            </button>
            <button
              onClick={() => triggerPreset('reset')}
              disabled={isAnimating}
              className="btn btn-outline"
              style={{ padding: '8px 12px', fontSize: '12px', borderColor: 'var(--accent-orange)', color: 'var(--accent-orange)' }}
            >
              <RefreshCw size={14} /> Reset Pose
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
