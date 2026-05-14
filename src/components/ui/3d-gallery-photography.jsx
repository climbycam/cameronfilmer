import { useRef, useMemo, useCallback, useState, useEffect, Suspense } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

const DEFAULT_DEPTH_RANGE = 50;
const MAX_HORIZONTAL_OFFSET = 8;
const MAX_VERTICAL_OFFSET = 8;

// Load textures manually to avoid r3f suspense/prop issues
function useManualTextures(urls) {
  const [textures, setTextures] = useState([]);
  useEffect(() => {
    const loader = new THREE.TextureLoader();
    const loaded = [];
    let count = 0;
    urls.forEach((url, i) => {
      loader.load(url, (tex) => {
        loaded[i] = tex;
        count++;
        if (count === urls.length) setTextures([...loaded]);
      });
    });
    return () => {
      loaded.forEach((t) => t?.dispose());
    };
  }, [urls.join(',')]);
  return textures;
}

function GalleryScene({ images, speed = 1, visibleCount = 8 }) {
  const groupRef = useRef();
  const scrollVelocityRef = useRef(0);
  const autoPlayRef = useRef(true);
  const lastInteraction = useRef(Date.now());
  const meshRefs = useRef([]);
  const materialsRef = useRef([]);

  const normalizedImages = useMemo(
    () => images.map((img) => (typeof img === 'string' ? { src: img, alt: '' } : img)),
    [images]
  );

  const urls = useMemo(() => normalizedImages.map((img) => img.src), [normalizedImages]);
  const textures = useManualTextures(urls);

  const spatialPositions = useMemo(() => {
    return Array.from({ length: visibleCount }, (_, i) => {
      const ha = (i * 2.618) % (Math.PI * 2);
      const va = (i * 1.618 + Math.PI / 3) % (Math.PI * 2);
      const hr = (i % 3) * 1.2;
      const vr = ((i + 1) % 4) * 0.8;
      return {
        x: (Math.sin(ha) * hr * MAX_HORIZONTAL_OFFSET) / 3,
        y: (Math.cos(va) * vr * MAX_VERTICAL_OFFSET) / 4,
      };
    });
  }, [visibleCount]);

  const totalImages = normalizedImages.length;
  const depthRange = DEFAULT_DEPTH_RANGE;

  const planesData = useRef(
    Array.from({ length: visibleCount }, (_, i) => ({
      index: i,
      z: ((depthRange / Math.max(visibleCount, 1)) * i) % depthRange,
      imageIndex: totalImages > 0 ? i % totalImages : 0,
      x: spatialPositions[i]?.x ?? 0,
      y: spatialPositions[i]?.y ?? 0,
    }))
  );

  // Create meshes imperatively
  const scene = useThree((s) => s.scene);
  useEffect(() => {
    const meshes = [];
    const mats = [];
    planesData.current.forEach((plane, i) => {
      const mat = new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 1,
        side: THREE.DoubleSide,
      });
      mats.push(mat);
      const geo = new THREE.PlaneGeometry(2, 2);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(plane.x, plane.y, plane.z - depthRange / 2);
      scene.add(mesh);
      meshes.push(mesh);
    });
    meshRefs.current = meshes;
    materialsRef.current = mats;
    return () => {
      meshes.forEach((m) => {
        scene.remove(m);
        m.geometry.dispose();
      });
      mats.forEach((m) => m.dispose());
    };
  }, [scene, visibleCount]);

  // Update textures when loaded
  useEffect(() => {
    if (textures.length === 0) return;
    planesData.current.forEach((plane, i) => {
      const mat = materialsRef.current[i];
      const mesh = meshRefs.current[i];
      const tex = textures[plane.imageIndex];
      if (mat && tex) {
        mat.map = tex;
        mat.needsUpdate = true;
        // Fix aspect ratio
        if (tex.image) {
          const aspect = tex.image.width / tex.image.height;
          mesh.scale.set(aspect > 1 ? aspect : 1, aspect > 1 ? 1 : 1 / aspect, 1);
        }
      }
    });
  }, [textures]);

  const handleWheel = useCallback((event) => {
    event.preventDefault();
    scrollVelocityRef.current += event.deltaY * 0.01 * speed;
    autoPlayRef.current = false;
    lastInteraction.current = Date.now();
  }, [speed]);

  useEffect(() => {
    const canvas = document.querySelector('canvas');
    if (canvas) {
      canvas.addEventListener('wheel', handleWheel, { passive: false });
      return () => canvas.removeEventListener('wheel', handleWheel);
    }
  }, [handleWheel]);

  useEffect(() => {
    const interval = setInterval(() => {
      if (Date.now() - lastInteraction.current > 3000) autoPlayRef.current = true;
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useFrame((_, delta) => {
    if (autoPlayRef.current) scrollVelocityRef.current += 0.3 * delta;
    scrollVelocityRef.current *= 0.95;

    const totalRange = depthRange;
    const imageAdvance = totalImages > 0 ? visibleCount % totalImages || totalImages : 0;

    planesData.current.forEach((plane, i) => {
      let newZ = plane.z + scrollVelocityRef.current * delta * 10;
      let wrapsForward = 0;
      let wrapsBackward = 0;

      if (newZ >= totalRange) {
        wrapsForward = Math.floor(newZ / totalRange);
        newZ -= totalRange * wrapsForward;
      } else if (newZ < 0) {
        wrapsBackward = Math.ceil(-newZ / totalRange);
        newZ += totalRange * wrapsBackward;
      }

      if (wrapsForward > 0 && imageAdvance > 0 && totalImages > 0) {
        plane.imageIndex = (plane.imageIndex + wrapsForward * imageAdvance) % totalImages;
        const mat = materialsRef.current[i];
        const mesh = meshRefs.current[i];
        const tex = textures[plane.imageIndex];
        if (mat && tex) {
          mat.map = tex;
          mat.needsUpdate = true;
          if (tex.image) {
            const aspect = tex.image.width / tex.image.height;
            mesh.scale.set(aspect > 1 ? aspect : 1, aspect > 1 ? 1 : 1 / aspect, 1);
          }
        }
      }
      if (wrapsBackward > 0 && imageAdvance > 0 && totalImages > 0) {
        const step = plane.imageIndex - wrapsBackward * imageAdvance;
        plane.imageIndex = ((step % totalImages) + totalImages) % totalImages;
        const mat = materialsRef.current[i];
        const mesh = meshRefs.current[i];
        const tex = textures[plane.imageIndex];
        if (mat && tex) {
          mat.map = tex;
          mat.needsUpdate = true;
          if (tex.image) {
            const aspect = tex.image.width / tex.image.height;
            mesh.scale.set(aspect > 1 ? aspect : 1, aspect > 1 ? 1 : 1 / aspect, 1);
          }
        }
      }

      plane.z = ((newZ % totalRange) + totalRange) % totalRange;
      plane.x = spatialPositions[i]?.x ?? 0;
      plane.y = spatialPositions[i]?.y ?? 0;

      const mesh = meshRefs.current[i];
      const mat = materialsRef.current[i];
      if (mesh) mesh.position.set(plane.x, plane.y, plane.z - totalRange / 2);

      // Fade
      const normalizedPosition = plane.z / totalRange;
      let opacity = 1;
      if (normalizedPosition < 0.05) opacity = 0;
      else if (normalizedPosition < 0.25) opacity = (normalizedPosition - 0.05) / 0.2;
      else if (normalizedPosition > 0.43) opacity = 0;
      else if (normalizedPosition > 0.4) opacity = 1 - (normalizedPosition - 0.4) / 0.03;
      if (mat) mat.opacity = Math.max(0, Math.min(1, opacity));
    });
  });

  return null;
}

function FallbackGallery({ images }) {
  const normalizedImages = useMemo(
    () => images.map((img) => (typeof img === 'string' ? { src: img, alt: '' } : img)),
    [images]
  );
  return (
    <div className="flex flex-wrap gap-2 p-4 justify-center">
      {normalizedImages.map((img, i) => (
        <img key={i} src={img.src} alt={img.alt} className="h-32 w-auto object-cover rounded" />
      ))}
    </div>
  );
}

export default function InfiniteGallery({
  images,
  className = 'h-96 w-full',
  style,
  speed,
  visibleCount,
}) {
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    try {
      const canvas = document.createElement('canvas');
      const gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
      if (!gl) setWebglSupported(false);
    } catch (e) {
      setWebglSupported(false);
    }
  }, []);

  if (!webglSupported) {
    return (
      <div className={className} style={style}>
        <FallbackGallery images={images} />
      </div>
    );
  }

  return (
    <div className={className} style={style}>
      <Canvas camera={{ position: [0, 0, 0], fov: 55 }} gl={{ antialias: true, alpha: true }}>
        <GalleryScene
          images={images}
          speed={speed}
          visibleCount={visibleCount}
        />
      </Canvas>
    </div>
  );
}