import React from 'react';
import Particles from '../reactbits/Particles';

const ParticlesBg = () => {
  return (
    <div className="fixed inset-0 w-full h-full z-0 pointer-events-none">
      <Particles
        particleColors={['#ffffff', '#ffffff']}
        particleCount={200}
        particleSpread={10}
        speed={0.1}
        particleBaseSize={100}
        moveParticlesOnHover={true}
        alphaParticles={false}
        disableRotation={false}
        className="w-full h-full"
      />
    </div>
  );
};

export default ParticlesBg;
