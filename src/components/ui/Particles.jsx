import { useEffect, useRef } from 'react';

const Particles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    // Set canvas size
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    // Create particles
    const particles = [];
    const particleCount = 80; // Increased for more density

    // Create gradient colors
    const colors = [
      'rgba(255, 107, 53, 0.6)', // Orange
      'rgba(255, 166, 46, 0.5)', // Yellow
      'rgba(255, 51, 102, 0.4)', // Pink
      'rgba(102, 126, 234, 0.3)', // Blue
      'rgba(255, 255, 255, 0.2)', // White
    ];

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 4 + 1, // Slightly larger particles
        speedX: Math.random() * 0.8 - 0.4,
        speedY: Math.random() * 0.8 - 0.4,
        color: colors[Math.floor(Math.random() * colors.length)],
        orbitRadius: Math.random() * 50 + 20,
        angle: Math.random() * Math.PI * 2,
        angularSpeed: Math.random() * 0.02 - 0.01,
        type: Math.random() > 0.7 ? 'orbit' : 'float' // 30% orbiting particles
      });
    }

    // Mouse interaction
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;
    
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouseX = e.clientX - rect.left;
      mouseY = e.clientY - rect.top;
    };

    canvas.addEventListener('mousemove', handleMouseMove);

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach(particle => {
        // Different movement patterns
        if (particle.type === 'orbit') {
          particle.angle += particle.angularSpeed;
          particle.x = mouseX + Math.cos(particle.angle) * particle.orbitRadius;
          particle.y = mouseY + Math.sin(particle.angle) * particle.orbitRadius;
        } else {
          particle.x += particle.speedX;
          particle.y += particle.speedY;
        }

        // Boundary check with bounce
        if (particle.x > canvas.width || particle.x < 0) {
          particle.speedX = -particle.speedX;
        }
        if (particle.y > canvas.height || particle.y < 0) {
          particle.speedY = -particle.speedY;
        }

        // Draw particle with glow effect
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        
        // Create gradient for particle
        const gradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 2
        );
        gradient.addColorStop(0, particle.color);
        gradient.addColorStop(1, 'transparent');
        
        ctx.fillStyle = gradient;
        ctx.fill();

        // Draw connecting lines between close particles
        particles.forEach(otherParticle => {
          const dx = particle.x - otherParticle.x;
          const dy = particle.y - otherParticle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(255, 107, 53, ${0.2 * (1 - distance/100)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(otherParticle.x, otherParticle.y);
            ctx.stroke();
          }
        });
      });

      // Draw center glow where mouse is
      const centerGradient = ctx.createRadialGradient(
        mouseX, mouseY, 0,
        mouseX, mouseY, 100
      );
      centerGradient.addColorStop(0, 'rgba(255, 107, 53, 0.2)');
      centerGradient.addColorStop(1, 'transparent');
      
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, 100, 0, Math.PI * 2);
      ctx.fillStyle = centerGradient;
      ctx.fill();

      requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };

    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
      canvas.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="position-absolute top-0 left-0 w-100 h-100"
      style={{ 
        pointerEvents: 'none', 
        zIndex: 1,
        opacity: 0.7
      }}
    />
  );
};

export default Particles;