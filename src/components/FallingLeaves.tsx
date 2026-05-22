import React, { useMemo } from 'react';
import { motion } from 'motion/react';
import { Leaf } from 'lucide-react';

interface LeafItem {
  id: number;
  x: number;
  delay: number;
  duration: number;
  size: number;
  rotation: number;
  opacity: number;
}

const FallingLeaves: React.FC = () => {
  const leaves = useMemo(() => {
    return Array.from({ length: 25 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100, // percentage
      delay: Math.random() * 20,
      duration: 15 + Math.random() * 25,
      size: 12 + Math.random() * 28,
      rotation: Math.random() * 360,
      opacity: 0.05 + Math.random() * 0.15,
      color: i % 3 === 0 ? 'text-amber/20' : i % 2 === 0 ? 'text-caramel/20' : 'text-warm-glow/20'
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {leaves.map((leaf) => (
        <motion.div
          key={leaf.id}
          initial={{ 
            y: -100, 
            x: `${leaf.x}%`, 
            rotate: leaf.rotation, 
            opacity: 0 
          }}
          animate={{ 
            y: '110vh',
            x: [
              `${leaf.x}%`, 
              `${leaf.x + (Math.random() * 15 + 5)}%`, 
              `${leaf.x - (Math.random() * 15 + 5)}%`, 
              `${leaf.x}%`
            ],
            rotate: [leaf.rotation, leaf.rotation + 180, leaf.rotation + 360, leaf.rotation + 540],
            rotateY: [0, 180, 0, 180],
            rotateX: [0, 20, -20, 0],
            scale: [1, 1.05, 0.95, 1],
            opacity: [0, leaf.opacity, leaf.opacity, 0],
          }}
          transition={{
            duration: leaf.duration,
            repeat: Infinity,
            delay: leaf.delay,
            ease: "easeInOut",
          }}
          className={`absolute ${leaf.color}`}
        >
          <Leaf size={leaf.size} fill="currentColor" />
        </motion.div>
      ))}
    </div>
  );
};

export default FallingLeaves;
