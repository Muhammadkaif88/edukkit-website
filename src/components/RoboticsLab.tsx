import React, { useState, useRef } from 'react';
import { Play, RotateCcw, Plus, Trash2, Terminal, Award } from 'lucide-react';

type Command = 'FORWARD' | 'LEFT' | 'RIGHT';
type Direction = 'UP' | 'RIGHT' | 'DOWN' | 'LEFT';


export const RoboticsLab: React.FC = () => {
  // 6x6 Grid Configuration
  const gridSize = 6;
  const startPos = { x: 0, y: 0 };
  const goalPos = { x: 5, y: 5 };

  // Obstacle coordinates
  const obstacleCoords = [
    { x: 1, y: 1 },
    { x: 2, y: 1 },
    { x: 4, y: 1 },
    { x: 4, y: 2 },
    { x: 1, y: 3 },
    { x: 3, y: 3 },
    { x: 3, y: 4 },
    { x: 1, y: 5 },
    { x: 5, y: 3 }
  ];

  // Simulator States
  const [robotPos, setRobotPos] = useState({ x: 0, y: 0 });
  const [robotDir, setRobotDir] = useState<Direction>('RIGHT');
  const [program, setProgram] = useState<Command[]>([]);
  const [currentStep, setCurrentStep] = useState<number>(-1);
  const [isRunning, setIsRunning] = useState<boolean>(false);
  const [statusText, setStatusText] = useState<string>('Robotic rover ready. Add instructions and click Run.');
  const [statusType, setStatusType] = useState<'info' | 'success' | 'error' | 'running'>('info');
  const [earnedBadge, setEarnedBadge] = useState<boolean>(false);

  // Interval reference for animation
  const intervalRef = useRef<number | null>(null);

  // Initialize and Reset Robot
  const resetRobot = () => {
    if (intervalRef.current) clearInterval(intervalRef.current);
    setRobotPos({ ...startPos });
    setRobotDir('RIGHT');
    setCurrentStep(-1);
    setIsRunning(false);
    setStatusText('Rover reset to launchpad. Re-run or edit code.');
    setStatusType('info');
  };

  // Add commands to current program
  const addCommand = (cmd: Command) => {
    if (program.length >= 12) {
      setStatusText('Maximum instruction capacity reached (12 commands).');
      setStatusType('error');
      return;
    }
    setProgram([...program, cmd]);
    setStatusText(`Added command: ${cmd}`);
    setStatusType('info');
  };

  // Remove command by index
  const deleteCommand = (index: number) => {
    const updated = [...program];
    updated.splice(index, 1);
    setProgram(updated);
    setStatusText('Instruction removed.');
    setStatusType('info');
  };

  // Clear entire program
  const clearProgram = () => {
    setProgram([]);
    resetRobot();
    setStatusText('Program memory cleared.');
    setStatusType('info');
  };

  // Helper: check if coordinates match obstacles
  const isObstacle = (x: number, y: number): boolean => {
    return obstacleCoords.some(obs => obs.x === x && obs.y === y);
  };

  // Run the sequence
  const runProgram = () => {
    if (program.length === 0) {
      setStatusText('No commands in compiler. Add instructions first!');
      setStatusType('error');
      return;
    }

    resetRobot();
    setIsRunning(true);
    setStatusType('running');
    setStatusText('Initializing kinematics engine... executing program.');

    let step = 0;
    let tempPos = { ...startPos };
    let tempDir: Direction = 'RIGHT';

    // Highlight initial step setup
    setCurrentStep(0);

    const executeTick = () => {
      if (step >= program.length) {
        // Finished all instructions
        clearInterval(intervalRef.current!);
        setIsRunning(false);
        setCurrentStep(-1);
        
        if (tempPos.x === goalPos.x && tempPos.y === goalPos.y) {
          setStatusText('SYSTEM UPDATE: Mission Success! Rover reached the charging dock.');
          setStatusType('success');
          setEarnedBadge(true);
        } else {
          setStatusText('PROGRAM ENDED: Rover stopped, but has not reached the target coordinates.');
          setStatusType('info');
        }
        return;
      }

      const currentCommand = program[step];
      setCurrentStep(step);

      // Perform movement simulation
      if (currentCommand === 'FORWARD') {
        let nextX = tempPos.x;
        let nextY = tempPos.y;

        if (tempDir === 'UP') nextY -= 1;
        else if (tempDir === 'RIGHT') nextX += 1;
        else if (tempDir === 'DOWN') nextY += 1;
        else if (tempDir === 'LEFT') nextX -= 1;

        // Boundary check
        if (nextX < 0 || nextX >= gridSize || nextY < 0 || nextY >= gridSize) {
          clearInterval(intervalRef.current!);
          setIsRunning(false);
          setStatusText(`CRITICAL ERROR: Out of bounds crash at coordinates [${nextX}, ${nextY}]!`);
          setStatusType('error');
          return;
        }

        // Obstacle check
        if (isObstacle(nextX, nextY)) {
          clearInterval(intervalRef.current!);
          setIsRunning(false);
          setStatusText(`CRITICAL ERROR: Collided with wreckage obstacle at [${nextX}, ${nextY}]!`);
          setStatusType('error');
          return;
        }

        tempPos = { x: nextX, y: nextY };
        setRobotPos(tempPos);
      } else if (currentCommand === 'LEFT') {
        const dirCycle: Direction[] = ['UP', 'LEFT', 'DOWN', 'RIGHT'];
        const currentIdx = dirCycle.indexOf(tempDir);
        tempDir = dirCycle[(currentIdx + 1) % 4];
        setRobotDir(tempDir);
      } else if (currentCommand === 'RIGHT') {
        const dirCycle: Direction[] = ['UP', 'RIGHT', 'DOWN', 'LEFT'];
        const currentIdx = dirCycle.indexOf(tempDir);
        tempDir = dirCycle[(currentIdx + 1) % 4];
        setRobotDir(tempDir);
      }

      step++;
    };

    // Run each step on a delay (700ms) for smooth simulation
    intervalRef.current = setInterval(executeTick, 700) as any;
  };

  // SVG direction representation
  const getDirectionRotation = (dir: Direction) => {
    switch (dir) {
      case 'UP': return 270;
      case 'RIGHT': return 0;
      case 'DOWN': return 90;
      case 'LEFT': return 180;
    }
  };

  return (
    <div className="robotic-lab-container glass-panel" style={{
      padding: '24px',
      maxWidth: '1100px',
      margin: '0 auto',
      borderRadius: '20px'
    }}>
      <style>{`
        .robotic-lab-container {
          display: grid;
          grid-template-columns: 320px 1fr;
          gap: 24px;
        }
        .compiler-panel {
          background: rgba(5, 8, 22, 0.6);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 16px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }
        .block-palette {
          display: flex;
          flex-direction: column;
          gap: 8px;
        }
        .code-block-item {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 10px 14px;
          border-radius: 8px;
          font-family: var(--font-heading);
          font-weight: 600;
          font-size: 13px;
          border: 1px solid transparent;
          cursor: pointer;
          transition: all 0.2s ease;
        }
        .block-forward {
          background: rgba(0, 240, 255, 0.08);
          border-color: rgba(0, 240, 255, 0.25);
          color: var(--accent-cyan);
        }
        .block-forward:hover {
          background: var(--accent-cyan);
          color: #000;
          box-shadow: 0 0 10px rgba(0, 240, 255, 0.3);
        }
        .block-left {
          background: rgba(157, 78, 221, 0.08);
          border-color: rgba(157, 78, 221, 0.25);
          color: var(--accent-purple);
        }
        .block-left:hover {
          background: var(--accent-purple);
          color: #fff;
          box-shadow: 0 0 10px rgba(157, 78, 221, 0.3);
        }
        .block-right {
          background: rgba(255, 112, 42, 0.08);
          border-color: rgba(255, 112, 42, 0.25);
          color: var(--accent-orange);
        }
        .block-right:hover {
          background: var(--accent-orange);
          color: #fff;
          box-shadow: 0 0 10px rgba(255, 112, 42, 0.3);
        }
        .program-queue {
          border: 1px dashed var(--border-glass);
          border-radius: 8px;
          background: rgba(255, 255, 255, 0.01);
          min-height: 120px;
          max-height: 240px;
          overflow-y: auto;
          padding: 8px;
          display: flex;
          flex-direction: column;
          gap: 6px;
        }
        .program-queue-empty {
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--text-muted);
          font-size: 12px;
          font-family: var(--font-body);
          text-align: center;
          padding: 10px;
        }
        .queued-block {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 10px;
          border-radius: 6px;
          font-family: var(--font-mono);
          font-size: 11px;
          font-weight: 500;
          background: rgba(255,255,255,0.03);
          border: 1px solid var(--border-glass);
          transition: all 0.2s ease;
        }
        .queued-block.active-step {
          border-color: var(--accent-cyan);
          box-shadow: 0 0 8px rgba(0, 240, 255, 0.3);
          background: rgba(0, 240, 255, 0.08);
        }
        .grid-board {
          display: grid;
          grid-template-columns: repeat(6, 1fr);
          grid-template-rows: repeat(6, 1fr);
          gap: 4px;
          background: rgba(8, 12, 28, 0.5);
          border: 1px solid var(--border-glass);
          border-radius: 12px;
          padding: 8px;
          aspect-ratio: 1 / 1;
          position: relative;
        }
        .grid-cell {
          background: rgba(255, 255, 255, 0.01);
          border: 1px solid rgba(255, 255, 255, 0.03);
          border-radius: 6px;
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          transition: all 0.3s ease;
        }
        .grid-cell.cell-obstacle {
          background: rgba(239, 68, 68, 0.05);
          border-color: rgba(239, 68, 68, 0.15);
        }
        .grid-cell.cell-start {
          background: rgba(16, 185, 129, 0.05);
          border-color: rgba(16, 185, 129, 0.2);
        }
        .grid-cell.cell-goal {
          background: rgba(0, 240, 255, 0.05);
          border-color: rgba(0, 240, 255, 0.25);
          animation: pulseGlow 2s infinite ease-in-out;
        }
        .robot-avatar {
          width: 80%;
          height: 80%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent-cyan);
          transition: all 0.25s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          filter: drop-shadow(0 0 5px var(--accent-cyan));
        }
        .console-log {
          display: flex;
          align-items: flex-start;
          gap: 8px;
          background: rgba(5, 8, 22, 0.9);
          border: 1px solid var(--border-glass);
          border-radius: 10px;
          padding: 12px;
          font-family: var(--font-mono);
          font-size: 12px;
          color: var(--text-primary);
        }
        .console-indicator {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          margin-top: 4px;
          flex-shrink: 0;
        }
        @media (max-width: 900px) {
          .robotic-lab-container {
            grid-template-columns: 1fr;
          }
          .grid-board {
            width: 100%;
            max-width: 450px;
            margin: 0 auto;
          }
        }
      `}</style>

      {/* Left Column: Compiler / Script Workspace */}
      <div className="compiler-panel">
        <div>
          <h3 style={{ fontSize: '16px', fontFamily: 'var(--font-heading)', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '4px' }}>
            <Terminal size={16} style={{ color: 'var(--accent-cyan)' }} />
            Block Compiler
          </h3>
          <p style={{ fontSize: '11px', color: 'var(--text-secondary)' }}>Compile actions to program the rover's memory.</p>
        </div>

        {/* Action Blocks Palette */}
        <div className="block-palette">
          <button onClick={() => addCommand('FORWARD')} disabled={isRunning} className="code-block-item block-forward">
            <span>Move Forward (1m)</span>
            <Plus size={14} />
          </button>
          <button onClick={() => addCommand('LEFT')} disabled={isRunning} className="code-block-item block-left">
            <span>Turn Left (90°)</span>
            <Plus size={14} />
          </button>
          <button onClick={() => addCommand('RIGHT')} disabled={isRunning} className="code-block-item block-right">
            <span>Turn Right (90°)</span>
            <Plus size={14} />
          </button>
        </div>

        {/* Executing Queue visual */}
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--text-secondary)' }}>PROGRAM MEMORY</span>
            <span style={{ fontSize: '11px', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>{program.length}/12 BLOCKS</span>
          </div>
          
          <div className="program-queue">
            {program.length === 0 ? (
              <div className="program-queue-empty">
                Your program is empty. Add command blocks above to structure your navigation script.
              </div>
            ) : (
              program.map((cmd, index) => (
                <div key={index} className={`queued-block ${currentStep === index ? 'active-step' : ''}`}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <span style={{ color: 'var(--text-muted)' }}>{String(index + 1).padStart(2, '0')}</span>
                    <span style={{
                      fontWeight: 600,
                      color: cmd === 'FORWARD' ? 'var(--accent-cyan)' : cmd === 'LEFT' ? 'var(--accent-purple)' : 'var(--accent-orange)'
                    }}>
                      {cmd === 'FORWARD' ? 'MOVE_FORWARD()' : cmd === 'LEFT' ? 'TURN_LEFT()' : 'TURN_RIGHT()'}
                    </span>
                  </div>
                  <button
                    onClick={() => deleteCommand(index)}
                    disabled={isRunning}
                    style={{ background: 'none', border: 'none', color: 'var(--text-muted)', cursor: 'pointer', display: 'flex', alignSelf: 'center' }}
                  >
                    <Trash2 size={12} className="delete-icon" style={{ cursor: 'pointer' }} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Compiler controls */}
        <div style={{ display: 'flex', gap: '10px', marginTop: 'auto' }}>
          <button
            onClick={runProgram}
            disabled={isRunning}
            className="btn btn-cyan"
            style={{ flexGrow: 1, padding: '10px', fontSize: '12px' }}
          >
            <Play size={14} /> Run Program
          </button>
          <button
            onClick={clearProgram}
            disabled={isRunning}
            className="btn btn-outline"
            style={{ padding: '10px', fontSize: '12px', border: '1px solid var(--border-glass)' }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>
      </div>

      {/* Right Column: Dynamic Obstacle Course Grid */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Terminal Live Output logs */}
        <div className="console-log">
          <div className="console-indicator" style={{
            background: statusType === 'success' ? 'var(--accent-green)' :
                        statusType === 'error' ? 'red' :
                        statusType === 'running' ? 'var(--accent-cyan)' : 'var(--text-muted)',
            boxShadow: statusType === 'running' ? '0 0 8px var(--accent-cyan)' : 'none'
          }} />
          <div style={{ flexGrow: 1 }}>
            <span style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)' }}>CONSOLE_LOG: </span>
            <span style={{ color: statusType === 'error' ? '#fda4af' : statusType === 'success' ? '#a7f3d0' : 'var(--text-primary)' }}>
              {statusText}
            </span>
          </div>
        </div>

        {/* 6x6 Simulation Grid */}
        <div className="grid-board">
          {Array.from({ length: gridSize }).map((_, y) => (
            Array.from({ length: gridSize }).map((_, x) => {
              const isStartCell = x === startPos.x && y === startPos.y;
              const isGoalCell = x === goalPos.x && y === goalPos.y;
              const isObstacleCell = isObstacle(x, y);
              
              const isRobotHere = robotPos.x === x && robotPos.y === y;

              let cellClass = '';
              if (isStartCell) cellClass = 'cell-start';
              else if (isGoalCell) cellClass = 'cell-goal';
              else if (isObstacleCell) cellClass = 'cell-obstacle';

              return (
                <div key={`${x}-${y}`} className={`grid-cell ${cellClass}`}>
                  {/* Visual Background Markers */}
                  {isStartCell && !isRobotHere && (
                    <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--accent-green)', fontFamily: 'var(--font-mono)' }}>START</span>
                  )}
                  {isGoalCell && !isRobotHere && (
                    <span style={{ fontSize: '9px', fontWeight: 600, color: 'var(--accent-cyan)', fontFamily: 'var(--font-mono)' }}>PORT</span>
                  )}
                  {isObstacleCell && (
                    <svg viewBox="0 0 24 24" style={{ width: '60%', height: '60%', color: 'var(--text-muted)', opacity: 0.6 }} fill="none" stroke="currentColor" strokeWidth="2">
                      <polygon points="12 2 22 8.5 22 15.5 12 22 2 15.5 2 8.5 12 2" />
                      <line x1="12" y1="22" x2="12" y2="12" />
                      <line x1="12" y1="12" x2="22" y2="8.5" />
                      <line x1="12" y1="12" x2="2" y2="8.5" />
                    </svg>
                  )}

                  {/* Robot Avatar rendering */}
                  {isRobotHere && (
                    <div
                      className={`robot-avatar ${isRunning ? 'rover-moving-anim' : ''} ${
                        (statusType === 'success' && robotPos.x === goalPos.x && robotPos.y === goalPos.y) ? 'rover-success-spin' : ''
                      }`}
                      style={{
                        transform: `rotate(${getDirectionRotation(robotDir)}deg)`,
                        position: 'relative',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '100%',
                        height: '100%'
                      }}
                    >
                      {/* Concentric pulsing sonar rings (ultrasonic radar sensor active) */}
                      {isRunning && (
                        <>
                          <div className="sonar-ring" />
                          <div className="sonar-ring sonar-ring-2" />
                        </>
                      )}
                      
                      <svg viewBox="0 0 24 24" width="100%" height="100%" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {/* Custom Robot Icon */}
                        <rect x="3" y="11" width="18" height="10" rx="2" fill="rgba(0, 240, 255, 0.1)" />
                        <circle cx="12" cy="5" r="2" />
                        <line x1="12" y1="7" x2="12" y2="11" />
                        <line x1="9" y1="15" x2="9" y2="17" />
                        <line x1="15" y1="15" x2="15" y2="17" />
                        {/* Wheels */}
                        <rect x="1" y="13" width="2" height="6" rx="1" fill="currentColor" />
                        <rect x="21" y="13" width="2" height="6" rx="1" fill="currentColor" />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })
          ))}
        </div>

        {/* Badge popup when mission completed */}
        {earnedBadge && (
          <div className="glass-panel glow-pulse" style={{
            display: 'flex',
            alignItems: 'center',
            gap: '16px',
            padding: '16px',
            border: '1px solid var(--accent-green)',
            background: 'rgba(16, 185, 129, 0.06)'
          }}>
            <Award size={36} style={{ color: 'var(--accent-green)' }} />
            <div>
              <h4 style={{ color: '#fff', fontSize: '15px' }}>Navigator Badge Awarded!</h4>
              <p style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                Excellent programming logic! You successfully mapped the sensor variables to safely pilot the rover to its dock.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
