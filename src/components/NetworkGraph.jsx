import { useEffect, useRef } from 'react';

export default function NetworkGraph({ nodeCount = 50, isActive = true }) {
    const canvasRef = useRef(null);
    const nodesRef = useRef([]);
    const animationRef = useRef(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas.getContext('2d');

        const resize = () => {
            canvas.width = canvas.offsetWidth * window.devicePixelRatio;
            canvas.height = canvas.offsetHeight * window.devicePixelRatio;
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        };

        resize();
        window.addEventListener('resize', resize);

        // Initialize nodes
        nodesRef.current = Array.from({ length: nodeCount }, () => ({
            x: Math.random() * canvas.offsetWidth,
            y: Math.random() * canvas.offsetHeight,
            vx: (Math.random() - 0.5) * 0.5,
            vy: (Math.random() - 0.5) * 0.5,
            radius: Math.random() * 2 + 2,
            connections: [],
            pulse: Math.random() * Math.PI * 2,
        }));

        const maxDistance = 150;

        const animate = () => {
            if (!isActive) return;

            ctx.clearRect(0, 0, canvas.offsetWidth, canvas.offsetHeight);

            const nodes = nodesRef.current;

            // Update positions
            nodes.forEach(node => {
                node.x += node.vx;
                node.y += node.vy;
                node.pulse += 0.02;

                // Bounce off edges
                if (node.x < 0 || node.x > canvas.offsetWidth) node.vx *= -1;
                if (node.y < 0 || node.y > canvas.offsetHeight) node.vy *= -1;

                node.x = Math.max(0, Math.min(canvas.offsetWidth, node.x));
                node.y = Math.max(0, Math.min(canvas.offsetHeight, node.y));
            });

            // Draw connections
            ctx.strokeStyle = 'rgba(0, 255, 136, 0.15)';
            ctx.lineWidth = 1;

            for (let i = 0; i < nodes.length; i++) {
                for (let j = i + 1; j < nodes.length; j++) {
                    const dx = nodes[i].x - nodes[j].x;
                    const dy = nodes[i].y - nodes[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);

                    if (distance < maxDistance) {
                        const opacity = 1 - distance / maxDistance;
                        ctx.strokeStyle = `rgba(0, 255, 136, ${opacity * 0.3})`;
                        ctx.beginPath();
                        ctx.moveTo(nodes[i].x, nodes[i].y);
                        ctx.lineTo(nodes[j].x, nodes[j].y);
                        ctx.stroke();
                    }
                }
            }

            // Draw nodes
            nodes.forEach(node => {
                const pulseSize = Math.sin(node.pulse) * 0.5 + 1;

                // Glow
                const gradient = ctx.createRadialGradient(
                    node.x, node.y, 0,
                    node.x, node.y, node.radius * 3 * pulseSize
                );
                gradient.addColorStop(0, 'rgba(0, 255, 136, 0.5)');
                gradient.addColorStop(1, 'rgba(0, 255, 136, 0)');

                ctx.fillStyle = gradient;
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.radius * 3 * pulseSize, 0, Math.PI * 2);
                ctx.fill();

                // Core
                ctx.fillStyle = '#00ff88';
                ctx.beginPath();
                ctx.arc(node.x, node.y, node.radius * pulseSize, 0, Math.PI * 2);
                ctx.fill();
            });

            animationRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resize);
            if (animationRef.current) {
                cancelAnimationFrame(animationRef.current);
            }
        };
    }, [nodeCount, isActive]);

    return (
        <canvas
            ref={canvasRef}
            className="network-canvas"
            style={{ width: '100%', height: '100%' }}
        />
    );
}
