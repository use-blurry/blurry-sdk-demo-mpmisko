import { useEffect, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GaussianSplat, SplatProvider } from '@useblurry/sdk/react';

const CAMERA_UPDATE_PRIORITY = -1;

function OrbitCamera(): null {
  const camera = useThree((state) => state.camera);
  const renderer = useThree((state) => state.gl);
  const controls = useRef<OrbitControls | null>(null);

  useEffect(() => {
    const orbit = new OrbitControls(camera, renderer.domElement);
    orbit.target.set(2, 2, 0);
    orbit.enableDamping = true;
    orbit.update();
    controls.current = orbit;
    return () => {
      controls.current = null;
      orbit.dispose();
    };
  }, [camera, renderer]);

  useFrame(() => controls.current?.update(), CAMERA_UPDATE_PRIORITY);
  return null;
}

export function App() {
  return (
    <Canvas
      style={{ height: '100vh' }}
      camera={{ position: [2, 2, 4], fov: 75, rotation: [0, 0, 0] }}
      fallback={<p>This app requires a browser with WebGL2 enabled.</p>}
    >
      <OrbitCamera />
      <ambientLight intensity={1} />
      <directionalLight position={[3, 5, 4]} intensity={2} />
      <mesh position={[1.1, 2, 1]} rotation={[0.25, 0.4, 0]}>
        <boxGeometry args={[0.6, 0.6, 0.6]} />
        <meshStandardMaterial color="#ff7a59" roughness={0.45} />
      </mesh>
      <mesh position={[2.9, 2, 0.5]}>
        <sphereGeometry args={[0.4, 32, 16]} />
        <meshStandardMaterial color="#59c7d5" roughness={0.45} />
      </mesh>
      <SplatProvider>
        <GaussianSplat
          source={{
            kind: 'blurry',
            placeId: 'h8oatg1xurke9ifl6yik99io',
            modelId: 'b7r11yeeky4vg5fb3yzrbev2',
          }}
          rotation={[-Math.PI / 2, 0, 0]}
        />
      </SplatProvider>
    </Canvas>
  );
}
