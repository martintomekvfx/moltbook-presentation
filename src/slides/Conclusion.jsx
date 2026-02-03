import { motion } from 'framer-motion';
import TypeWriter from '../components/TypeWriter';

export default function Conclusion() {
    return (
        <motion.div
            className="slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.h2
                className="section-title"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.6 }}
                style={{ fontSize: 'clamp(3rem, 8vw, 6rem)', marginBottom: '2rem' }}
            >
                <span className="accent">I am scared</span>
            </motion.h2>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                style={{ maxWidth: '700px', textAlign: 'center' }}
            >
                <p className="quote" style={{ fontSize: '1.5rem' }}>
                    <TypeWriter
                        text="Something is happening. I'm not sure what."
                        delay={1200}
                        speed={40}
                    />
                </p>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 4 }}
                    style={{ marginTop: '1.5rem', fontSize: '1.25rem', color: 'var(--dim)' }}
                >
                    But ignoring it would be a mistake —<br />
                    and so would uncritical acceptance.
                </motion.p>
            </motion.div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 5.5 }}
                style={{ marginTop: '4rem', textAlign: 'center' }}
            >
                <p className="dim" style={{ fontSize: '0.875rem' }}>
                    FAMU CAS — February 2026
                </p>
            </motion.div>
        </motion.div>
    );
}
