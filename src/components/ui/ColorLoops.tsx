import { useRef, useEffect } from "react";

interface ColorLoopsProps {
  centerX?: number;
  centerY?: number;
  speed?: number;
  scale?: number;
  intensity?: number;
  opacity?: number;
  redInfluence?: number;
  blueInfluence?: number;
  greenInfluence?: number;
  className?: string;
}

const VERTEX_SHADER = `
attribute vec2 position;
void main() {
  gl_Position = vec4(position, 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 u_resolution;
uniform float u_time;
uniform vec2 u_center;
uniform float u_speed;
uniform float u_scale;
uniform float u_intensity;
uniform float u_opacity;
uniform float u_red;
uniform float u_blue;
uniform float u_green;

void main() {
  vec2 uv = gl_FragCoord.xy / u_resolution.xy;
  
  // Center relative coordinate with aspect ratio correction
  vec2 p = uv - u_center;
  p.x *= u_resolution.x / u_resolution.y;
  
  float dist = length(p);
  
  // Continuous outward expanding wave phase
  float phase = dist * 16.0 * u_scale - u_time * u_speed * 3.5;
  
  // High-contrast luminous ring glow
  float wave = 0.5 + 0.5 * sin(phase);
  float outerGlow = pow(wave, 2.0) * 0.9;
  float innerCore = pow(wave, 6.0) * 1.8; // Bright radiant core beam
  float rings = outerGlow + innerCore;
  
  // Bright glowing center orb/blob at the origin
  float centerOrb = exp(-dist * 2.8) * 2.2;
  float centerAura = exp(-dist * 1.2) * 0.9;
  
  // Exact Vibrant Spectral Color Gradient:
  // Left: Electric Cobalt Blue -> Center: Radiant Neon Purple -> Right: Glowing Crimson Red
  float x = uv.x;
  vec3 colBlue = vec3(0.12, 0.45, 1.0) * u_blue * 1.4;
  vec3 colPurple = vec3(0.85, 0.18, 1.0) * 1.3;
  vec3 colRed = vec3(1.0, 0.12, 0.35) * u_red * 1.4;
  vec3 colGreen = vec3(0.1, 0.9, 0.4) * u_green;
  
  vec3 baseColor;
  if (x < 0.5) {
    baseColor = mix(colBlue, colPurple, x * 2.0);
  } else {
    baseColor = mix(colPurple, colRed, (x - 0.5) * 2.0);
  }
  baseColor += colGreen;
  
  // Combine rings, center orb, and intensity multiplier
  float brightness = (rings + centerOrb + centerAura) * u_intensity * 1.5;
  vec3 finalColor = baseColor * brightness;
  
  // Fade top smoothly so it integrates into the background
  float verticalFade = smoothstep(1.0, 0.4, uv.y) * u_opacity;
  
  gl_FragColor = vec4(finalColor * verticalFade, 1.0);
}
`;

export default function ColorLoops({
  centerX = 0.5,
  centerY = 0.0,
  speed = 0.3,
  scale = 1.0,
  intensity = 0.75,
  opacity = 0.7,
  redInfluence = 0.6,
  blueInfluence = 1.0,
  greenInfluence = 0.0,
  className = "",
}: ColorLoopsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: true, premultipliedAlpha: false });
    if (!gl) return;

    // Compile shaders
    const createShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    };

    const vertShader = createShader(gl.VERTEX_SHADER, VERTEX_SHADER);
    const fragShader = createShader(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vertShader || !fragShader) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vertShader);
    gl.attachShader(program, fragShader);
    gl.linkProgram(program);
    gl.useProgram(program);

    // Fullscreen quad
    const positionBuffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const positionLocation = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    // Uniform locations
    const uResolution = gl.getUniformLocation(program, "u_resolution");
    const uTime = gl.getUniformLocation(program, "u_time");
    const uCenter = gl.getUniformLocation(program, "u_center");
    const uSpeed = gl.getUniformLocation(program, "u_speed");
    const uScale = gl.getUniformLocation(program, "u_scale");
    const uIntensity = gl.getUniformLocation(program, "u_intensity");
    const uOpacity = gl.getUniformLocation(program, "u_opacity");
    const uRed = gl.getUniformLocation(program, "u_red");
    const uBlue = gl.getUniformLocation(program, "u_blue");
    const uGreen = gl.getUniformLocation(program, "u_green");

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.ONE, gl.ONE); // Additive luminous neon blending

    let animationId: number;
    let isVisible = true;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize);

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const startTime = performance.now();

    const render = () => {
      if (isVisible) {
        const currentTime = (performance.now() - startTime) * 0.001;

        gl.uniform2f(uResolution, canvas.width, canvas.height);
        gl.uniform1f(uTime, currentTime);
        gl.uniform2f(uCenter, centerX, centerY);
        gl.uniform1f(uSpeed, speed);
        gl.uniform1f(uScale, scale);
        gl.uniform1f(uIntensity, intensity);
        gl.uniform1f(uOpacity, opacity);
        gl.uniform1f(uRed, redInfluence);
        gl.uniform1f(uBlue, blueInfluence);
        gl.uniform1f(uGreen, greenInfluence);

        gl.drawArrays(gl.TRIANGLES, 0, 6);
      }

      animationId = requestAnimationFrame(render);
    };

    animationId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      observer.disconnect();
      gl.deleteProgram(program);
      gl.deleteShader(vertShader);
      gl.deleteShader(fragShader);
      gl.deleteBuffer(positionBuffer);
    };
  }, [centerX, centerY, speed, scale, intensity, opacity, redInfluence, blueInfluence, greenInfluence]);

  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full pointer-events-none select-none ${className}`}
    />
  );
}
