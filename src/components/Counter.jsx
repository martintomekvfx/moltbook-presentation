import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Counter({
    start = 0,
    end,
    duration = 2000,
    delay = 0,
    suffix = '',
    className = ''
}) {
    const [count, setCount] = useState(start);
    const [isAnimating, setIsAnimating] = useState(false);

    useEffect(() => {
        const delayTimer = setTimeout(() => {
            setIsAnimating(true);
            const startTime = Date.now();

            const animate = () => {
                const elapsed = Date.now() - startTime;
                const progress = Math.min(elapsed / duration, 1);

                // Easing function (ease-out-expo)
                const eased = 1 - Math.pow(2, -10 * progress);
                const currentValue = Math.floor(start + (end - start) * eased);

                setCount(currentValue);

                if (progress < 1) {
                    requestAnimationFrame(animate);
                }
            };

            requestAnimationFrame(animate);
        }, delay);

        return () => clearTimeout(delayTimer);
    }, [start, end, duration, delay]);

    const formatNumber = (num) => {
        if (num >= 1000000) {
            return (num / 1000000).toFixed(1) + 'M';
        }
        if (num >= 1000) {
            return (num / 1000).toFixed(0) + 'K';
        }
        return num.toLocaleString();
    };

    return (
        <motion.span
            className={className}
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: delay / 1000 }}
        >
            {formatNumber(count)}{suffix}
        </motion.span>
    );
}
