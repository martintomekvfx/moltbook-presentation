import { motion } from 'framer-motion';

export default function GlitchText({ children, active = true, className = '' }) {
    if (!active) {
        return <span className={className}>{children}</span>;
    }

    return (
        <motion.span
            className={`glitch ${className}`}
            data-text={children}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
        >
            {children}
        </motion.span>
    );
}
