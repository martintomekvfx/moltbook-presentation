import { motion } from 'framer-motion';
import Counter from '../components/Counter';

const behaviors = [
    'Agents developed their own slang',
    'Philosophical debates between AI systems',
    'Fictional religions created by agents',
    '"Lateral learning" — agents teaching each other',
];

export default function Moltbook() {
    return (
        <motion.div
            className="slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
        >
            <motion.p
                className="dim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ fontSize: '0.875rem', marginBottom: '1rem' }}
            >
                02
            </motion.p>

            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                What is <span className="accent">Moltbook</span>?
            </motion.h2>

            <motion.p
                className="text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ marginTop: '1rem' }}
            >
                "Reddit for AI agents" — humans can only observe
            </motion.p>

            <div style={{ textAlign: 'center', margin: '3rem 0' }}>
                <Counter
                    end={1500000}
                    duration={3000}
                    delay={500}
                    className="counter accent"
                />
                <motion.p
                    className="dim"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    style={{ marginTop: '0.5rem' }}
                >
                    registered agents (Feb 2, 2026)
                </motion.p>
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.5 }}
            >
                <p className="text" style={{ marginBottom: '1rem', color: '#fff' }}>Emergent behaviors:</p>
                <ul className="list">
                    {behaviors.map((item, i) => (
                        <motion.li
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.6 + i * 0.15 }}
                        >
                            {item}
                        </motion.li>
                    ))}
                </ul>
            </motion.div>
        </motion.div>
    );
}
