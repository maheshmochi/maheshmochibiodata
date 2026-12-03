import { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Html, ContactShadows, Environment } from '@react-three/drei';
import * as THREE from 'three';

function syntaxHighlight(code: string) {
  return code
    .replace(/const|let|var|function/g, '<span style="color: #93c5fd">$&</span>')
    .replace(/".*?"/g, '<span style="color: #34d399">$&</span>')
    .replace(
      /developer|name|role|passion|goal|skills|education|focus|status|mode|theme|journey/g,
      '<span style="color: #cbd5e1">$&</span>'
    )
    .replace(/\{|\}|\:|\[|\]/g, '<span style="color: #64748b">$&</span>');
}

function ScreenUI() {
  const [text, setText] = useState('');
  const [viewIndex, setViewIndex] = useState(0);

  const codeString = `const developer = {
  name: "Mahesh Mochi",
  role: "Frontend Developer",
  passion: "React.js & JavaScript",
  education: "B.Sc. IT @ HNGU",
  goal: "Build useful web experiences",
  skills: ["React", "JavaScript", "HTML", "CSS"]
};

// Initialize Mahesh's portfolio...
system.boot({
  mode: "production",
  theme: "slate-dark",
  journey: "learning & building",
  status: "ready"
});`;

  const terminalString = `guest@mahesh-os:~$ whoami
Mahesh Mochi

guest@mahesh-os:~$ role
Frontend Developer

guest@mahesh-os:~$ skills
React.js, JavaScript, HTML5, CSS3, PHP, MySQL

guest@mahesh-os:~$ education
B.Sc. IT @ HNGU | 2027

guest@mahesh-os:~$ status
Learning. Building. Improving.`;

  useEffect(() => {
    const interval = setInterval(() => {
      setViewIndex((prev) => (prev === 0 ? 1 : 0));
      setText('');
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const targetString = viewIndex === 0 ? codeString : terminalString;
    let i = 0;

    const typeInterval = setInterval(
      () => {
        if (i <= targetString.length) {
          setText(targetString.substring(0, i));
          i++;
        } else {
          clearInterval(typeInterval);
        }
      },
      viewIndex === 0 ? 15 : 25
    );

    return () => clearInterval(typeInterval);
  }, [viewIndex]);

  return (
    <div className="w-full h-full bg-[#0b0f17] text-[#cbd5e1] p-8 font-mono text-xl md:text-2xl border-4 border-[#1e293b] flex flex-col relative select-none">
      <div className="absolute top-0 left-0 right-0 h-12 bg-[#131a26] border-b border-[#1e293b] flex items-center px-6 gap-3">
        <div className="w-3.5 h-3.5 rounded-full bg-slate-600" />
        <div className="w-3.5 h-3.5 rounded-full bg-slate-600" />
        <div className="w-3.5 h-3.5 rounded-full bg-slate-600" />

        <div className="ml-4 text-base text-[#94a3b8]">
          {viewIndex === 0 ? 'mahesh.ts - VS Code' : 'mahesh-os - Terminal'}
        </div>
      </div>

      <div className="mt-12 flex-1 overflow-hidden whitespace-pre-wrap leading-relaxed">
        {viewIndex === 0 ? (
          <span
            dangerouslySetInnerHTML={{
              __html: syntaxHighlight(text),
            }}
          />
        ) : (
          <span className="text-[#cbd5e1]">{text}</span>
        )}

        <span className="inline-block w-3 h-7 bg-[#2563eb] align-middle ml-1 translate-y-[2px]" />
      </div>

      <div className="absolute bottom-6 right-6 bg-[#131a26] text-[#e2e8f0] border border-[#334155] px-5 py-2.5 rounded-lg text-base flex items-center gap-2">
        Click to Open Interactive Terminal
      </div>
    </div>
  );
}

function LaptopModel({ onClick }: { onClick: () => void }) {
  const group = useRef<THREE.Group>(null);
  const screenRef = useRef<THREE.Mesh>(null);
  const [hovered, setHovered] = useState(false);

  useFrame((state) => {
    if (group.current) {
      const targetX = state.pointer.y * 0.1 + 0.08;
      const targetY = state.pointer.x * 0.18;

      group.current.rotation.x = THREE.MathUtils.lerp(
        group.current.rotation.x,
        targetX,
        0.08
      );
      group.current.rotation.y = THREE.MathUtils.lerp(
        group.current.rotation.y,
        targetY,
        0.08
      );
    }

    if (screenRef.current) {
      const targetEmissive = hovered ? 0.35 : 0.15;
      (
        screenRef.current.material as THREE.MeshStandardMaterial
      ).emissiveIntensity = THREE.MathUtils.lerp(
        (screenRef.current.material as THREE.MeshStandardMaterial)
          .emissiveIntensity,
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
      scale={[1.18, 1.18, 1.18]}
      rotation={[0.08, 0, 0]}
    >
      <mesh position={[0, -0.1, 0]}>
        <boxGeometry args={[4.2, 0.15, 3]} />
        <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.75} />
      </mesh>

      <mesh position={[0, 0.01, 0.2]}>
        <boxGeometry args={[3.8, 0.05, 1.8]} />
        <meshStandardMaterial color="#0f172a" roughness={0.85} />
      </mesh>

      <mesh position={[0, 0.01, 1.25]}>
        <boxGeometry args={[1.2, 0.06, 0.8]} />
        <meshStandardMaterial color="#334155" roughness={0.5} />
      </mesh>

      <group position={[0, 0, -1.4]} rotation={[-0.14, 0, 0]}>
        <mesh position={[0, 1.45, 0]}>
          <boxGeometry args={[4.2, 2.9, 0.1]} />
          <meshStandardMaterial color="#1e293b" roughness={0.35} metalness={0.75} />
        </mesh>

        <mesh ref={screenRef} position={[0, 1.45, 0.06]}>
          <planeGeometry args={[4, 2.7]} />
          <meshStandardMaterial
            color="#000"
            emissive="#1e293b"
            emissiveIntensity={0.15}
            toneMapped={false}
          />

          <Html
            transform
            distanceFactor={1.1}
            position={[0, 0, 0.01]}
            rotation-x={0}
            occlude="blending"
          >
            <div
              style={{
                width: '900px',
                height: '600px',
                borderRadius: '4px',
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
  return (
    <div className="w-full h-full relative cursor-pointer group">
      <Canvas camera={{ position: [0, 0, 7], fov: 45 }}>
        <ambientLight intensity={0.7} />
        <spotLight
          position={[10, 10, 10]}
          angle={0.2}
          penumbra={1}
          intensity={1}
          castShadow
        />
        <pointLight position={[-10, -10, -10]} intensity={0.35} color="#cbd5e1" />

        <LaptopModel onClick={onLaptopClick} />

        <ContactShadows
          position={[0, -2.3, 0]}
          opacity={0.35}
          scale={11}
          blur={2.4}
          far={4}
          color="#020617"
        />

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}
