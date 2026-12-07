import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
  ContactShadows,
  Environment,
  Html,
  Lightformer,
  RoundedBox,
} from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../context/ThemeContext';

type CodeFileId = 'Hero.tsx' | 'index.html' | 'styles.css' | 'app.js';

interface CodeToken {
  text: string;
  color: string;
}

interface EditorFile {
  id: CodeFileId;
  lang: string;
  dotColor: string;
  lines: CodeToken[][];
}

const EDITOR_FILES: EditorFile[] = [
  {
    id: 'Hero.tsx',
    lang: 'TypeScript React',
    dotColor: '#60a5fa',
    lines: [
      [
        { text: 'import ', color: '#93c5fd' },
        { text: '{ useState }', color: '#e2e8f0' },
        { text: ' from ', color: '#93c5fd' },
        { text: "'react'", color: '#34d399' },
        { text: ';', color: '#64748b' },
      ],
      [],
      [
        { text: 'export function ', color: '#93c5fd' },
        { text: 'PortfolioHero', color: '#38bdf8' },
        { text: '() {', color: '#64748b' },
      ],
      [
        { text: '  const ', color: '#93c5fd' },
        { text: '[role]', color: '#e2e8f0' },
        { text: ' = ', color: '#64748b' },
        { text: 'useState', color: '#7dd3fc' },
        { text: '(', color: '#64748b' },
        { text: '"Frontend Developer"', color: '#34d399' },
        { text: ');', color: '#64748b' },
      ],
      [],
      [
        { text: '  return (', color: '#93c5fd' },
      ],
      [
        { text: '    <section ', color: '#60a5fa' },
        { text: 'className', color: '#7dd3fc' },
        { text: '=', color: '#64748b' },
        { text: '"hero-workspace"', color: '#34d399' },
        { text: '>', color: '#60a5fa' },
      ],
      [
        { text: '      <h1>', color: '#60a5fa' },
        { text: 'Mahesh Mochi', color: '#f8fafc' },
        { text: '</h1>', color: '#60a5fa' },
      ],
      [
        { text: '      <Badge ', color: '#60a5fa' },
        { text: 'title', color: '#7dd3fc' },
        { text: '={', color: '#64748b' },
        { text: 'role', color: '#e2e8f0' },
        { text: '} ', color: '#64748b' },
        { text: 'stack', color: '#7dd3fc' },
        { text: '=', color: '#64748b' },
        { text: '"React • JS • CSS"', color: '#34d399' },
        { text: ' />', color: '#60a5fa' },
      ],
      [
        { text: '    </section>', color: '#60a5fa' },
      ],
      [
        { text: '  );', color: '#64748b' },
      ],
      [
        { text: '}', color: '#64748b' },
      ],
    ],
  },
  {
    id: 'index.html',
    lang: 'HTML5',
    dotColor: '#fb923c',
    lines: [
      [
        { text: '<!DOCTYPE ', color: '#64748b' },
        { text: 'html', color: '#93c5fd' },
        { text: '>', color: '#64748b' },
      ],
      [
        { text: '<html ', color: '#60a5fa' },
        { text: 'lang', color: '#7dd3fc' },
        { text: '=', color: '#64748b' },
        { text: '"en"', color: '#34d399' },
        { text: '>', color: '#60a5fa' },
      ],
      [
        { text: '  <head>', color: '#60a5fa' },
      ],
      [
        { text: '    <title>', color: '#60a5fa' },
        { text: 'Mahesh Mochi — Frontend Developer', color: '#f8fafc' },
        { text: '</title>', color: '#60a5fa' },
      ],
      [
        { text: '  </head>', color: '#60a5fa' },
      ],
      [
        { text: '  <body>', color: '#60a5fa' },
      ],
      [
        { text: '    <main ', color: '#60a5fa' },
        { text: 'id', color: '#7dd3fc' },
        { text: '=', color: '#64748b' },
        { text: '"portfolio"', color: '#34d399' },
        { text: '>', color: '#60a5fa' },
      ],
      [
        { text: '      <div ', color: '#60a5fa' },
        { text: 'id', color: '#7dd3fc' },
        { text: '=', color: '#64748b' },
        { text: '"root"', color: '#34d399' },
        { text: '></div>', color: '#60a5fa' },
      ],
      [
        { text: '    </main>', color: '#60a5fa' },
      ],
      [
        { text: '    <script ', color: '#60a5fa' },
        { text: 'type', color: '#7dd3fc' },
        { text: '=', color: '#64748b' },
        { text: '"module"', color: '#34d399' },
        { text: ' src', color: '#7dd3fc' },
        { text: '=', color: '#64748b' },
        { text: '"/src/main.tsx"', color: '#34d399' },
        { text: '></script>', color: '#60a5fa' },
      ],
      [
        { text: '  </body>', color: '#60a5fa' },
      ],
      [
        { text: '</html>', color: '#60a5fa' },
      ],
    ],
  },
  {
    id: 'styles.css',
    lang: 'CSS3',
    dotColor: '#38bdf8',
    lines: [
      [
        { text: '/* Responsive Hero Grid */', color: '#64748b' },
      ],
      [
        { text: '.hero-workspace', color: '#93c5fd' },
        { text: ' {', color: '#64748b' },
      ],
      [
        { text: '  display', color: '#7dd3fc' },
        { text: ': ', color: '#64748b' },
        { text: 'grid', color: '#34d399' },
        { text: ';', color: '#64748b' },
      ],
      [
        { text: '  grid-template-columns', color: '#7dd3fc' },
        { text: ': ', color: '#64748b' },
        { text: 'repeat(2, minmax(0, 1fr))', color: '#34d399' },
        { text: ';', color: '#64748b' },
      ],
      [
        { text: '  align-items', color: '#7dd3fc' },
        { text: ': ', color: '#64748b' },
        { text: 'center', color: '#34d399' },
        { text: ';', color: '#64748b' },
      ],
      [
        { text: '  gap', color: '#7dd3fc' },
        { text: ': ', color: '#64748b' },
        { text: '2rem', color: '#34d399' },
        { text: ';', color: '#64748b' },
      ],
      [
        { text: '  accent-color', color: '#7dd3fc' },
        { text: ': ', color: '#64748b' },
        { text: '#2563eb', color: '#60a5fa' },
        { text: ';', color: '#64748b' },
      ],
      [
        { text: '}', color: '#64748b' },
      ],
      [],
      [
        { text: '.btn-primary:hover', color: '#93c5fd' },
        { text: ' {', color: '#64748b' },
      ],
      [
        { text: '  transform', color: '#7dd3fc' },
        { text: ': ', color: '#64748b' },
        { text: 'translateY(-2px)', color: '#34d399' },
        { text: ';', color: '#64748b' },
      ],
      [
        { text: '}', color: '#64748b' },
      ],
    ],
  },
  {
    id: 'app.js',
    lang: 'JavaScript',
    dotColor: '#facc15',
    lines: [
      [
        { text: 'const ', color: '#93c5fd' },
        { text: 'developer', color: '#e2e8f0' },
        { text: ' = {', color: '#64748b' },
      ],
      [
        { text: '  name', color: '#7dd3fc' },
        { text: ': ', color: '#64748b' },
        { text: '"Mahesh Mochi"', color: '#34d399' },
        { text: ',', color: '#64748b' },
      ],
      [
        { text: '  education', color: '#7dd3fc' },
        { text: ': ', color: '#64748b' },
        { text: '"B.Sc. IT @ HNGU"', color: '#34d399' },
        { text: ',', color: '#64748b' },
      ],
      [
        { text: '  stack', color: '#7dd3fc' },
        { text: ': [', color: '#64748b' },
        { text: '"React.js"', color: '#34d399' },
        { text: ', ', color: '#64748b' },
        { text: '"JS"', color: '#34d399' },
        { text: ', ', color: '#64748b' },
        { text: '"HTML5"', color: '#34d399' },
        { text: ', ', color: '#64748b' },
        { text: '"CSS3"', color: '#34d399' },
        { text: ']', color: '#64748b' },
      ],
      [
        { text: '};', color: '#64748b' },
      ],
      [],
      [
        { text: 'function ', color: '#93c5fd' },
        { text: 'buildExperience', color: '#38bdf8' },
        { text: '(dev) {', color: '#64748b' },
      ],
      [
        { text: '  return ', color: '#93c5fd' },
        { text: '`${dev.name} — Responsive Web Apps`', color: '#34d399' },
        { text: ';', color: '#64748b' },
      ],
      [
        { text: '}', color: '#64748b' },
      ],
      [],
      [
        { text: 'console', color: '#7dd3fc' },
        { text: '.log(', color: '#64748b' },
        { text: 'buildExperience', color: '#38bdf8' },
        { text: '(developer));', color: '#64748b' },
      ],
    ],
  },
];

function ScreenUI() {
  const [fileIndex, setFileIndex] = useState(0);
  const [visibleLines, setVisibleLines] = useState(12);

  useEffect(() => {
    const cycleTimer = setInterval(() => {
      setFileIndex((prev) => (prev + 1) % EDITOR_FILES.length);
    }, 5200);

    return () => clearInterval(cycleTimer);
  }, []);

  useEffect(() => {
    setVisibleLines(1);
    const total = EDITOR_FILES[fileIndex].lines.length;
    let current = 1;

    const lineTimer = setInterval(() => {
      current += 1;
      if (current <= total) {
        setVisibleLines(current);
      } else {
        clearInterval(lineTimer);
      }
    }, 85);

    return () => clearInterval(lineTimer);
  }, [fileIndex]);

  const activeFile = EDITOR_FILES[fileIndex];

  return (
    <div
      style={{
        width: '860px',
        height: '520px',
        background: '#131314',
        color: '#e8eaed',
        display: 'flex',
        flexDirection: 'column',
        fontFamily: '"JetBrains Mono", ui-monospace, monospace',
        userSelect: 'none',
        pointerEvents: 'none',
        position: 'relative',
      }}
    >
      {/* Top IDE Title Bar */}
      <div
        style={{
          height: '44px',
          background: '#111827',
          borderBottom: '1px solid rgba(148, 163, 184, 0.14)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 20px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#ef4444' }} />
          <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#f59e0b' }} />
          <span style={{ width: '11px', height: '11px', borderRadius: '50%', background: '#10b981' }} />
        </div>

        <div
          style={{
            fontSize: '14px',
            color: '#94a3b8',
            display: 'flex',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <span style={{ color: '#60a5fa', fontWeight: 600 }}>mahesh-portfolio</span>
          <span>/</span>
          <span style={{ color: '#e2e8f0' }}>{activeFile.id}</span>
        </div>

        <div
          style={{
            fontSize: '12px',
            color: '#60a5fa',
            background: 'rgba(37, 99, 235, 0.14)',
            border: '1px solid rgba(96, 165, 250, 0.25)',
            padding: '4px 10px',
            borderRadius: '9999px',
          }}
        >
          {activeFile.lang}
        </div>
      </div>

      {/* Main Editor Body */}
      <div style={{ flex: 1, display: 'flex', minHeight: 0 }}>
        {/* Mini Explorer Sidebar */}
        <div
          style={{
            width: '196px',
            background: '#0d1320',
            borderRight: '1px solid rgba(148, 163, 184, 0.12)',
            padding: '16px 12px',
            display: 'flex',
            flexDirection: 'column',
            gap: '6px',
          }}
        >
          <div
            style={{
              fontSize: '11px',
              letterSpacing: '0.12em',
              color: '#64748b',
              fontWeight: 700,
              marginBottom: '6px',
              paddingLeft: '8px',
            }}
          >
            EXPLORER
          </div>

          <div
            style={{
              fontSize: '13px',
              color: '#94a3b8',
              padding: '4px 8px',
              fontWeight: 600,
            }}
          >
            ▾ src
          </div>

          {EDITOR_FILES.map((file, idx) => {
            const isActive = idx === fileIndex;
            return (
              <div
                key={file.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                  padding: '8px 12px',
                  borderRadius: '8px',
                  fontSize: '14px',
                  background: isActive ? 'rgba(37, 99, 235, 0.16)' : 'transparent',
                  color: isActive ? '#f8fafc' : '#94a3b8',
                  borderLeft: isActive
                    ? '3px solid #3b82f6'
                    : '3px solid transparent',
                }}
              >
                <span
                  style={{
                    width: '8px',
                    height: '8px',
                    borderRadius: '50%',
                    background: file.dotColor,
                    flexShrink: 0,
                  }}
                />
                <span>{file.id}</span>
              </div>
            );
          })}
        </div>

        {/* Code Canvas */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0 }}>
          {/* File Tabs */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              background: '#0c111d',
              borderBottom: '1px solid rgba(148, 163, 184, 0.12)',
            }}
          >
            {EDITOR_FILES.map((file, idx) => {
              const isActive = idx === fileIndex;
              return (
                <div
                  key={file.id}
                  style={{
                    padding: '10px 18px',
                    fontSize: '13px',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    background: isActive ? '#090e18' : 'transparent',
                    color: isActive ? '#f8fafc' : '#64748b',
                    borderTop: isActive
                      ? '2px solid #3b82f6'
                      : '2px solid transparent',
                    borderRight: '1px solid rgba(148, 163, 184, 0.08)',
                  }}
                >
                  <span
                    style={{
                      width: '7px',
                      height: '7px',
                      borderRadius: '50%',
                      background: file.dotColor,
                    }}
                  />
                  <span>{file.id}</span>
                </div>
              );
            })}
          </div>

          {/* Code Lines */}
          <div
            style={{
              flex: 1,
              padding: '22px 24px',
              fontSize: '16.5px',
              lineHeight: '1.68',
              overflow: 'hidden',
              background:
                'radial-gradient(circle at 80% 20%, rgba(37, 99, 235, 0.08), transparent 55%)',
            }}
          >
            {activeFile.lines.slice(0, visibleLines).map((tokens, lineIdx) => (
              <div
                key={`${activeFile.id}-${lineIdx}`}
                style={{ display: 'flex', alignItems: 'center', minHeight: '28px' }}
              >
                <span
                  style={{
                    width: '34px',
                    color: '#475569',
                    fontSize: '14px',
                    textAlign: 'right',
                    marginRight: '18px',
                    flexShrink: 0,
                  }}
                >
                  {lineIdx + 1}
                </span>
                <span style={{ whiteSpace: 'pre' }}>
                  {tokens.map((tok, tokIdx) => (
                    <span key={tokIdx} style={{ color: tok.color }}>
                      {tok.text}
                    </span>
                  ))}
                  {lineIdx === visibleLines - 1 && (
                    <span
                      style={{
                        display: 'inline-block',
                        width: '9px',
                        height: '19px',
                        background: '#3b82f6',
                        verticalAlign: 'middle',
                        marginLeft: '4px',
                      }}
                    />
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Integrated Bottom Status Bar */}
      <div
        style={{
          height: '38px',
          background: '#111827',
          borderTop: '1px solid rgba(148, 163, 184, 0.14)',
          padding: '0 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '13px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#94a3b8' }}>
          <span
            style={{
              width: '8px',
              height: '8px',
              borderRadius: '50%',
              background: '#10b981',
            }}
          />
          <span>Vite dev server ready</span>
        </div>

        <div
          style={{
            color: '#93c5fd',
            background: 'rgba(37, 99, 235, 0.16)',
            border: '1px solid rgba(96, 165, 250, 0.3)',
            padding: '3px 12px',
            borderRadius: '9999px',
            fontSize: '12px',
          }}
        >
          Click laptop to open Terminal
        </div>
      </div>
    </div>
  );
}

interface KeycapData {
  x: number;
  z: number;
  w: number;
  d: number;
}

function KeyboardKeys({ keyColor }: { keyColor: string }) {
  const meshRef = useRef<THREE.InstancedMesh>(null);

  const keys = useMemo<KeycapData[]>(() => {
    const result: KeycapData[] = [];
    const keyDepth = 0.17;
    const gap = 0.032;

    const rowSpecs: { z: number; widths: number[] }[] = [
      // Function row
      {
        z: -0.78,
        widths: Array(14).fill(0.175),
      },
      // Number row
      {
        z: -0.57,
        widths: [...Array(13).fill(0.175), 0.31],
      },
      // QWERTY row
      {
        z: -0.36,
        widths: [0.27, ...Array(12).fill(0.175), 0.215],
      },
      // Home row
      {
        z: -0.15,
        widths: [0.33, ...Array(11).fill(0.175), 0.33],
      },
      // Bottom alpha row
      {
        z: 0.06,
        widths: [0.43, ...Array(10).fill(0.175), 0.43],
      },
      // Spacebar / modifiers row
      {
        z: 0.27,
        widths: [0.23, 0.23, 0.27, 1.12, 0.27, 0.23, 0.23],
      },
    ];

    rowSpecs.forEach((row) => {
      const totalWidth =
        row.widths.reduce((acc, w) => acc + w, 0) +
        gap * (row.widths.length - 1);
      let cursorX = -totalWidth / 2;

      row.widths.forEach((w) => {
        result.push({
          x: cursorX + w / 2,
          z: row.z,
          w,
          d: keyDepth,
        });
        cursorX += w + gap;
      });
    });

    return result;
  }, []);

  useEffect(() => {
    if (!meshRef.current) return;
    const dummy = new THREE.Object3D();

    keys.forEach((k, idx) => {
      dummy.position.set(k.x, 0.012, k.z);
      dummy.scale.set(k.w, 0.022, k.d);
      dummy.updateMatrix();
      meshRef.current!.setMatrixAt(idx, dummy.matrix);
    });

    meshRef.current.instanceMatrix.needsUpdate = true;
  }, [keys]);

  return (
    <instancedMesh ref={meshRef} args={[undefined, undefined, keys.length]}>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color={keyColor} roughness={0.7} metalness={0.15} />
    </instancedMesh>
  );
}

function LaptopModel({
  onClick,
  theme,
}: {
  onClick: () => void;
  theme: 'dark' | 'light';
}) {
  const group = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const viewportWidth = useThree((state) => state.viewport.width);

  const responsiveScale = useMemo(() => {
    return Math.min(1.06, Math.max(0.76, viewportWidth / 5.4));
  }, [viewportWidth]);

  const palette = useMemo(
    () =>
      theme === 'light'
        ? {
            chassis: '#dbe3ee',
            chassisTrim: '#b8c4d4',
            hinge: '#94a3b8',
            well: '#c4cfde',
            keys: '#1e293b',
            trackpad: '#cbd5e1',
            bezel: '#0f172a',
            grille: '#94a3b8',
          }
        : {
            chassis: '#2d2f34',
            chassisTrim: '#3c4043',
            hinge: '#18191d',
            well: '#1a1b1e',
            keys: '#111215',
            trackpad: '#24262b',
            bezel: '#0c0d10',
            grille: '#18191d',
          },
    [theme]
  );

  useFrame((state) => {
    const t = state.clock.getElapsedTime();

    if (group.current) {
      const targetRotX = 0.14 + state.pointer.y * 0.08;
      const targetRotY = -0.15 + state.pointer.x * 0.14;
      const floatY = -0.82 + Math.sin(t * 1.15) * 0.055;

      group.current.position.y = THREE.MathUtils.lerp(
        group.current.position.y,
        floatY,
        0.08
      );
      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        targetRotX,
        0.07
      );
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        targetRotY,
        0.07
      );
    }

    if (screenRef.current) {
      const mat = screenRef.current.material as THREE.MeshStandardMaterial;
      const targetEmissive = hovered ? 0.28 : 0.12;
      mat.emissiveIntensity = THREE.MathUtils.lerp(
        mat.emissiveIntensity,
        targetEmissive,
        0.08
      );
    }
  });

  return (
    <group
      ref={group}
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        setHovered(true);
        document.body.style.cursor = 'pointer';
      }}
      onPointerOut={() => {
        setHovered(false);
        document.body.style.cursor = 'auto';
      }}
      position={[0, -0.82, 0]}
      rotation={[0.14, -0.15, 0]}
      scale={[responsiveScale, responsiveScale, responsiveScale]}
    >
      {/* Aluminum Unibody Base */}
      <RoundedBox args={[3.9, 0.11, 2.5]} radius={0.045} smoothness={4} position={[0, -0.055, 0]}>
        <meshStandardMaterial color={palette.chassis} roughness={0.32} metalness={0.78} />
      </RoundedBox>

      {/* Front Thumb Notch */}
      <mesh position={[0, -0.008, 1.22]}>
        <boxGeometry args={[0.72, 0.024, 0.08]} />
        <meshStandardMaterial color={palette.chassisTrim} roughness={0.4} metalness={0.65} />
      </mesh>

      {/* Recessed Keyboard Well */}
      <RoundedBox args={[3.14, 0.015, 1.26]} radius={0.02} smoothness={2} position={[0, -0.002, -0.25]}>
        <meshStandardMaterial color={palette.well} roughness={0.65} metalness={0.25} />
      </RoundedBox>

      {/* Individual Staggered Keycaps */}
      <KeyboardKeys keyColor={palette.keys} />

      {/* Left & Right Speaker Grilles */}
      <mesh position={[-1.73, 0.002, -0.25]}>
        <boxGeometry args={[0.14, 0.008, 1.14]} />
        <meshStandardMaterial color={palette.grille} roughness={0.85} metalness={0.2} />
      </mesh>
      <mesh position={[1.73, 0.002, -0.25]}>
        <boxGeometry args={[0.14, 0.008, 1.14]} />
        <meshStandardMaterial color={palette.grille} roughness={0.85} metalness={0.2} />
      </mesh>

      {/* Precision Trackpad */}
      <RoundedBox args={[1.28, 0.012, 0.72]} radius={0.025} smoothness={3} position={[0, 0.001, 0.78]}>
        <meshStandardMaterial color={palette.trackpad} roughness={0.28} metalness={0.55} />
      </RoundedBox>

      {/* Hinge Barrel */}
      <mesh position={[0, 0.015, -1.22]}>
        <boxGeometry args={[2.55, 0.06, 0.09]} />
        <meshStandardMaterial color={palette.hinge} roughness={0.5} metalness={0.6} />
      </mesh>

      {/* Display Lid */}
      <group position={[0, 0.02, -1.23]} rotation={[-0.17, 0, 0]}>
        {/* Outer Aluminum Lid */}
        <RoundedBox args={[3.9, 2.48, 0.08]} radius={0.04} smoothness={4} position={[0, 1.24, 0]}>
          <meshStandardMaterial color={palette.chassis} roughness={0.32} metalness={0.78} />
        </RoundedBox>

        {/* Glossy Dark Display Bezel */}
        <RoundedBox args={[3.76, 2.34, 0.02]} radius={0.025} smoothness={3} position={[0, 1.24, 0.038]}>
          <meshStandardMaterial color={palette.bezel} roughness={0.2} metalness={0.3} />
        </RoundedBox>

        {/* Webcam Lens & Status Dot */}
        <mesh position={[0, 2.355, 0.05]}>
          <cylinderGeometry args={[0.022, 0.022, 0.006, 16]} />
          <meshStandardMaterial color="#1e293b" roughness={0.2} metalness={0.8} />
        </mesh>
        <mesh position={[0.05, 2.355, 0.05]}>
          <sphereGeometry args={[0.01, 10, 10]} />
          <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={1.2} />
        </mesh>

        {/* Active Screen */}
        <mesh ref={screenRef} position={[0, 1.22, 0.052]}>
          <planeGeometry args={[3.58, 2.16]} />
          <meshStandardMaterial
            color="#05080f"
            emissive="#2563eb"
            emissiveIntensity={0.12}
            toneMapped={false}
          />

          <Html
            transform
            distanceFactor={1.65}
            position={[0, 0, 0.008]}
            occlude="blending"
          >
            <div
              style={{
                width: '860px',
                height: '520px',
                borderRadius: '6px',
                overflow: 'hidden',
              }}
            >
              <ScreenUI />
            </div>
          </Html>
        </mesh>
      </group>
    </group>
  );
}

export default function FloatingLaptopContainer({
  onLaptopClick,
}: {
  onLaptopClick: () => void;
}) {
  const { theme } = useTheme();

  return (
    <div className="w-full h-full relative cursor-pointer group">
      <Canvas
        dpr={[1, 2]}
        camera={{ position: [0, 0.38, 6.7], fov: 42 }}
      >
        <ambientLight intensity={theme === 'light' ? 0.95 : 0.65} />
        <directionalLight
          position={[5, 8, 6]}
          intensity={theme === 'light' ? 1.15 : 0.95}
          color="#ffffff"
        />
        <pointLight
          position={[-5, 2, 4]}
          intensity={theme === 'light' ? 0.35 : 0.6}
          color="#60a5fa"
        />
        <pointLight
          position={[4, -3, -4]}
          intensity={0.3}
          color="#93c5fd"
        />

        <LaptopModel onClick={onLaptopClick} theme={theme} />

        <ContactShadows
          position={[0, -1.1, 0]}
          opacity={theme === 'light' ? 0.16 : 0.26}
          scale={7.2}
          blur={1.85}
          far={3}
          color={theme === 'light' ? '#475569' : '#020617'}
        />

        <Environment resolution={128}>
          <Lightformer
            form="rect"
            intensity={theme === 'light' ? 2.2 : 1.5}
            position={[0, 5, 4]}
            scale={[10, 4, 1]}
            rotation={[Math.PI / 3, 0, 0]}
            color="#ffffff"
          />
          <Lightformer
            form="rect"
            intensity={1.2}
            position={[-6, 1, 2]}
            scale={[4, 6, 1]}
            rotation={[0, Math.PI / 2, 0]}
            color="#60a5fa"
          />
          <Lightformer
            form="rect"
            intensity={0.9}
            position={[6, 2, 2]}
            scale={[4, 6, 1]}
            rotation={[0, -Math.PI / 2, 0]}
            color="#e2e8f0"
          />
        </Environment>
      </Canvas>
    </div>
  );
}
