import React, { useRef, useState, useEffect } from 'react';
import { Hand, Rocket, Radar, Zap, RefreshCw, HelpCircle, Activity } from 'lucide-react';

interface Point3D {
  x: number;
  y: number;
  z: number;
}

interface Face {
  indices: number[];
  color: string;
  isVisor?: boolean;
}

interface Particle {
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  color: string;
  size: number;
  alpha: number;
  life: number;
  maxLife: number;
}

export const HeroRoboticMascot3D: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  // Robot Pose & Animation states
  const [activeMode, setActiveMode] = useState<string>('idle'); // 'idle', 'wave', 'fly', 'scan', 'spin', 'jump'
  const [jumpTime, setJumpTime] = useState<number>(0);
  const [spinAngle, setSpinAngle] = useState<number>(0);
  const [waveAngle, setWaveAngle] = useState<number>(0);
  const [hoverOffset, setHoverOffset] = useState<number>(0);

  // Camera Orbit Control States (User can drag on canvas to orbit!)
  const [camYaw, setCamYaw] = useState<number>(-22);
  const [camPitch, setCamPitch] = useState<number>(15);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const dragStartRef = useRef({ x: 0, y: 0 });
  const camStartRef = useRef({ yaw: 0, pitch: 0 });

  // Mouse Cursor Tracking for mascot head look-at
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [canvasPos, setCanvasPos] = useState({ x: 0, y: 0, width: 1, height: 1 });

  // Particles list
  const particlesRef = useRef<Particle[]>([]);

  // Eye blinking state
  const [isBlinking, setIsBlinking] = useState<boolean>(false);

  // Telemetry updates
  const [telemetry, setTelemetry] = useState({
    cpu: 18,
    temp: 34.2,
    battery: 100,
    altitude: 0.0
  });

  // Periodically update telemetry values for visual flavor
  useEffect(() => {
    const interval = setInterval(() => {
      setTelemetry(prev => {
        const dCpu = Math.floor((Math.random() - 0.5) * 6);
        const dTemp = (Math.random() - 0.5) * 0.4;
        
        let targetAlt = 0;
        if (activeMode === 'fly') targetAlt = 12.5 + Math.sin(Date.now() * 0.003) * 2;
        else if (activeMode === 'jump') targetAlt = Math.max(0, Math.sin(jumpTime * Math.PI) * 4);

        const nextAlt = prev.altitude + (targetAlt - prev.altitude) * 0.15;

        let batteryDrain = 0;
        if (activeMode === 'fly' || activeMode === 'spin') batteryDrain = 0.08;
        else if (activeMode === 'scan') batteryDrain = 0.05;
        else batteryDrain = 0.01;

        return {
          cpu: Math.min(95, Math.max(12, prev.cpu + dCpu)),
          temp: Math.min(48, Math.max(30, prev.temp + dTemp)),
          battery: Math.max(8, Number((prev.battery - batteryDrain).toFixed(2))),
          altitude: nextAlt
        };
      });
    }, 100);

    return () => clearInterval(interval);
  }, [activeMode, jumpTime]);

  // Eye blink cycles
  useEffect(() => {
    const triggerBlink = () => {
      setIsBlinking(true);
      setTimeout(() => {
        setIsBlinking(false);
        // Schedule next blink in 3-6 seconds
        blinkTimer = setTimeout(triggerBlink, 3000 + Math.random() * 3000);
      }, 150);
    };

    let blinkTimer = setTimeout(triggerBlink, 4000);
    return () => clearTimeout(blinkTimer);
  }, []);

  // Update hoverOffset and other animation values on frame updates
  useEffect(() => {
    let animFrame: number;
    let lastTime = Date.now();

    const tickAnimations = () => {
      const now = Date.now();
      const elapsed = (now - lastTime) / 1000;
      lastTime = now;

      // 1. Idle Floating
      const timeFactor = now * 0.0035;
      const hoverAmp = activeMode === 'fly' ? 15 : 6;
      setHoverOffset(Math.sin(timeFactor) * hoverAmp);

      // 2. Wave action
      if (activeMode === 'wave') {
        setWaveAngle(Math.sin(now * 0.012) * 45);
      } else {
        setWaveAngle(0);
      }

      // 3. Jump physics simulation
      if (activeMode === 'jump') {
        setJumpTime(prev => {
          const next = prev + elapsed * 1.8;
          if (next >= 1) {
            setActiveMode('idle');
            return 0;
          }
          return next;
        });
      }

      // 4. Spin action
      if (activeMode === 'spin') {
        setSpinAngle(prev => {
          const next = prev + elapsed * 360 * 2.0; // 720 degrees/sec
          if (next >= 360) {
            return next - 360;
          }
          return next;
        });
      } else {
        setSpinAngle(0);
      }

      // 5. Emit particles
      if (activeMode === 'fly') {
        // Emit flame particles from thruster nozzle base (y is negative, below torso)
        for (let i = 0; i < 3; i++) {
          particlesRef.current.push({
            x: (Math.random() - 0.5) * 8,
            y: -22 + hoverOffset,
            z: (Math.random() - 0.5) * 8,
            vx: (Math.random() - 0.5) * 15,
            vy: -80 - Math.random() * 60, // shoot down
            vz: (Math.random() - 0.5) * 15,
            color: Math.random() > 0.45 ? '#ff781e' : (Math.random() > 0.4 ? '#ffbe0b' : '#1e88e5'), // orange, yellow, or scientific blue flames
            size: 4 + Math.random() * 5,
            alpha: 1.0,
            life: 0,
            maxLife: 0.4 + Math.random() * 0.4
          });
        }
      }

      if (activeMode === 'scan') {
        // Emit scanning electronic dots
        if (Math.random() > 0.7) {
          particlesRef.current.push({
            x: (Math.random() - 0.5) * 40,
            y: 35 + hoverOffset,
            z: (Math.random() - 0.5) * 40,
            vx: (Math.random() - 0.5) * 10,
            vy: -100 - Math.random() * 40,
            vz: (Math.random() - 0.5) * 10,
            color: '#4da12b', // scan green
            size: 2 + Math.random() * 3,
            alpha: 0.9,
            life: 0,
            maxLife: 0.6 + Math.random() * 0.3
          });
        }
      }

      // 6. Update existing particles
      particlesRef.current = particlesRef.current
        .map(p => {
          return {
            ...p,
            x: p.x + p.vx * elapsed,
            y: p.y + p.vy * elapsed,
            z: p.z + p.vz * elapsed,
            alpha: Math.max(0, 1 - p.life / p.maxLife),
            life: p.life + elapsed
          };
        })
        .filter(p => p.life < p.maxLife);

      animFrame = requestAnimationFrame(tickAnimations);
    };

    animFrame = requestAnimationFrame(tickAnimations);
    return () => cancelAnimationFrame(animFrame);
  }, [activeMode, hoverOffset, jumpTime]);

  // Track global mouse position for target calculations
  useEffect(() => {
    const handleMouseMoveGlobal = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    const updateCanvasBounds = () => {
      if (canvasRef.current) {
        const rect = canvasRef.current.getBoundingClientRect();
        setCanvasPos({
          x: rect.left + window.scrollX,
          y: rect.top + window.scrollY,
          width: rect.width || 1,
          height: rect.height || 1
        });
      }
    };

    window.addEventListener('mousemove', handleMouseMoveGlobal);
    window.addEventListener('resize', updateCanvasBounds);
    window.addEventListener('scroll', updateCanvasBounds);
    
    // Initial bounds capture after DOM completes loading
    setTimeout(updateCanvasBounds, 500);

    return () => {
      window.removeEventListener('mousemove', handleMouseMoveGlobal);
      window.removeEventListener('resize', updateCanvasBounds);
      window.removeEventListener('scroll', updateCanvasBounds);
    };
  }, []);

  // Launch sparks on click
  const triggerClickSparks = (targetY: number) => {
    // Generate a ring of spark particles outwards
    const count = 15;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2;
      const speed = 60 + Math.random() * 100;
      particlesRef.current.push({
        x: 0,
        y: targetY,
        z: 0,
        vx: Math.cos(angle) * speed,
        vy: (Math.random() - 0.2) * speed * 0.8,
        vz: Math.sin(angle) * speed,
        color: Math.random() > 0.5 ? '#7a32d6' : '#4da12b', // Purple or kiwi green sparks
        size: 3 + Math.random() * 4,
        alpha: 1.0,
        life: 0,
        maxLife: 0.5 + Math.random() * 0.5
      });
    }
  };

  const handleMascotTrigger = (mode: string) => {
    if (activeMode !== 'idle') return;
    setActiveMode(mode);
    
    if (mode === 'jump') {
      triggerClickSparks(40);
    } else if (mode === 'spin') {
      triggerClickSparks(15);
      // Automatically end spin after 1.8 seconds
      setTimeout(() => {
        setActiveMode('idle');
      }, 1800);
    } else if (mode === 'wave') {
      // Automatically end wave after 2.5 seconds
      setTimeout(() => {
        setActiveMode('idle');
      }, 2500);
    }
  };

  // Math projection & painting core logic
  const renderCanvas3D = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.width;
    const height = canvas.height;
    ctx.clearRect(0, 0, width, height);

    // Subtle space grid coordinates background
    ctx.strokeStyle = 'rgba(77, 161, 43, 0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x < width; x += 24) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, height); ctx.stroke();
    }
    for (let y = 0; y < height; y += 24) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y); ctx.stroke();
    }

    // Origin center positioning
    const cx = width / 2;
    const cy = height / 2 + 35; // centered, pushed down slightly

    // Camera values
    const radCamYaw = (camYaw * Math.PI) / 180;
    const radCamPitch = (camPitch * Math.PI) / 180;

    // Direct lighting source (diffuse shading)
    const lightDir = { x: 0.5, y: 1.0, z: 0.4 };
    const lightLen = Math.sqrt(lightDir.x**2 + lightDir.y**2 + lightDir.z**2);
    lightDir.x /= lightLen; lightDir.y /= lightLen; lightDir.z /= lightLen;

    // Geometry buffers
    let vertices: Point3D[] = [];
    let faces: Face[] = [];

    // Helper: add box faces
    const addBox = (
      sx: number, sy: number, sz: number,
      color: string,
      transformFn: (p: Point3D) => Point3D,
      isVisor = false
    ) => {
      const startIdx = vertices.length;
      const hx = sx / 2, hy = sy / 2, hz = sz / 2;

      // Corners
      const corners: Point3D[] = [
        { x: -hx, y: -hy, z: -hz }, // 0
        { x: hx, y: -hy, z: -hz },  // 1
        { x: hx, y: hy, z: -hz },   // 2
        { x: -hx, y: hy, z: -hz },  // 3
        { x: -hx, y: -hy, z: hz },  // 4
        { x: hx, y: -hy, z: hz },   // 5
        { x: hx, y: hy, z: hz },    // 6
        { x: -hx, y: hy, z: hz }    // 7
      ];

      corners.forEach(pt => vertices.push(transformFn(pt)));

      const boxFaces: Face[] = [
        { indices: [0, 1, 2, 3], color, isVisor }, // Front
        { indices: [1, 5, 6, 2], color },          // Right
        { indices: [5, 4, 7, 6], color },          // Back
        { indices: [4, 0, 3, 7], color },          // Left
        { indices: [3, 2, 6, 7], color },          // Top
        { indices: [4, 5, 1, 0], color }           // Bottom
      ];

      boxFaces.forEach(f => {
        faces.push({
          indices: f.indices.map(idx => idx + startIdx),
          color: f.color,
          isVisor: f.isVisor
        });
      });
    };

    // Calculate cursor angle targets relative to the robot head
    // Mascot head sits around (cx, cy - 50) on screen.
    const canvasScreenX = canvasPos.x + width / 2;
    const canvasScreenY = canvasPos.y + height / 2 - 50;

    const dx = mousePos.x - canvasScreenX;
    const dy = mousePos.y - canvasScreenY;
    const distance = Math.sqrt(dx * dx + dy * dy) || 1;

    // Limit rotations to realistic neck bounds (-35 to +35 deg yaw, -20 to +15 deg pitch)
    const targetHeadYaw = activeMode === 'spin' ? 0 : Math.min(35, Math.max(-35, (dx / distance) * 35));
    const targetHeadPitch = activeMode === 'spin' ? 0 : Math.min(15, Math.max(-20, (-dy / distance) * 20));

    const radHeadYaw = (targetHeadYaw * Math.PI) / 180;
    const radHeadPitch = (targetHeadPitch * Math.PI) / 180;

    // Apply movement offset matrices based on dynamic modes
    let baseTranslateY = hoverOffset;
    if (activeMode === 'jump') {
      // parabolic jump arc
      baseTranslateY += Math.sin(jumpTime * Math.PI) * -50;
    }

    const radSpin = (spinAngle * Math.PI) / 180;

    // Robot local transform chain
    const transformRobotBase = (p: Point3D): Point3D => {
      // Rotation around Y (spin)
      let x = p.x * Math.cos(radSpin) - p.z * Math.sin(radSpin);
      let z = p.x * Math.sin(radSpin) + p.z * Math.cos(radSpin);
      let y = p.y + baseTranslateY;
      return { x, y, z };
    };

    const transformRobotHead = (p: Point3D): Point3D => {
      // Head neck pivot point is local y = 30 relative to base center
      // Rotate head around Y & X (look-at cursor)
      // 1. Local head rotation
      let lx = p.x * Math.cos(radHeadYaw) - p.z * Math.sin(radHeadYaw);
      let lz = p.x * Math.sin(radHeadYaw) + p.z * Math.cos(radHeadYaw);
      let ly = p.y;

      const lyTemp = ly * Math.cos(radHeadPitch) - lz * Math.sin(radHeadPitch);
      lz = ly * Math.sin(radHeadPitch) + lz * Math.cos(radHeadPitch);
      ly = lyTemp;

      // Offset head upward relative to torso neck joints (+32 height)
      const offsetHead = { x: lx, y: ly + 32, z: lz };

      // Apply base spins & animations
      return transformRobotBase(offsetHead);
    };

    // Arm transformations
    const radLeftWave = (waveAngle * Math.PI) / 180;
    const transformLeftArm = (p: Point3D): Point3D => {
      // Shoulder pivot is at x = -28, y = 10 relative to torso
      // Rotate arm outwards/upwards
      const angle = activeMode === 'wave' ? radLeftWave : (Math.PI / 10);
      
      let ly = p.y;
      let lx = p.x;
      
      // Rotate arm around Z-axis at shoulder pivot
      const rx = lx * Math.cos(angle) - ly * Math.sin(angle);
      const ry = lx * Math.sin(angle) + ly * Math.cos(angle);

      const offsetArm = { x: rx - 26, y: ry + 12, z: p.z };
      return transformRobotBase(offsetArm);
    };

    const transformRightArm = (p: Point3D): Point3D => {
      // Right arm rests or floats
      const angle = -Math.PI / 10 + Math.sin(Date.now() * 0.003) * 0.08;
      
      let ly = p.y;
      let lx = p.x;

      const rx = lx * Math.cos(angle) - ly * Math.sin(angle);
      const ry = lx * Math.sin(angle) + ly * Math.cos(angle);

      const offsetArm = { x: rx + 26, y: ry + 12, z: p.z };
      return transformRobotBase(offsetArm);
    };

    // 1. ADD ROBOT GEOMETRY
    // Base rocket nozzle (thruster)
    addBox(16, 12, 16, '#3c4852', (p) => transformRobotBase({ x: p.x, y: p.y - 20, z: p.z }));
    // Torso (Main chest body capsule)
    addBox(42, 34, 30, '#ffffff', transformRobotBase);
    // Neck pin
    addBox(10, 8, 10, '#3c4852', (p) => transformRobotBase({ x: p.x, y: p.y + 20, z: p.z }));
    // Robot Head
    addBox(52, 30, 38, '#ffffff', transformRobotHead);
    // Visor panel (front side index 0 gets highlighted)
    addBox(44, 20, 36, '#1a232e', (p) => transformRobotHead({ x: p.x, y: p.y, z: p.z - 2.0 }), true);
    // Antenna stem
    addBox(3, 14, 3, '#707b85', (p) => transformRobotHead({ x: p.x, y: p.y + 20, z: p.z }));
    // Antenna glowing orb
    addBox(8, 8, 8, '#ff781e', (p) => transformRobotHead({ x: p.x, y: p.y + 28, z: p.z }));

    // Left Arm segments
    addBox(8, 24, 8, '#ffffff', transformLeftArm);
    // Right Arm segments
    addBox(8, 24, 8, '#ffffff', transformRightArm);


    // 2. ADD FLOATING 3D STEM SYMBOLS IN THE ORBIT ENVIRONMENT
    // We render 4 floating objects around the robot:
    // A: 3D Gear (Left side), B: 3D Molecular Atom (Right side), C: 3D microchip (Top Right), D: 3D Cube (Top Left)
    const time = Date.now() * 0.0015;

    // A: Spinning 3D Gear (at x = -95, y = 10, z = -30)
    const transformGear = (p: Point3D): Point3D => {
      // Rotation on its own Y axis
      const gearRot = time * 0.8;
      let x = p.x * Math.cos(gearRot) - p.z * Math.sin(gearRot);
      let z = p.x * Math.sin(gearRot) + p.z * Math.cos(gearRot);
      return { x: x - 95, y: p.y + 10 + Math.sin(time) * 4, z: z - 30 };
    };
    // Gear central plates (layered cogs)
    addBox(24, 6, 24, 'var(--accent-orange)', transformGear);
    addBox(12, 10, 12, '#ffffff', transformGear);
    // Gear teeth crossing
    addBox(30, 4, 8, 'var(--accent-orange)', transformGear);
    addBox(8, 4, 30, 'var(--accent-orange)', transformGear);

    // B: 3D Cube (at x = -90, y = 75, z = 40)
    const transformCube = (p: Point3D): Point3D => {
      // Rotate multi-axis
      let x = p.x * Math.cos(time) - p.y * Math.sin(time);
      let y = p.x * Math.sin(time) + p.y * Math.cos(time);
      let z = p.z * Math.cos(time * 0.5) - x * Math.sin(time * 0.5);
      x = z * Math.sin(time * 0.5) + x * Math.cos(time * 0.5);
      return { x: x - 90, y: y + 80 + Math.cos(time) * 4, z: z + 20 };
    };
    addBox(18, 18, 18, 'var(--accent-purple)', transformCube);

    // C: 3D Microprocessor Chip (at x = 90, y = 80, z = -40)
    const transformChip = (p: Point3D): Point3D => {
      const chipRot = time * 0.5;
      let x = p.x * Math.cos(chipRot) - p.z * Math.sin(chipRot);
      let z = p.x * Math.sin(chipRot) + p.z * Math.cos(chipRot);
      let y = p.y * Math.cos(0.4) - z * Math.sin(0.4);
      z = p.y * Math.sin(0.4) + z * Math.cos(0.4);
      return { x: x + 90, y: y + 75 + Math.sin(time * 0.8) * 5, z: z - 30 };
    };
    // Chip board (green)
    addBox(26, 3, 26, 'var(--accent-cyan)', transformChip);
    // Chip silicon center (black)
    addBox(12, 5, 12, '#1a232e', transformChip);

    // D: 3D Atom Core (at x = 95, y = 15, z = 20)
    const transformAtom = (p: Point3D): Point3D => {
      // Float
      return { x: p.x + 95, y: p.y + 15 + Math.cos(time * 1.2) * 4, z: p.z + 10 };
    };
    // Atom nucleus
    addBox(12, 12, 12, 'var(--accent-blue)', transformAtom);


    // 3. CAMERA TRANSFORMS & PERSPECTIVE PROJECTION
    const projectedPoints = vertices.map(v => {
      // Orbit Yaw (around Y axis)
      let x = v.x * Math.cos(radCamYaw) - v.z * Math.sin(radCamYaw);
      let z = v.x * Math.sin(radCamYaw) + v.z * Math.cos(radCamYaw);
      let y = v.y;

      // Orbit Pitch (around X axis)
      const yTemp = y * Math.cos(radCamPitch) - z * Math.sin(radCamPitch);
      z = y * Math.sin(radCamPitch) + z * Math.cos(radCamPitch);
      y = yTemp;

      // Perspective divide
      const d = 340; // distance camera
      const scale = d / (z + d);

      const px = cx + x * scale * 1.6;
      const py = cy + y * scale * 1.6;

      return { x: px, y: py, z };
    });


    // 4. DRAW 3D PROJECTED SHAPES WITH PAINTER'S ALGORITHM
    // Get depth index sorted (deepest faces rendered first)
    const faceDepths = faces.map((face, index) => {
      const zSum = face.indices.reduce((sum, idx) => sum + projectedPoints[idx].z, 0);
      return { index, depth: zSum / face.indices.length };
    });

    faceDepths.sort((a, b) => b.depth - a.depth);

    faceDepths.forEach(({ index }) => {
      const face = faces[index];
      const points = face.indices.map(idx => projectedPoints[idx]);

      // Backface Culling (cull clockwise polygons facing away from camera view)
      const v1 = { x: points[1].x - points[0].x, y: points[1].y - points[0].y };
      const v2 = { x: points[2].x - points[0].x, y: points[2].y - points[0].y };
      const cross = v1.x * v2.y - v1.y * v2.x;
      if (cross <= 0) return; // culled

      // Light shading computations
      const v0o = vertices[face.indices[0]];
      const v1o = vertices[face.indices[1]];
      const v2o = vertices[face.indices[2]];

      const e1 = { x: v1o.x - v0o.x, y: v1o.y - v0o.y, z: v1o.z - v0o.z };
      const e2 = { x: v2o.x - v0o.x, y: v2o.y - v0o.y, z: v2o.z - v0o.z };

      const normal = {
        x: e1.y * e2.z - e1.z * e2.y,
        y: e1.z * e2.x - e1.x * e2.z,
        z: e1.x * e2.y - e1.y * e2.x
      };
      const len = Math.sqrt(normal.x**2 + normal.y**2 + normal.z**2);
      if (len > 0) {
        normal.x /= len; normal.y /= len; normal.z /= len;
      }

      // Lambertian diffuse model
      const dot = normal.x * lightDir.x + normal.y * lightDir.y + normal.z * lightDir.z;
      const intensity = 0.55 + 0.45 * Math.max(0, dot);

      // Shaded hex colors
      ctx.fillStyle = shadeColor(face.color, intensity);
      ctx.strokeStyle = shadeColor(face.color, intensity - 0.22);
      ctx.lineWidth = 1.2;

      // Draw Polygon Path
      ctx.beginPath();
      ctx.moveTo(points[0].x, points[0].y);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i].x, points[i].y);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // IF Visor panel, overlay drawing of custom glowing eyes inside it!
      if (face.isVisor) {
        // Visor screen points: [0, 1, 2, 3] maps to: Top-Left, Top-Right, Bottom-Right, Bottom-Left local coordinates
        // Calculate center and boundaries on visor screen
        const lx = (points[0].x + points[1].x + points[2].x + points[3].x) / 4;
        const ly = (points[0].y + points[1].y + points[2].y + points[3].y) / 4;

        const visorWidth = Math.sqrt((points[1].x - points[0].x)**2 + (points[1].y - points[0].y)**2);
        const eyeSize = visorWidth * 0.14;

        // Calculate pupils offsets looking towards the cursor position
        const targetShiftX = Math.min(eyeSize * 0.35, Math.max(-eyeSize * 0.35, (dx / distance) * eyeSize * 0.35));
        const targetShiftY = Math.min(eyeSize * 0.2, Math.max(-eyeSize * 0.2, (dy / distance) * eyeSize * 0.2));

        // Draw left & right glowing cyan eyes
        ctx.save();
        ctx.fillStyle = '#00f0ff';
        ctx.shadowColor = '#00f0ff';
        ctx.shadowBlur = 8;

        const leftEyeX = lx - visorWidth * 0.22 + targetShiftX;
        const leftEyeY = ly + targetShiftY;
        const rightEyeX = lx + visorWidth * 0.22 + targetShiftX;
        const rightEyeY = ly + targetShiftY;

        if (isBlinking) {
          // Draw horizontal slits
          ctx.fillRect(leftEyeX - eyeSize, leftEyeY - 1, eyeSize * 2, 2);
          ctx.fillRect(rightEyeX - eyeSize, rightEyeY - 1, eyeSize * 2, 2);
        } else {
          // Draw standard circles or rounded rects
          ctx.beginPath();
          ctx.arc(leftEyeX, leftEyeY, eyeSize, 0, 2 * Math.PI);
          ctx.arc(rightEyeX, rightEyeY, eyeSize, 0, 2 * Math.PI);
          ctx.fill();
        }
        ctx.restore();
      }
    });

    // 5. DRAW ELECTRON ORBIT RING ON ATOM
    // Draw 3 orbital ellipse bands in 3D around the atom
    const atomCenter = { x: 95, y: 15 + Math.cos(time * 1.2) * 4, z: 10 };
    ctx.save();
    ctx.lineWidth = 0.8;
    ctx.strokeStyle = 'rgba(30, 136, 229, 0.45)';
    
    // Project orbits
    for (let orbitIdx = 0; orbitIdx < 3; orbitIdx++) {
      const orbitRot = time * 1.5 + (orbitIdx * Math.PI) / 3;
      ctx.beginPath();
      
      const stepCount = 36;
      for (let step = 0; step <= stepCount; step++) {
        const phi = (step / stepCount) * Math.PI * 2;
        // Local ellipse coordinates
        let lx = Math.cos(phi) * 22;
        let lz = Math.sin(phi) * 22;
        let ly = 0;

        // Pitch orbital planes
        const rotPitch = orbitIdx * 0.5;
        const tempY = ly * Math.cos(rotPitch) - lz * Math.sin(rotPitch);
        lz = ly * Math.sin(rotPitch) + lz * Math.cos(rotPitch);
        ly = tempY;

        // Center on Atom position
        let gx = lx + atomCenter.x;
        let gy = ly + atomCenter.y;
        let gz = lz + atomCenter.z;

        // Apply camera perspective
        let rx = gx * Math.cos(radCamYaw) - gz * Math.sin(radCamYaw);
        let rz = gx * Math.sin(radCamYaw) + gz * Math.cos(radCamYaw);
        let ry = gy;

        const ryTemp = ry * Math.cos(radCamPitch) - rz * Math.sin(radCamPitch);
        rz = ry * Math.sin(radCamPitch) + rz * Math.cos(radCamPitch);
        ry = ryTemp;

        const d = 340;
        const scale = d / (rz + d);
        const px = cx + rx * scale * 1.6;
        const py = cy + ry * scale * 1.6;

        if (step === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();

      // DRAW A GLOWING ELECTRON DOT AT CURRENT ORBIT PHASE (uses orbitRot)
      const elx = Math.cos(orbitRot) * 22;
      const elz = Math.sin(orbitRot) * 22;
      let ely = 0;

      const rotPitch = orbitIdx * 0.5;
      const tempY = ely * Math.cos(rotPitch) - elz * Math.sin(rotPitch);
      const finalEz = ely * Math.sin(rotPitch) + elz * Math.cos(rotPitch);
      ely = tempY;

      let egx = elx + atomCenter.x;
      let egy = ely + atomCenter.y;
      let egz = finalEz + atomCenter.z;

      let erx = egx * Math.cos(radCamYaw) - egz * Math.sin(radCamYaw);
      let erz = egx * Math.sin(radCamYaw) + egz * Math.cos(radCamYaw);
      let ery = egy;

      const eryTemp = ery * Math.cos(radCamPitch) - erz * Math.sin(radCamPitch);
      erz = ery * Math.sin(radCamPitch) + erz * Math.cos(radCamPitch);
      ery = eryTemp;

      const d = 340;
      const scale = d / (erz + d);
      const epx = cx + erx * scale * 1.6;
      const epy = cy + ery * scale * 1.6;

      ctx.save();
      ctx.fillStyle = '#1e88e5'; // science blue electron
      ctx.shadowColor = '#1e88e5';
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(epx, epy, 3.5 * scale, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();


    // 6. DRAW SCAN BEAM laser grid lines
    if (activeMode === 'scan') {
      ctx.save();
      const floorY = -60; // virtual ground plane height coordinate
      
      // Compute laser tip emitter coordinate (Robot's visor visor center)
      const emitterPosLocal = { x: 0, y: 32, z: 12 };
      const tip = transformRobotHead(emitterPosLocal);
      
      // Project tip to screen
      let tx = tip.x * Math.cos(radCamYaw) - tip.z * Math.sin(radCamYaw);
      let tz = tip.x * Math.sin(radCamYaw) + tip.z * Math.cos(radCamYaw);
      let ty = tip.y;
      
      const tyTemp = ty * Math.cos(radCamPitch) - tz * Math.sin(radCamPitch);
      tz = ty * Math.sin(radCamPitch) + tz * Math.cos(radCamPitch);
      ty = tyTemp;
      
      const tScale = 340 / (tz + 340);
      const epx = cx + tx * tScale * 1.6;
      const epy = cy + ty * tScale * 1.6;

      // Draw cone of laser scan sweeps onto ground
      const groundZStart = -60;
      const groundZEnd = 60;
      const groundXWidth = 70;

      // Scanning sweep interpolation factor
      const scanPhase = (Math.sin(Date.now() * 0.005) + 1.0) / 2.0; // 0 to 1
      const currentZ = groundZStart + (groundZEnd - groundZStart) * scanPhase;

      const beamGradient = ctx.createLinearGradient(epx, epy, epx, epy + 90);
      beamGradient.addColorStop(0, 'rgba(77, 161, 43, 0.48)');
      beamGradient.addColorStop(0.6, 'rgba(77, 161, 43, 0.12)');
      beamGradient.addColorStop(1, 'rgba(77, 161, 43, 0.0)');
      ctx.fillStyle = beamGradient;

      // Project target scan line points on ground
      const leftGroundPtLocal = { x: -groundXWidth, y: floorY, z: currentZ };
      const rightGroundPtLocal = { x: groundXWidth, y: floorY, z: currentZ };
      const leftTransformed = transformRobotBase(leftGroundPtLocal);
      const rightTransformed = transformRobotBase(rightGroundPtLocal);

      const projectPt = (v: Point3D) => {
        let x = v.x * Math.cos(radCamYaw) - v.z * Math.sin(radCamYaw);
        let z = v.x * Math.sin(radCamYaw) + v.z * Math.cos(radCamYaw);
        let y = v.y;
        const tempY = y * Math.cos(radCamPitch) - z * Math.sin(radCamPitch);
        z = y * Math.sin(radCamPitch) + z * Math.cos(radCamPitch);
        y = tempY;
        const scale = 340 / (z + 340);
        return { x: cx + x * scale * 1.6, y: cy + y * scale * 1.6 };
      };

      const pl = projectPt(leftTransformed);
      const pr = projectPt(rightTransformed);

      // Draw cone panel
      ctx.beginPath();
      ctx.moveTo(epx, epy);
      ctx.lineTo(pl.x, pl.y);
      ctx.lineTo(pr.x, pr.y);
      ctx.closePath();
      ctx.fill();

      // Draw horizontal target line on ground
      ctx.strokeStyle = '#4da12b';
      ctx.lineWidth = 2.0;
      ctx.shadowColor = '#4da12b';
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(pl.x, pl.y);
      ctx.lineTo(pr.x, pr.y);
      ctx.stroke();
      ctx.restore();
    }


    // 7. DRAW PARTICLES
    particlesRef.current.forEach(p => {
      // Map particle relative local position
      const transformedPt = transformRobotBase({ x: p.x, y: p.y, z: p.z });
      
      let rx = transformedPt.x * Math.cos(radCamYaw) - transformedPt.z * Math.sin(radCamYaw);
      let rz = transformedPt.x * Math.sin(radCamYaw) + transformedPt.z * Math.cos(radCamYaw);
      let ry = transformedPt.y;

      const ryTemp = ry * Math.cos(radCamPitch) - rz * Math.sin(radCamPitch);
      rz = ry * Math.sin(radCamPitch) + rz * Math.cos(radCamPitch);
      ry = ryTemp;

      const d = 340;
      const scale = d / (rz + d);
      const px = cx + rx * scale * 1.6;
      const py = cy + ry * scale * 1.6;

      ctx.save();
      ctx.fillStyle = p.color;
      ctx.globalAlpha = p.alpha;
      ctx.shadowColor = p.color;
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.arc(px, py, p.size * scale, 0, 2 * Math.PI);
      ctx.fill();
      ctx.restore();
    });

    // Helper: shade hex color intensities
    function shadeColor(colorStr: string, shadeVal: number) {
      if (colorStr.startsWith('var(')) {
        // Simple fallback colors for default variables
        if (colorStr.includes('cyan')) colorStr = '#4da12b';
        else if (colorStr.includes('orange')) colorStr = '#ff781e';
        else if (colorStr.includes('purple')) colorStr = '#7a32d6';
        else if (colorStr.includes('blue')) colorStr = '#1e88e5';
      }

      if (colorStr.startsWith('#')) {
        let r = parseInt(colorStr.substring(1, 3), 16);
        let g = parseInt(colorStr.substring(3, 5), 16);
        let b = parseInt(colorStr.substring(5, 7), 16);

        r = Math.min(255, Math.max(0, Math.round(r * shadeVal)));
        g = Math.min(255, Math.max(0, Math.round(g * shadeVal)));
        b = Math.min(255, Math.max(0, Math.round(b * shadeVal)));

        const rh = r.toString(16).padStart(2, '0');
        const gh = g.toString(16).padStart(2, '0');
        const bh = b.toString(16).padStart(2, '0');

        return `#${rh}${gh}${bh}`;
      }
      return colorStr;
    }
  };

  // Re-draw triggers
  useEffect(() => {
    renderCanvas3D();
  }, [camYaw, camPitch, hoverOffset, spinAngle, jumpTime, waveAngle, isBlinking, mousePos, activeMode]);

  // Mouse drag camera control handlers
  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDragging(true);
    dragStartRef.current = { x: e.clientX, y: e.clientY };
    camStartRef.current = { yaw: camYaw, pitch: camPitch };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    setCamYaw(camStartRef.current.yaw - dx * 0.5);
    setCamPitch(Math.min(80, Math.max(0, camStartRef.current.pitch + dy * 0.5)));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  // Click on robot canvas launches sparks
  const handleCanvasClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    // If not dragging camera, jump/spark
    const dragDist = Math.sqrt(
      (e.clientX - dragStartRef.current.x)**2 + (e.clientY - dragStartRef.current.y)**2
    );
    if (dragDist < 4) {
      handleMascotTrigger('jump');
    }
  };

  return (
    <div ref={containerRef} className="mascot-interactive-widget" style={{
      width: '100%',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '16px'
    }}>
      <style>{`
        .mascot-canvas-container {
          position: relative;
          width: 100%;
          max-width: 440px;
          height: 380px;
          border-radius: 24px;
          border: 2px solid var(--border-cyan);
          background: radial-gradient(circle at center, rgba(255, 255, 255, 0.9) 0%, rgba(246, 243, 237, 0.95) 100%);
          box-shadow: 0 16px 36px -8px rgba(120, 110, 95, 0.18), inset 0 2px 6px rgba(0,0,0,0.03);
          overflow: hidden;
          cursor: grab;
          transition: border-color 0.3s, box-shadow 0.3s;
        }
        .mascot-canvas-container:active {
          cursor: grabbing;
        }
        .mascot-canvas-container:hover {
          border-color: var(--accent-orange);
          box-shadow: 0 20px 45px -10px rgba(120, 110, 95, 0.22);
        }
        .hud-label-badge {
          position: absolute;
          top: 14px;
          left: 14px;
          display: flex;
          align-items: center;
          gap: 6px;
          background: rgba(77, 161, 43, 0.08);
          border: 1px solid var(--border-cyan);
          padding: 4px 10px;
          border-radius: 20px;
          font-family: var(--font-mono);
          font-size: 10px;
          font-weight: 600;
          color: var(--accent-cyan);
        }
        .camera-badge-label {
          position: absolute;
          top: 14px;
          right: 14px;
          font-family: var(--font-heading);
          font-size: 10px;
          font-weight: 600;
          color: var(--text-muted);
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid var(--border-glass);
          padding: 4px 10px;
          border-radius: 20px;
          pointer-events: none;
          display: flex;
          align-items: center;
          gap: 4px;
        }
        .mascot-telemetry-overlay {
          position: absolute;
          bottom: 14px;
          left: 14px;
          right: 14px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 6px;
          pointer-events: none;
        }
        .telem-box {
          background: rgba(255, 255, 255, 0.85);
          backdrop-filter: blur(4px);
          border: 1px solid var(--border-glass);
          border-radius: 8px;
          padding: 4px 6px;
          font-family: var(--font-mono);
          font-size: 9px;
          display: flex;
          flex-direction: column;
          align-items: center;
          color: var(--text-primary);
        }
        .telem-val {
          font-weight: 700;
          color: var(--text-bright);
        }
        .robot-controls-hud {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 8px;
          width: 100%;
          max-width: 440px;
        }
        .hud-btn {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 6px;
          padding: 10px 4px;
          border-radius: 12px;
          border: 1.5px solid var(--border-glass);
          background: var(--bg-card);
          cursor: pointer;
          font-family: var(--font-heading);
          font-size: 11px;
          font-weight: 600;
          color: var(--text-primary);
          transition: all 0.25s var(--transition-ease);
        }
        .hud-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          border-color: var(--theme-color);
          color: var(--theme-color);
          background: var(--theme-bg);
          box-shadow: 0 6px 15px -4px var(--theme-shadow);
        }
        .hud-btn:active:not(:disabled) {
          transform: scale(0.96);
        }
        .hud-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }
        .hud-btn.active-hud {
          border-color: var(--theme-color);
          background: var(--theme-bg);
          color: var(--theme-color);
          box-shadow: inset 0 2px 4px rgba(0,0,0,0.05);
        }
        .hint-text-interaction {
          font-size: 11px;
          color: var(--text-secondary);
          display: flex;
          align-items: center;
          gap: 4px;
        }
      `}</style>

      {/* 3D Render Viewport */}
      <div className="mascot-canvas-container">
        <div className="hud-label-badge">
          <Activity size={10} className="glow-pulse" style={{ color: 'var(--accent-cyan)' }} />
          ROBOT_AGENT: {activeMode.toUpperCase()}
        </div>
        
        <div className="camera-badge-label">
          <RefreshCw size={10} style={{ color: 'var(--accent-blue)' }} />
          DRAG TO ORBIT 3D
        </div>

        <canvas
          ref={canvasRef}
          width={440}
          height={380}
          style={{ display: 'block', width: '100%', height: '100%' }}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          onClick={handleCanvasClick}
        />

        {/* Real-time floating telemetry readouts inside the canvas viewport */}
        <div className="mascot-telemetry-overlay">
          <div className="telem-box">
            <span style={{ fontSize: '7px', color: 'var(--text-muted)' }}>ALTITUDE</span>
            <span className="telem-val">{telemetry.altitude.toFixed(1)}m</span>
          </div>
          <div className="telem-box">
            <span style={{ fontSize: '7px', color: 'var(--text-muted)' }}>TEMP</span>
            <span className="telem-val">{telemetry.temp.toFixed(1)}°C</span>
          </div>
          <div className="telem-box">
            <span style={{ fontSize: '7px', color: 'var(--text-muted)' }}>CPU</span>
            <span className="telem-val">{telemetry.cpu}%</span>
          </div>
          <div className="telem-box">
            <span style={{ fontSize: '7px', color: 'var(--text-muted)' }}>BATTERY</span>
            <span className="telem-val" style={{ color: telemetry.battery < 20 ? 'red' : 'inherit' }}>
              {Math.floor(telemetry.battery)}%
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Command Center Controller HUD buttons */}
      <div className="robot-controls-hud">
        <button
          onClick={() => handleMascotTrigger('wave')}
          disabled={activeMode !== 'idle'}
          className={`hud-btn ${activeMode === 'wave' ? 'active-hud' : ''}`}
          style={{
            '--theme-color': 'var(--accent-cyan)',
            '--theme-bg': 'rgba(77, 161, 43, 0.08)',
            '--theme-shadow': 'rgba(77, 161, 43, 0.2)'
          } as React.CSSProperties}
        >
          <Hand size={16} />
          Wave
        </button>

        <button
          onClick={() => {
            if (activeMode === 'fly') setActiveMode('idle');
            else handleMascotTrigger('fly');
          }}
          disabled={activeMode !== 'idle' && activeMode !== 'fly'}
          className={`hud-btn ${activeMode === 'fly' ? 'active-hud' : ''}`}
          style={{
            '--theme-color': 'var(--accent-orange)',
            '--theme-bg': 'rgba(255, 120, 30, 0.08)',
            '--theme-shadow': 'rgba(255, 120, 30, 0.2)'
          } as React.CSSProperties}
        >
          <Rocket size={16} />
          {activeMode === 'fly' ? 'Land' : 'Fly'}
        </button>

        <button
          onClick={() => {
            if (activeMode === 'scan') setActiveMode('idle');
            else handleMascotTrigger('scan');
          }}
          disabled={activeMode !== 'idle' && activeMode !== 'scan'}
          className={`hud-btn ${activeMode === 'scan' ? 'active-hud' : ''}`}
          style={{
            '--theme-color': 'var(--accent-blue)',
            '--theme-bg': 'rgba(30, 136, 229, 0.08)',
            '--theme-shadow': 'rgba(30, 136, 229, 0.2)'
          } as React.CSSProperties}
        >
          <Radar size={16} />
          {activeMode === 'scan' ? 'Stop' : 'Scan'}
        </button>

        <button
          onClick={() => handleMascotTrigger('spin')}
          disabled={activeMode !== 'idle'}
          className={`hud-btn ${activeMode === 'spin' ? 'active-hud' : ''}`}
          style={{
            '--theme-color': 'var(--accent-purple)',
            '--theme-bg': 'rgba(122, 50, 214, 0.08)',
            '--theme-shadow': 'rgba(122, 50, 214, 0.2)'
          } as React.CSSProperties}
        >
          <Zap size={16} />
          Spin
        </button>
      </div>

      <div className="hint-text-interaction">
        <HelpCircle size={12} style={{ color: 'var(--text-muted)' }} />
        <span>Click the mascot to make it jump! Head tracks cursor position.</span>
      </div>
    </div>
  );
};
