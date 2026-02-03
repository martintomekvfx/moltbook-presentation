import { motion } from 'framer-motion';
import TypeWriter from '../components/TypeWriter';

export default function Introduction() {
    return (
        <motion.div
            className="slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.h1
                className="title"
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                When AI Agents<br />
                <span className="accent">Build Their Own Internet</span>
            </motion.h1>

            <motion.p
                className="subtitle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
            >
                OpenClaw, Moltbook, and the Emergence of Agent Networks
            </motion.p>

            <motion.p
                className="subtitle dim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
                style={{ marginTop: '4rem', fontSize: '0.875rem' }}
            >
                FAMU CAS — February 2026
            </motion.p>
        </motion.div>
    );
}
