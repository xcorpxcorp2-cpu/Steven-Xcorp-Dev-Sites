import React, { useEffect, useRef } from 'react';

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  maxSize: number;
  growthRate: number;
  alpha: number;
  decay: number;
  rotation: number;
  vRot: number;
  colorR: number;
  colorG: number;
  colorB: number;
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  color: string;
}

interface RippleRing {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  lineWidth: number;
}

export const RedSmokeBackground: React.FC = () => {
  const bgCanvasRef = useRef<HTMLCanvasElement | null>(null);
  const fgCanvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const bgCanvas = bgCanvasRef.current;
    const fgCanvas = fgCanvasRef.current;
    if (!bgCanvas || !fgCanvas) return;

    const bgCtx = bgCanvas.getContext('2d');
    const fgCtx = fgCanvas.getContext('2d');
    if (!bgCtx || !fgCtx) return;

    let animationFrameId: number;
    let width = 0;
    let height = 0;

    const handleResize = () => {
      // Use standard 1x scale or capped DPR for ultra performance
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;

      [bgCanvas, fgCanvas].forEach((canvas) => {
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;
      });

      bgCtx.scale(dpr, dpr);
      fgCtx.scale(dpr, dpr);
    };

    handleResize();
    window.addEventListener('resize', handleResize);

    // Ultra-responsive fast lerp physics
    const mouse = {
      x: width / 2,
      y: height / 2,
      targetX: width / 2,
      targetY: height / 2,
      speed: 0,
      active: false
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.targetX = e.clientX;
      mouse.targetY = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    // Strict performance caps for active particles
    const MAX_SMOKE = 24;
    const MAX_SPARKS = 25;
    const smokeParticles: SmokeParticle[] = [];
    const sparkParticles: SparkParticle[] = [];
    const rippleRings: RippleRing[] = [];

    // Click burst handler (light & crisp)
    const handleClick = (e: MouseEvent) => {
      const clickX = e.clientX;
      const clickY = e.clientY;

      rippleRings.push({
        x: clickX,
        y: clickY,
        radius: 8,
        maxRadius: 90,
        alpha: 0.8,
        lineWidth: 2.0
      });

      const sparkColors = ['rgba(244, 63, 94, ', 'rgba(251, 113, 133, ', 'rgba(245, 158, 11, '];
      for (let i = 0; i < 14; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1.5 + Math.random() * 3.5;
        const color = sparkColors[Math.floor(Math.random() * sparkColors.length)];
        const size = 1.2 + Math.random() * 2.2;

        sparkParticles.push({
          x: clickX,
          y: clickY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          size,
          alpha: 0.9,
          decay: 0.022 + Math.random() * 0.02,
          color
        });
      }
    };

    window.addEventListener('click', handleClick);

    // Sleek Vector Ribbon (14 points for maximum fluidity)
    const ribbonLength = 14;
    const ribbonPoints: Array<{ x: number; y: number }> = [];
    for (let i = 0; i < ribbonLength; i++) {
      ribbonPoints.push({ x: width / 2, y: height / 2 });
    }

    // Ambient background drifting clouds (6 subtle clouds)
    const cloudCount = 6;
    const clouds: Array<{
      x: number;
      y: number;
      radius: number;
      speedX: number;
      speedY: number;
      pulseSpeed: number;
      baseAlpha: number;
      phase: number;
    }> = [];

    for (let i = 0; i < cloudCount; i++) {
      clouds.push({
        x: Math.random() * width,
        y: Math.random() * height,
        radius: 200 + Math.random() * 200,
        speedX: (Math.random() - 0.5) * 0.2,
        speedY: (Math.random() - 0.5) * 0.15,
        pulseSpeed: 0.0004 + Math.random() * 0.0006,
        baseAlpha: 0.06 + Math.random() * 0.06,
        phase: Math.random() * Math.PI * 2,
      });
    }

    let frameCount = 0;

    // Lightweight Cursor Smoke Emitter
    const spawnCursorSmoke = (x: number, y: number, mouseSpeed: number) => {
      if (smokeParticles.length >= MAX_SMOKE) return;

      const initialSize = 12 + Math.random() * 14 + Math.min(8, mouseSpeed * 0.2);
      const colorType = Math.random();
      let r = 225, g = 29, b = 72;
      if (colorType > 0.6) {
        r = 244; g = 63; b = 94;
      } else if (colorType < 0.3) {
        r = 159; g = 18; b = 57;
      }

      smokeParticles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.3 - Math.random() * 0.4,
        size: initialSize,
        maxSize: initialSize * 2.2,
        growthRate: 0.35 + Math.random() * 0.4,
        alpha: 0.22,
        decay: 0.012 + Math.random() * 0.01, // Faster fade = lighter feel
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.02,
        colorR: r,
        colorG: g,
        colorB: b
      });
    };

    // Lightweight Spark Emitter
    const spawnCursorSparks = (x: number, y: number) => {
      if (sparkParticles.length >= MAX_SPARKS) return;

      const sparkColors = ['rgba(244, 63, 94, ', 'rgba(251, 113, 133, ', 'rgba(245, 158, 11, '];
      const angle = Math.random() * Math.PI * 2;
      const speed = 0.8 + Math.random() * 1.8;
      const color = sparkColors[Math.floor(Math.random() * sparkColors.length)];

      sparkParticles.push({
        x: x + (Math.random() - 0.5) * 6,
        y: y + (Math.random() - 0.5) * 6,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.3,
        size: 1.0 + Math.random() * 1.8,
        alpha: 0.85,
        decay: 0.025 + Math.random() * 0.02,
        color
      });
    };

    const render = (time: number) => {
      frameCount++;
      bgCtx.clearRect(0, 0, width, height);
      fgCtx.clearRect(0, 0, width, height);

      // Deep Dark Burgundy Background
      bgCtx.fillStyle = '#070204';
      bgCtx.fillRect(0, 0, width, height);

      // Fast, ultra-responsive Lerp (0.35 = zero lag feel)
      const dx = mouse.targetX - mouse.x;
      const dy = mouse.targetY - mouse.y;
      mouse.x += dx * 0.38;
      mouse.y += dy * 0.38;
      mouse.speed = Math.sqrt(dx * dx + dy * dy);

      // 1. Ambient Background Drifting Clouds
      bgCtx.save();
      bgCtx.globalCompositeOperation = 'screen';

      clouds.forEach((cloud) => {
        cloud.x += cloud.speedX;
        cloud.y += cloud.speedY;

        if (cloud.x < -cloud.radius) cloud.x = width + cloud.radius;
        if (cloud.x > width + cloud.radius) cloud.x = -cloud.radius;
        if (cloud.y < -cloud.radius) cloud.y = height + cloud.radius;
        if (cloud.y > height + cloud.radius) cloud.y = -cloud.radius;

        const pulse = Math.sin(time * cloud.pulseSpeed + cloud.phase);
        const currentRadius = cloud.radius + pulse * 20;
        const currentAlpha = Math.max(0.02, cloud.baseAlpha + pulse * 0.02);

        const gradient = bgCtx.createRadialGradient(
          cloud.x,
          cloud.y,
          0,
          cloud.x,
          cloud.y,
          currentRadius
        );

        gradient.addColorStop(0, `rgba(225, 29, 72, ${currentAlpha})`);
        gradient.addColorStop(0.6, `rgba(159, 18, 57, ${currentAlpha * 0.4})`);
        gradient.addColorStop(1, 'rgba(7, 2, 4, 0)');

        bgCtx.fillStyle = gradient;
        bgCtx.beginPath();
        bgCtx.arc(cloud.x, cloud.y, currentRadius, 0, Math.PI * 2);
        bgCtx.fill();
      });

      bgCtx.restore();

      // --- FOREGROUND OVERLAY CANVAS (Lightweight, Crisp, Fast) ---
      fgCtx.save();
      fgCtx.globalCompositeOperation = 'screen';

      if (mouse.active || mouse.speed > 0.1) {
        // Controlled emission frequency for maximum smoothness
        if (frameCount % 2 === 0) {
          spawnCursorSmoke(mouse.x, mouse.y, mouse.speed);
        }
        if (frameCount % 3 === 0 && mouse.speed > 0.5) {
          spawnCursorSparks(mouse.x, mouse.y);
        }

        // Sleek Ribbon Curve Trail
        for (let i = ribbonLength - 1; i > 0; i--) {
          ribbonPoints[i].x += (ribbonPoints[i - 1].x - ribbonPoints[i].x) * 0.65;
          ribbonPoints[i].y += (ribbonPoints[i - 1].y - ribbonPoints[i].y) * 0.65;
        }
        ribbonPoints[0].x = mouse.x;
        ribbonPoints[0].y = mouse.y;

        if (ribbonPoints.length > 2) {
          fgCtx.save();
          fgCtx.beginPath();
          fgCtx.moveTo(ribbonPoints[0].x, ribbonPoints[0].y);

          for (let i = 1; i < ribbonPoints.length - 1; i++) {
            const xc = (ribbonPoints[i].x + ribbonPoints[i + 1].x) / 2;
            const yc = (ribbonPoints[i].y + ribbonPoints[i + 1].y) / 2;
            fgCtx.quadraticCurveTo(ribbonPoints[i].x, ribbonPoints[i].y, xc, yc);
          }

          const ribbonGrad = fgCtx.createLinearGradient(
            ribbonPoints[0].x,
            ribbonPoints[0].y,
            ribbonPoints[ribbonPoints.length - 1].x,
            ribbonPoints[ribbonPoints.length - 1].y
          );
          ribbonGrad.addColorStop(0, 'rgba(244, 63, 94, 0.45)');
          ribbonGrad.addColorStop(0.5, 'rgba(225, 29, 72, 0.2)');
          ribbonGrad.addColorStop(1, 'rgba(159, 18, 57, 0)');

          fgCtx.strokeStyle = ribbonGrad;
          fgCtx.lineWidth = Math.min(18, 6 + mouse.speed * 0.3);
          fgCtx.lineCap = 'round';
          fgCtx.lineJoin = 'round';
          fgCtx.stroke();
          fgCtx.restore();
        }

        // Subtle Soft Cursor Halo
        const haloGlow = fgCtx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 70);
        haloGlow.addColorStop(0, 'rgba(244, 63, 94, 0.22)');
        haloGlow.addColorStop(0.5, 'rgba(225, 29, 72, 0.06)');
        haloGlow.addColorStop(1, 'rgba(7, 2, 4, 0)');

        fgCtx.fillStyle = haloGlow;
        fgCtx.fillRect(0, 0, width, height);

        // Minimalist Precision Cursor Dot & Pulse Ring
        fgCtx.beginPath();
        fgCtx.arc(mouse.x, mouse.y, 3, 0, Math.PI * 2);
        fgCtx.fillStyle = 'rgba(251, 113, 133, 0.85)';
        fgCtx.fill();

        fgCtx.beginPath();
        fgCtx.arc(mouse.x, mouse.y, 8 + Math.sin(time * 0.008) * 2, 0, Math.PI * 2);
        fgCtx.strokeStyle = 'rgba(244, 63, 94, 0.5)';
        fgCtx.lineWidth = 1;
        fgCtx.stroke();
      }

      // Render Ripple Shockwave Rings
      for (let i = rippleRings.length - 1; i >= 0; i--) {
        const ring = rippleRings[i];
        ring.radius += 3.5;
        ring.alpha -= 0.035;

        if (ring.alpha <= 0 || ring.radius >= ring.maxRadius) {
          rippleRings.splice(i, 1);
          continue;
        }

        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(ring.x, ring.y, ring.radius, 0, Math.PI * 2);
        fgCtx.strokeStyle = `rgba(244, 63, 94, ${ring.alpha})`;
        fgCtx.lineWidth = ring.lineWidth;
        fgCtx.stroke();
        fgCtx.restore();
      }

      // Render Volumetric Smoke Particles
      for (let i = smokeParticles.length - 1; i >= 0; i--) {
        const p = smokeParticles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.size = Math.min(p.maxSize, p.size + p.growthRate);
        p.rotation += p.vRot;
        p.alpha -= p.decay;

        if (p.alpha <= 0 || p.size >= p.maxSize) {
          smokeParticles.splice(i, 1);
          continue;
        }

        fgCtx.save();
        fgCtx.translate(p.x, p.y);
        fgCtx.rotate(p.rotation);

        const radGrad = fgCtx.createRadialGradient(0, 0, 0, 0, 0, p.size);
        radGrad.addColorStop(0, `rgba(${p.colorR}, ${p.colorG}, ${p.colorB}, ${p.alpha * 1.1})`);
        radGrad.addColorStop(0.5, `rgba(${p.colorR * 0.8}, ${p.colorG}, ${p.colorB}, ${p.alpha * 0.5})`);
        radGrad.addColorStop(1, 'rgba(7, 2, 4, 0)');

        fgCtx.fillStyle = radGrad;
        fgCtx.beginPath();
        fgCtx.arc(0, 0, p.size, 0, Math.PI * 2);
        fgCtx.fill();
        fgCtx.restore();
      }

      // Render Spark Ember Particles
      for (let i = sparkParticles.length - 1; i >= 0; i--) {
        const sp = sparkParticles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= sp.decay;
        sp.size = Math.max(0, sp.size - 0.03);

        if (sp.alpha <= 0 || sp.size <= 0) {
          sparkParticles.splice(i, 1);
          continue;
        }

        fgCtx.save();
        fgCtx.beginPath();
        fgCtx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        fgCtx.fillStyle = `${sp.color}${sp.alpha})`;
        fgCtx.fill();
        fgCtx.restore();
      }

      fgCtx.restore();

      animationFrameId = requestAnimationFrame(render);
    };

    animationFrameId = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('click', handleClick);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Background Canvas for Ambient Dark Red Glow */}
      <canvas
        ref={bgCanvasRef}
        className="fixed inset-0 pointer-events-none z-0 w-full h-full opacity-85"
      />

      {/* Foreground Overlay Canvas above UI for cursor trail everywhere */}
      <canvas
        ref={fgCanvasRef}
        className="fixed inset-0 pointer-events-none z-30 w-full h-full opacity-90"
        style={{ mixBlendMode: 'screen' }}
      />
    </>
  );
};
