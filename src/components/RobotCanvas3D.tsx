import React, { useRef, useState, useEffect } from 'react';
import { Move, Settings, Play, Hand, RefreshCw } from 'lucide-react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Face {
  indices: number[];
  color: string;
}

export const RobotCanvas3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Mechanical Joints States
  const [yaw, setYaw] = useState<number>(45);       // Base Y-rotation
  const [pitch1, setPitch1] = useState<number>(-20); // Shoulder Z-rotation
  const [pitch2, setPitch2] = useState<number>(30);  // Elbow Z-rotation
  const [gripper, setGripper] = useState<number>(12); // Gripper gap (4 to 20)
  
  // Camera Orbit Control States (User can drag mouse on canvas to rotate scene!)
  const [camYaw, setCamYaw] = useState<number>(-30);   // Camera angle around Y-axis
  const [camPitch, setCamPitch] = useState<number>(20); // Camera angle around X-axis
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const camStartRef = useRef({ yaw: 0, pitch: 0 });

  // Autonomous macro sequencer
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  // Inactivity automated scanning tracking
  const lastInteractionRef = useRef<number>(Date.now());
  const [isScanning, setIsScanning] = useState<boolean>(false);

  const touchInteraction = () => {
    lastInteractionRef.current = Date.now();
  };

  // Monitor inactivity to auto-start scanning
  useEffect(() => {
    const checkIdle = setInterval(() => {
      const idleTime = Date.now() - lastInteractionRef.current;
      if (idleTime > 4000 && !isAnimating) {
        setIsScanning(true);
      } else {
        setIsScanning(false);
      }
    }, 500);

    return () => clearInterval(checkIdle);
  }, [isAnimating]);

  // Automated scanning kinematics ticks
  useEffect(() => {
    let animFrame: number;
    const tickScan = () => {
      if (isScanning && !isAnimating) {
        const time = Date.now() * 0.0015;
        setYaw(45 + Math.sin(time) * 35);
        setPitch1(-20 + Math.sin(time * 1.5) * 8);
        setPitch2(30 + Math.cos(time * 2) * 12);
        setGripper(12 + Math.sin(time * 3) * 4);
      }
      animFrame = requestAnimationFrame(tickScan);
    };
    animFrame = requestAnimationFrame(tickScan);
    return () => cancelAnimationFrame(animFrame);
  }, [isScanning, isAnimating]);
  const [activeMacro, setActiveMacro] = useState<string>('');
  const animFrameRef = useRef<number | null>(null);

  // Predefined animations kinematics
  const runMacro = (macro: string) => {
    if (isAnimating) return;
    setIsAnimating(true);
    setActiveMacro(macro);
    const startTime = Date.now();

    const tick = () => {
      const elapsed = Date.now() - startTime;
      
      if (macro === 'wave') {
        const duration = 2400;
        const progress = elapsed / duration;
        if (progress >= 1) {
          setIsAnimating(false);
          setActiveMacro('');
          return;
        }
        // Wave back and forth
        const waveAngle = Math.sin(progress * Math.PI * 6) * 25;
        setYaw(45 + Math.sin(progress * Math.PI * 2) * 20);
        setPitch1(-15 + Math.cos(progress * Math.PI * 2) * 10);
        setPitch2(40 + waveAngle);
        setGripper(15 + Math.sin(progress * Math.PI * 4) * 5);
      } 
      else if (macro === 'pick') {
        const duration = 3000;
        const progress = elapsed / duration;
        if (progress >= 1) {
          setIsAnimating(false);
          setActiveMacro('');
          setYaw(45);
          setPitch1(-20);
          setPitch2(30);
          setGripper(12);
          return;
        }

        // Timeline phases
        if (progress < 0.25) { // 1. Descend and open claw
          const p = progress / 0.25;
          setPitch1(-20 + p * 35);
          setPitch2(30 - p * 20);
          setGripper(12 + p * 8);
        } else if (progress < 0.35) { // 2. Pinch object
          const p = (progress - 0.25) / 0.1;
          setGripper(20 - p * 14);
        } else if (progress < 0.6) { // 3. Lift and turn
          const p = (progress - 0.35) / 0.25;
          setPitch1(15 - p * 45);
          setPitch2(10 + p * 30);
          setYaw(45 + p * 120);
        } else if (progress < 0.85) { // 4. Lower claw
          const p = (progress - 0.6) / 0.25;
          setPitch1(-30 + p * 40);
          setPitch2(40 - p * 20);
        } else { // 5. Release claw
          const p = (progress - 0.85) / 0.15;
          setGripper(6 + p * 8);
        }
      }
      
      animFrameRef.current = requestAnimationFrame(tick);
    };

    animFrameRef.current = requestAnimationFrame(tick);
  };

  useEffect(() => {
    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, []);

  // Reset back to home pose
  const resetPose = () => {
    if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    setIsAnimating(false);
    setActiveMacro('');
    setYaw(45);
    setPitch1(-20);
    setPitch2(30);
    setGripper(12);
  };

  // Matrix and Vector Math for 3D Projection
  const render3DScene = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear Canvas with light background gradient
    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);
    
    const grad = ctx.createRadialGradient(width / 2, height / 2, 50, width / 2, height / 2, width);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(1, '#f1ede3');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // Draw grid paper lines in the viewport
    ctx.strokeStyle = 'rgba(77, 161, 43, 0.05)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 0; y < height; y += 20) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }

    const radCamYaw = (camYaw * Math.PI) / 180;
    const radCamPitch = (camPitch * Math.PI) / 180;
    const cx = width / 2;
    const cy = height / 2 + 50; // offset origin down

    // Directional light source vector
    const lightDir = { x: 0.6, y: 1.0, z: 0.3 };
    const len = Math.sqrt(lightDir.x ** 2 + lightDir.y ** 2 + lightDir.z ** 2);
    lightDir.x /= len; lightDir.y /= len; lightDir.z /= len;

    // We will build shapes by compiling vertices list and face list
    let vertices: Point3D[] = [];
    let faces: Face[] = [];

    // Helper: Add a 3D box (cube) to the vertex and face list
    // x, y, z are local coordinates, sx, sy, sz are size, color is face color, matrix is local transform matrix
    const addBox = (
      sx: number, sy: number, sz: number, 
      color: string, 
      transformFn: (p: Point3D) => Point3D
    ) => {
      const startIdx = vertices.length;
      const hx = sx / 2, hz = sz / 2;

      // 8 local corners of the box
      const localCorners: Point3D[] = [
        { x: -hx, y: 0, z: -hz }, // 0
        { x: hx, y: 0, z: -hz },  // 1
        { x: hx, y: sy, z: -hz },  // 2
        { x: -hx, y: sy, z: -hz }, // 3
        { x: -hx, y: 0, z: hz },  // 4
        { x: hx, y: 0, z: hz },   // 5
        { x: hx, y: sy, z: hz },   // 6
        { x: -hx, y: sy, z: hz }   // 7
      ];

      // Apply transform and push to vertices
      localCorners.forEach(pt => {
        vertices.push(transformFn(pt));
      });

      // Define 6 faces (Indices of corners)
      const boxFaces: Face[] = [
        { indices: [0, 1, 2, 3], color }, // Front
        { indices: [1, 5, 6, 2], color }, // Right
        { indices: [5, 4, 7, 6], color }, // Back
        { indices: [4, 0, 3, 7], color }, // Left
        { indices: [3, 2, 6, 7], color }, // Top
        { indices: [4, 5, 1, 0], color }  // Bottom
      ];

      boxFaces.forEach(f => {
        faces.push({
          indices: f.indices.map(idx => idx + startIdx),
          color: f.color
        });
      });
    };

    // Kinematics Transformations chain
    const radYaw = (yaw * Math.PI) / 180;
    const radPitch1 = (pitch1 * Math.PI) / 180;
    const radPitch2 = (pitch2 * Math.PI) / 180;

    // Base joint hub local matrix
    const transformBase = (p: Point3D): Point3D => {
      // Rotation around Y
      const xRot = p.x * Math.cos(radYaw) - p.z * Math.sin(radYaw);
      const zRot = p.x * Math.sin(radYaw) + p.z * Math.cos(radYaw);
      return { x: xRot, y: p.y - 120, z: zRot };
    };

    // Shoulder link local matrix (starts at top of base, y = -120)
    const transformLink1 = (p: Point3D): Point3D => {
      // Rotate around Z axis (pitch1) at local bottom (0,0,0)
      const xRot = p.x * Math.cos(radPitch1) - p.y * Math.sin(radPitch1);
      const yRot = p.x * Math.sin(radPitch1) + p.y * Math.cos(radPitch1);
      
      // Rotate around Y axis (base yaw)
      const xYaw = xRot * Math.cos(radYaw) - p.z * Math.sin(radYaw);
      const zYaw = xRot * Math.sin(radYaw) + p.z * Math.cos(radYaw);

      return { x: xYaw, y: yRot - 120, z: zYaw };
    };

    // Elbow link local matrix (attaches at end of Link 1: y = 90)
    const transformLink2 = (p: Point3D): Point3D => {
      // Point relative to Link 1 end joint (y = 90)
      // Rotate around Z axis (pitch2)
      const xRot2 = p.x * Math.cos(radPitch2) - p.y * Math.sin(radPitch2);
      const yRot2 = p.x * Math.sin(radPitch2) + p.y * Math.cos(radPitch2);

      // Now position at end of Link 1 (offset y by 90)
      const localX = xRot2;
      const localY = yRot2 + 90;

      // Apply Link 1 rotation (pitch1)
      const xRot1 = localX * Math.cos(radPitch1) - localY * Math.sin(radPitch1);
      const yRot1 = localX * Math.sin(radPitch1) + localY * Math.cos(radPitch1);

      // Apply Base rotation (yaw)
      const xYaw = xRot1 * Math.cos(radYaw) - p.z * Math.sin(radYaw);
      const zYaw = xRot1 * Math.sin(radYaw) + p.z * Math.cos(radYaw);

      return { x: xYaw, y: yRot1 - 120, z: zYaw };
    };

    // Claw jaws transformation (attaches at end of Link 2: y = 70)
    const transformClaw = (p: Point3D, sideOffset: number): Point3D => {
      // Apply claw offset + gripper width displacement
      const localX = p.x + sideOffset;
      const localY = p.y + 70; // offset at top of link 2

      // Apply Link 2 rotation (pitch2)
      const xRot2 = localX * Math.cos(radPitch2) - localY * Math.sin(radPitch2);
      const yRot2 = localX * Math.sin(radPitch2) + localY * Math.cos(radPitch2);

      // Position at end of Link 1 (offset y by 90)
      const localX1 = xRot2;
      const localY1 = yRot2 + 90;

      // Apply Link 1 rotation
      const xRot1 = localX1 * Math.cos(radPitch1) - localY1 * Math.sin(radPitch1);
      const yRot1 = localX1 * Math.sin(radPitch1) + localY1 * Math.cos(radPitch1);

      // Apply Base rotation
      const xYaw = xRot1 * Math.cos(radYaw) - p.z * Math.sin(radYaw);
      const zYaw = xRot1 * Math.sin(radYaw) + p.z * Math.cos(radYaw);

      return { x: xYaw, y: yRot1 - 120, z: zYaw };
    };

    // 1. Build Base: A wide green cylinder pedestal (represented as box)
    addBox(70, 30, 70, '#4da12b', (p) => ({ x: p.x, y: p.y - 30, z: p.z }));
    addBox(40, 20, 40, '#ff781e', (p) => ({ x: p.x, y: p.y - 50, z: p.z }));

    // 2. Build Base joint rotating block
    addBox(30, 40, 30, '#1e88e5', transformBase);

    // 3. Build Link 1 (Shoulder)
    addBox(20, 90, 16, '#7a32d6', transformLink1);

    // 4. Build Link 2 (Elbow)
    addBox(14, 70, 12, '#ffbe0b', transformLink2);

    // 5. Gripper wrists
    addBox(24, 10, 10, '#3c4852', (p) => transformLink2({ x: p.x, y: p.y + 70, z: p.z }));

    // 6. Left Claw Jaw
    addBox(6, 20, 8, '#7a32d6', (p) => transformClaw(p, -gripper / 2));

    // 7. Right Claw Jaw
    addBox(6, 20, 8, '#7a32d6', (p) => transformClaw(p, gripper / 2));

    // CAMERA TRANSFORMATION AND PERSPECTIVE PROJECTION
    // Camera is rotated around the origin (0, 0, 0)
    const projectedPoints = vertices.map(v => {
      // Orbit Yaw rotation (around Y axis)
      let x = v.x * Math.cos(radCamYaw) - v.z * Math.sin(radCamYaw);
      let z = v.x * Math.sin(radCamYaw) + v.z * Math.cos(radCamYaw);
      let y = v.y;

      // Orbit Pitch rotation (around X axis)
      const yTemp = y * Math.cos(radCamPitch) - z * Math.sin(radCamPitch);
      z = y * Math.sin(radCamPitch) + z * Math.cos(radCamPitch);
      y = yTemp;

      // Perspective scale factor
      const d = 360; // Camera distance
      const factor = d / (z + d);
      const px = cx + x * factor * 1.5;
      const py = cy + y * factor * 1.5;

      return { x: px, y: py, z }; // z stored for depth sorting
    });

    // depth sort faces (Painter's Algorithm) from back to front
    const faceDepths = faces.map((face, index) => {
      const zSum = face.indices.reduce((sum, idx) => sum + projectedPoints[idx].z, 0);
      return { index, depth: zSum / face.indices.length };
    });

    faceDepths.sort((a, b) => b.depth - a.depth); // back faces rendered first

    // Render faces
    faceDepths.forEach(({ index }) => {
      const face = faces[index];
      const points = face.indices.map(idx => projectedPoints[idx]);

      // Simple 3D Backface Culling (check polygon clockwise winding order)
      const v1 = { x: points[1].x - points[0].x, y: points[1].y - points[0].y };
      const v2 = { x: points[2].x - points[0].x, y: points[2].y - points[0].y };
      const crossProduct = v1.x * v2.y - v1.y * v2.x;
      if (crossProduct <= 0) return; // Cull back faces

      // Calculate lighting normal vector in 3D
      const origV0 = vertices[face.indices[0]];
      const origV1 = vertices[face.indices[1]];
      const origV2 = vertices[face.indices[2]];
      
      const edge1 = { x: origV1.x - origV0.x, y: origV1.y - origV0.y, z: origV1.z - origV0.z };
      const edge2 = { x: origV2.x - origV0.x, y: origV2.y - origV0.y, z: origV2.z - origV0.z };

      // Cross product to get Normal vector
      const norm = {
        x: edge1.y * edge2.z - edge1.z * edge2.y,
        y: edge1.z * edge2.x - edge1.x * edge2.z,
        z: edge1.x * edge2.y - edge1.y * edge2.x
      };
      const normLen = Math.sqrt(norm.x ** 2 + norm.y ** 2 + norm.z ** 2);
      if (normLen > 0) {
        norm.x /= normLen; norm.y /= normLen; norm.z /= normLen;
      }

      // Lambertian diffuse light reflection model
      const dot = norm.x * lightDir.x + norm.y * lightDir.y + norm.z * lightDir.z;
      const intensity = 0.55 + 0.45 * Math.max(0, dot); // ambient + diffuse

      // Calculate shaded color
      ctx.fillStyle = shadeColor(face.color, intensity);
      ctx.strokeStyle = shadeColor(face.color, intensity - 0.2);
      ctx.lineWidth = 1.2;

      // Draw Polygon
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    });

    // Draw holographic scanning laser cone if auto-scan is active
    if (isScanning) {
      const tip = transformClaw({ x: 0, y: 20, z: 0 }, 0);
      
      let tx = tip.x * Math.cos(radCamYaw) - tip.z * Math.sin(radCamYaw);
      let tz = tip.x * Math.sin(radCamYaw) + tip.z * Math.cos(radCamYaw);
      let ty = tip.y;
      
      const tyTemp = ty * Math.cos(radCamPitch) - tz * Math.sin(radCamPitch);
      tz = ty * Math.sin(radCamPitch) + tz * Math.cos(radCamPitch);
      ty = tyTemp;
      
      const factor = 360 / (tz + 360);
      const ptx = cx + tx * factor * 1.5;
      const pty = cy + ty * factor * 1.5;

      ctx.save();
      
      const coneHeight = 180;
      const coneWidth = 80;
      
      const beamGrad = ctx.createLinearGradient(ptx, pty, ptx, pty + coneHeight * factor);
      beamGrad.addColorStop(0, 'rgba(0, 240, 255, 0.45)');
      beamGrad.addColorStop(0.5, 'rgba(0, 240, 255, 0.15)');
      beamGrad.addColorStop(1, 'rgba(0, 240, 255, 0.0)');
      
      ctx.fillStyle = beamGrad;
      ctx.beginPath();
      ctx.moveTo(ptx, pty);
      ctx.lineTo(ptx - coneWidth * factor, pty + coneHeight * factor);
      ctx.lineTo(ptx + coneWidth * factor, pty + coneHeight * factor);
      ctx.closePath();
      ctx.fill();
      
      // Sweep horizontal radar line
      const sweepY = pty + (coneHeight * factor) * (0.3 + Math.sin(Date.now() * 0.005) * 0.45);
      const sweepWidth = coneWidth * factor * ((sweepY - pty) / (coneHeight * factor));
      
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.7)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(ptx - sweepWidth, sweepY);
      ctx.lineTo(ptx + sweepWidth, sweepY);
      ctx.stroke();
      
      // Target floor ring
      ctx.strokeStyle = 'rgba(77, 161, 43, 0.25)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(ptx, pty + coneHeight * factor, 32 * factor, 8 * factor, 0, 0, 2 * Math.PI);
      ctx.stroke();
      
      ctx.restore();
    }

    // Helper: shade hex/rgb color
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
  };

  // Redraw when states change
  useEffect(() => {
    render3DScene();
  }, [yaw, pitch1, pitch2, gripper, camYaw, camPitch, isScanning]);

  // Handle Drag Orbit rotation controls
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    touchInteraction();
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    camStartRef.current = { yaw: camYaw, pitch: camPitch };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    touchInteraction();
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    
    // Rotate 0.5 degrees per pixel dragged
    setCamYaw(camStartRef.current.yaw - dx * 0.6);
    setCamPitch(Math.min(85, Math.max(5, camStartRef.current.pitch + dy * 0.6))); // restrict pitch angles to avoid flipping camera
  };

  const handleMouseUpOrLeave = () => {
    touchInteraction();
    setIsDragging(false);
  };

  return (
    <div className="robotic-arm-workspace glass-panel" style={{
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
        .viewport-3d-wrapper {
          position: relative;
          width: 100%;
          border-radius: 20px;
          overflow: hidden;
          border: 2.5px solid var(--border-glass);
          box-shadow: inset 0 2px 8px rgba(0,0,0,0.05);
        }
        .canvas-3d-render {
          display: block;
          width: 100%;
          height: 480px;
          cursor: grab;
        }
        .canvas-3d-render:active {
          cursor: grabbing;
        }
        .camera-badge {
          position: absolute;
          top: 16px;
          right: 16px;
          background: rgba(255, 255, 255, 0.9);
          border: 2px solid var(--border-glass);
          color: var(--text-primary);
          padding: 6px 12px;
          border-radius: 50px;
          font-family: var(--font-heading);
          font-size: 11px;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 6px;
          box-shadow: var(--shadow-box);
          pointer-events: none;
        }
        .kinematics-dashboard {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          height: 100%;
        }
        .telemetry-screen {
          background: var(--bg-input);
          border: 2px solid var(--border-glass);
          border-radius: 12px;
          padding: 14px;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-bright);
          margin-bottom: 20px;
        }
      `}</style>

      {/* 3D Interactive Canvas Viewport */}
      <div className="viewport-3d-wrapper">
        <div className="camera-badge">
          <Move size={12} style={{ color: 'var(--accent-blue)' }} />
          DRAG TO ORBIT 3D VIEWPORT
        </div>
        <canvas
          ref={canvasRef}
          width={650}
          height={480}
          className="canvas-3d-render"
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUpOrLeave}
          onMouseLeave={handleMouseUpOrLeave}
        />
      </div>

      {/* Kinematics Sliders Control Dashboard */}
      <div className="kinematics-dashboard">
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '20px' }}>
            <Settings size={20} style={{ color: 'var(--accent-cyan)' }} />
            <h3 style={{ fontSize: '18px', color: 'var(--text-bright)' }}>Kinematics Sliders</h3>
          </div>

          {/* Slider 1: Base Rotation */}
          <div className="control-group">
            <div className="control-label">
              <span>Base Yaw</span>
              <span style={{ color: 'var(--accent-cyan)' }}>{Math.round(yaw)}°</span>
            </div>
            <input
              type="range" min="0" max="360" value={yaw}
              onChange={(e) => { setYaw(Number(e.target.value)); touchInteraction(); }}
              disabled={isAnimating} className="slider-custom"
            />
          </div>

          {/* Slider 2: Shoulder Pitch */}
          <div className="control-group">
            <div className="control-label">
              <span>Shoulder Pitch</span>
              <span style={{ color: 'var(--accent-purple)' }}>{Math.round(pitch1)}°</span>
            </div>
            <input
              type="range" min="-60" max="40" value={pitch1}
              onChange={(e) => { setPitch1(Number(e.target.value)); touchInteraction(); }}
              disabled={isAnimating} className="slider-custom"
            />
          </div>

          {/* Slider 3: Elbow Pitch */}
          <div className="control-group">
            <div className="control-label">
              <span>Elbow Pitch</span>
              <span style={{ color: 'var(--accent-orange)' }}>{Math.round(pitch2)}°</span>
            </div>
            <input
              type="range" min="-40" max="90" value={pitch2}
              onChange={(e) => { setPitch2(Number(e.target.value)); touchInteraction(); }}
              disabled={isAnimating} className="slider-custom"
            />
          </div>

          {/* Slider 4: Gripper width */}
          <div className="control-group">
            <div className="control-label">
              <span>Gripper Jaw</span>
              <span style={{ color: 'var(--accent-blue)' }}>{Math.round(gripper)}mm</span>
            </div>
            <input
              type="range" min="4" max="20" value={gripper}
              onChange={(e) => { setGripper(Number(e.target.value)); touchInteraction(); }}
              disabled={isAnimating} className="slider-custom"
            />
          </div>
        </div>

        {/* Telemetry and presets */}
        <div>
          <div className="telemetry-screen">
            <div style={{ color: 'var(--accent-cyan)', fontWeight: 'bold', fontSize: '11px', marginBottom: '4px' }}>ROBOT_TELEM_LOG</div>
            <div>BASE_YAW: {Math.round(yaw).toString().padStart(3, ' ')} deg</div>
            <div>SHOULDER: {Math.round(pitch1).toString().padStart(3, ' ')} deg</div>
            <div>ELBOW_P: {Math.round(pitch2).toString().padStart(3, ' ')} deg</div>
            <div>CLAW_GAP: {Math.round(gripper).toString().padStart(2, ' ')} mm</div>
            <div style={{ color: isAnimating ? 'var(--accent-orange)' : 'var(--accent-cyan)', marginTop: '4px' }}>
              STATUS: {isAnimating ? `MACRO_${activeMacro.toUpperCase()}_ACTIVE` : 'IDLE_OK'}
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px' }}>
            <button
              onClick={() => runMacro('wave')}
              disabled={isAnimating}
              className="btn btn-outline"
              style={{ padding: '8px 12px', fontSize: '13px' }}
            >
              <Hand size={14} /> Wave Hello
            </button>
            <button
              onClick={() => runMacro('pick')}
              disabled={isAnimating}
              className="btn btn-cyan"
              style={{ padding: '8px 12px', fontSize: '13px' }}
            >
              <Play size={14} /> Pick Macro
            </button>
          </div>
          <button
            onClick={resetPose}
            className="btn btn-outline"
            style={{ width: '100%', marginTop: '8px', padding: '8px', fontSize: '13px', borderColor: 'var(--accent-orange)', color: 'var(--accent-orange)' }}
          >
            <RefreshCw size={14} /> Reset Pose
          </button>
        </div>
      </div>
    </div>
  );
};
