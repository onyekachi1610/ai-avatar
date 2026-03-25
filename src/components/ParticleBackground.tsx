"use client";

import React, { useEffect, useRef } from 'react';

const ParticleGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: Particle[] = [];
    const spacing = 35; 
    const repulsionRadius = 150; 
    const focalLength = 300; 
    
    let mouse = { x: -1000, y: -1000 };
    let scrollVelocity = 0;
    
    const startTime = performance.now();
    const activeSectionRef = { current: 0 }; 

    class Particle {
      id: number;
      total: number;
      x: number;
      y: number;
      z: number;
      
      gridX: number;
      gridY: number;
      gridZ: number;

      globeX: number;
      globeY: number;
      globeZ: number;

      helixX: number;
      helixY: number;
      helixZ: number;

      torusX: number;
      torusY: number;
      torusZ: number;

      targetZ: number;
      density: number;
      opacity: number;
      targetOpacity: number;
      introFinished: boolean;

      constructor(x: number, y: number, id: number, total: number) {
        this.id = id;
        this.total = total;
        
        // 1. Flat Grid Matrix
        this.gridX = x;
        this.gridY = y;
        this.gridZ = 300; 
        
        // 2. Fibonacci Sphere (Globe)
        const phi = Math.acos(1 - 2 * (this.id + 0.5) / this.total);
        const theta = Math.PI * (1 + Math.sqrt(5)) * this.id;
        const radiusGlobe = 350;
        this.globeX = Math.cos(theta) * Math.sin(phi) * radiusGlobe;
        this.globeY = Math.cos(phi) * radiusGlobe;
        this.globeZ = 300 + Math.sin(theta) * Math.sin(phi) * radiusGlobe;

        // 3. DNA Helix (Double Strand)
        const strand = this.id % 2;
        const tHelix = (this.id / this.total) * Math.PI * 16; 
        const radiusHelix = 200;
        this.helixX = Math.cos(tHelix + strand * Math.PI) * radiusHelix;
        this.helixZ = 300 + Math.sin(tHelix + strand * Math.PI) * radiusHelix;
        this.helixY = (this.id / this.total) * 1600 - 800;

        // 4. Spring Torus
        const angle1 = (this.id / this.total) * Math.PI * 2 * 60; 
        const angle2 = (this.id / this.total) * Math.PI * 2; 
        const R = 300; 
        const r = 100; 
        this.torusX = (R + r * Math.cos(angle1)) * Math.cos(angle2);
        this.torusZ = 300 + (R + r * Math.cos(angle1)) * Math.sin(angle2);
        this.torusY = r * Math.sin(angle1);
        
        // Spawn natively in flat grid but completely invisible.
        this.x = this.gridX;
        this.y = this.gridY;
        this.z = this.gridZ; 
        
        this.opacity = 0;
        this.targetOpacity = 0.4; 
        this.targetZ = this.gridZ;
        this.density = (Math.random() * 40) + 1;
        this.introFinished = false;
      }

      update(elapsed: number) {
        this.y += scrollVelocity * 0.4; // Elastic shift applied before calculating origins entirely!
        
        const introDuration = 2500; // Single highly elegant wave ripple

        if (elapsed < introDuration) {
            const dist = Math.sqrt(this.gridX**2 + this.gridY**2);
            
            // Single ripple: sweeps from center outward exactly once over duration
            const waveSpeed = 800; // millisecond breadth of the wave
            const wavePhase = (elapsed / waveSpeed) * Math.PI - (dist * 0.005);
            
            if (wavePhase > 0 && wavePhase < Math.PI) {
               // Only while the single mathematical sine wave is structurally passing over the point
               const pulse = Math.sin(wavePhase);
               
               this.targetOpacity = 0.4 + pulse * 0.6; // Glows up to 1.0 peak
               const targetZ = 300 - (pulse * 200); // Warps aggressively up to Z=100 from 300
               
               this.z += (targetZ - this.z) * 0.15; 
               this.opacity += (this.targetOpacity - this.opacity) * 0.15;
            } else if (wavePhase >= Math.PI) {
               // Wave has passed, seamlessly fade into ambient background state
               this.z += (this.gridZ - this.z) * 0.1;
               this.opacity += (0.4 - this.opacity) * 0.1;
            } else {
               // Wave hasn't arrived structurally yet
               this.opacity = 0;
            }

            return; 
        }

        if (elapsed >= introDuration && !this.introFinished) {
            this.introFinished = true;
            // Snaps completely silently into normal interactivity without explosion
        }

        // Determine active background mathematical structure from user scroll position safely!
        let targetBaseX = this.gridX;
        let targetBaseY = this.gridY;
        let targetBaseZ = this.gridZ;
        
        const section = activeSectionRef.current;
        if (section === 1) {
            targetBaseX = this.globeX; targetBaseY = this.globeY; targetBaseZ = this.globeZ;
        } else if (section === 2) {
            targetBaseX = this.helixX; targetBaseY = this.helixY; targetBaseZ = this.helixZ;
        } else if (section === 3) {
            targetBaseX = this.torusX; targetBaseY = this.torusY; targetBaseZ = this.torusZ;
        }
        
        // Infuse organic ambient macroscopic rotation to 3D shapes solely
        if (section !== 0) {
            const rotSpeed = elapsed * 0.0005;
            const cosR = Math.cos(rotSpeed);
            const sinR = Math.sin(rotSpeed);
            
            // Y-Axis Spin globally dynamically applied
            const rx = targetBaseX * cosR - (targetBaseZ - 300) * sinR;
            const rz = targetBaseX * sinR + (targetBaseZ - 300) * cosR + 300;
            
            targetBaseX = rx;
            targetBaseZ = rz;
        }
        
        let repel = false;

        // Interactive Matrix Phase globally applied uniformly across ALL structural morphs dynamically!
        if (mouse.x !== -1000 && mouse.y !== -1000) {
            const scale = this.z > 5 ? (focalLength / this.z) : (focalLength / 5);
            const x2d = this.x * scale + canvas!.width / 2;
            const y2d = this.y * scale + canvas!.height / 2;
            
            const dxCenter = x2d - mouse.x;
            const dyCenter = y2d - mouse.y;
            const distance = Math.sqrt(dxCenter * dxCenter + dyCenter * dyCenter);
            
            if (distance < repulsionRadius) {
                repel = true;
                const forceDirectionX = dxCenter / distance;
                const forceDirectionY = dyCenter / distance;
                const force = (repulsionRadius - distance) / repulsionRadius;
                
                this.x -= forceDirectionX * force * this.density * 0.5;
                this.y -= forceDirectionY * force * this.density * 0.5;
                
                this.targetZ = 600; 
                this.targetOpacity = 0.05; 
            } else {
                this.targetZ = targetBaseZ;
                this.targetOpacity = 0.4;
            }
        } else {
            this.targetZ = targetBaseZ;
            this.targetOpacity = 0.4;
        }

        // Return uniformly to the specifically assigned mathematically morphed target geometry
        if (!repel) {
            this.x += (targetBaseX - this.x) * 0.08;
            this.y += (targetBaseY - this.y) * 0.08;
        }
        
        this.z += (this.targetZ - this.z) * 0.1;
        this.opacity += (this.targetOpacity - this.opacity) * 0.1;
      }

      draw() {
        if (!ctx) return;
        const scale = this.z > 5 ? (focalLength / this.z) : (focalLength / 5);
        const x2d = this.x * scale + canvas!.width / 2;
        const y2d = this.y * scale + canvas!.height / 2;
        
        // Permanent fully organic dot sizing directly scaling accurately against the mathematical Z depth!
        // The closer a dot flies to your eyes (during pulse or morphs), the exponentially larger it biologically balloons automatically!
        const renderSize = Math.max(0.5, 1.5 * scale);
        
        if (this.opacity <= 0.01 || x2d < -200 || x2d > canvas!.width + 200 || y2d < -200 || y2d > canvas!.height + 200) return;

        ctx.fillStyle = `rgba(57, 255, 20, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(x2d, y2d, renderSize, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
      }
    }

    const init = () => {
      particles = [];
      const cols = Math.floor(canvas.width / spacing) + 6;
      const rows = Math.floor(canvas.height / spacing) + 6;
      const totalElements = cols * rows; 
      
      const offsetX = (cols * spacing) / 2;
      const offsetY = (rows * spacing) / 2;

      let id = 0;
      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          particles.push(new Particle(i * spacing - offsetX, j * spacing - offsetY, id, totalElements));
          id++;
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      scrollVelocity *= 0.85;
      
      const elapsed = performance.now() - startTime;

      for (let i = 0; i < particles.length; i++) {
        particles[i].update(elapsed);
        particles[i].draw();
      }
      requestAnimationFrame(animate);
    };

    const handleResize = () => {
      if (!canvas) return;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      init();
    };

    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentScrollY = window.scrollY;
          
          // Continuously accurately index exactly which shape to dynamically morph the background galaxy into!
          activeSectionRef.current = Math.floor(currentScrollY / 700) % 4;
          
          scrollVelocity += (currentScrollY - lastScrollY);
          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleMouseMove = (event: MouseEvent) => {
      mouse.x = event.clientX;
      mouse.y = event.clientY;
    };
    
    const handleMouseOut = () => {
      mouse.x = -1000;
      mouse.y = -1000;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseout', handleMouseOut);

    handleResize();
    animate();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseout', handleMouseOut);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};

export default ParticleGrid;
