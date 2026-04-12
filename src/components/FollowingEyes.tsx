import { useState, useEffect, useRef } from 'react';

interface FollowingEyesProps {
  size?: number;
  className?: string;
}

export function FollowingEyes({ size = 200, className = '' }: FollowingEyesProps) {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [closedEye, setClosedEye] = useState<'left' | 'right' | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const calculatePupilPosition = (eyeCenterX: number, eyeCenterY: number) => {
    if (!containerRef.current) return { x: 0, y: 0 };

    const rect = containerRef.current.getBoundingClientRect();
    const eyeX = rect.left + eyeCenterX;
    const eyeY = rect.top + eyeCenterY;

    const deltaX = mousePosition.x - eyeX;
    const deltaY = mousePosition.y - eyeY;
    const angle = Math.atan2(deltaY, deltaX);
    
    // Maximum distance the pupil can move from center
    const maxDistance = size * 0.06;
    
    const pupilX = Math.cos(angle) * maxDistance;
    const pupilY = Math.sin(angle) * maxDistance;

    return { x: pupilX, y: pupilY };
  };

  const leftEyeCenter = { x: size * 0.35, y: size * 0.5 };
  const rightEyeCenter = { x: size * 0.65, y: size * 0.5 };

  const leftPupil = calculatePupilPosition(leftEyeCenter.x, leftEyeCenter.y);
  const rightPupil = calculatePupilPosition(rightEyeCenter.x, rightEyeCenter.y);

  useEffect(() => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const leftEyeX = rect.left + leftEyeCenter.x;
    const leftEyeY = rect.top + leftEyeCenter.y;
    const rightEyeX = rect.left + rightEyeCenter.x;
    const rightEyeY = rect.top + rightEyeCenter.y;
    const closeDistance = size * 0.24;

    const leftDistance = Math.hypot(mousePosition.x - leftEyeX, mousePosition.y - leftEyeY);
    const rightDistance = Math.hypot(mousePosition.x - rightEyeX, mousePosition.y - rightEyeY);

    if (leftDistance <= closeDistance && rightDistance <= closeDistance) {
      setClosedEye(leftDistance <= rightDistance ? 'left' : 'right');
      return;
    }

    if (leftDistance <= closeDistance) {
      setClosedEye('left');
      return;
    }

    if (rightDistance <= closeDistance) {
      setClosedEye('right');
      return;
    }

    setClosedEye(null);
  }, [leftEyeCenter.x, leftEyeCenter.y, mousePosition.x, mousePosition.y, rightEyeCenter.x, rightEyeCenter.y, size]);

  return (
    <div ref={containerRef} className={className}>
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Light theme gradients */}
          <radialGradient id="eyeWhiteLight" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#f1f5f9" />
          </radialGradient>
          <radialGradient id="irisLight" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#94a3b8" />
            <stop offset="60%" stopColor="#64748b" />
            <stop offset="100%" stopColor="#475569" />
          </radialGradient>
          <radialGradient id="pupilLight" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#334155" />
            <stop offset="100%" stopColor="#1e293b" />
          </radialGradient>
          
          {/* Dark theme gradients */}
          <radialGradient id="eyeWhiteDark" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#2d2d3d" />
            <stop offset="100%" stopColor="#1a1a2e" />
          </radialGradient>
          <radialGradient id="irisDark" cx="40%" cy="40%">
            <stop offset="0%" stopColor="#9d4edd" />
            <stop offset="50%" stopColor="#7b2cbf" />
            <stop offset="100%" stopColor="#5a189a" />
          </radialGradient>
          <radialGradient id="pupilDark" cx="30%" cy="30%">
            <stop offset="0%" stopColor="#240046" />
            <stop offset="100%" stopColor="#10002b" />
          </radialGradient>
        </defs>

        {/* Left Eye */}
        <g>
          <ellipse
            cx={leftEyeCenter.x}
            cy={leftEyeCenter.y}
            rx={size * 0.18}
            ry={size * 0.24}
            fill="transparent"
            style={{ cursor: 'pointer' }}
          />
          {closedEye === 'left' ? (
            <path
              d={`M ${leftEyeCenter.x - size * 0.13} ${leftEyeCenter.y} Q ${leftEyeCenter.x} ${leftEyeCenter.y + size * 0.045} ${leftEyeCenter.x + size * 0.13} ${leftEyeCenter.y}`}
              stroke="#e2e8f0"
              strokeWidth={size * 0.018}
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <>
              <ellipse
                cx={leftEyeCenter.x}
                cy={leftEyeCenter.y}
                rx={size * 0.15}
                ry={size * 0.2}
                fill="url(#eyeWhiteLight)"
                className="dark:fill-[url(#eyeWhiteDark)] stroke-slate-300 dark:stroke-purple-900/50"
                strokeWidth={size * 0.01}
              />
              <circle
                cx={leftEyeCenter.x + leftPupil.x}
                cy={leftEyeCenter.y + leftPupil.y}
                r={size * 0.08}
                fill="url(#irisLight)"
                className="dark:fill-[url(#irisDark)]"
              />
              <circle
                cx={leftEyeCenter.x + leftPupil.x}
                cy={leftEyeCenter.y + leftPupil.y}
                r={size * 0.04}
                fill="url(#pupilLight)"
                className="dark:fill-[url(#pupilDark)]"
              />
              <circle
                cx={leftEyeCenter.x + leftPupil.x + size * 0.02}
                cy={leftEyeCenter.y + leftPupil.y - size * 0.02}
                r={size * 0.015}
                fill="white"
                opacity="0.9"
              />
            </>
          )}
        </g>

        {/* Right Eye */}
        <g>
          <ellipse
            cx={rightEyeCenter.x}
            cy={rightEyeCenter.y}
            rx={size * 0.18}
            ry={size * 0.24}
            fill="transparent"
            style={{ cursor: 'pointer' }}
          />
          {closedEye === 'right' ? (
            <path
              d={`M ${rightEyeCenter.x - size * 0.13} ${rightEyeCenter.y} Q ${rightEyeCenter.x} ${rightEyeCenter.y + size * 0.045} ${rightEyeCenter.x + size * 0.13} ${rightEyeCenter.y}`}
              stroke="#e2e8f0"
              strokeWidth={size * 0.018}
              strokeLinecap="round"
              fill="none"
            />
          ) : (
            <>
              <ellipse
                cx={rightEyeCenter.x}
                cy={rightEyeCenter.y}
                rx={size * 0.15}
                ry={size * 0.2}
                fill="url(#eyeWhiteLight)"
                className="dark:fill-[url(#eyeWhiteDark)] stroke-slate-300 dark:stroke-purple-900/50"
                strokeWidth={size * 0.01}
              />
              <circle
                cx={rightEyeCenter.x + rightPupil.x}
                cy={rightEyeCenter.y + rightPupil.y}
                r={size * 0.08}
                fill="url(#irisLight)"
                className="dark:fill-[url(#irisDark)]"
              />
              <circle
                cx={rightEyeCenter.x + rightPupil.x}
                cy={rightEyeCenter.y + rightPupil.y}
                r={size * 0.04}
                fill="url(#pupilLight)"
                className="dark:fill-[url(#pupilDark)]"
              />
              <circle
                cx={rightEyeCenter.x + rightPupil.x + size * 0.02}
                cy={rightEyeCenter.y + rightPupil.y - size * 0.02}
                r={size * 0.015}
                fill="white"
                opacity="0.9"
              />
            </>
          )}
        </g>
      </svg>
    </div>
  );
}
