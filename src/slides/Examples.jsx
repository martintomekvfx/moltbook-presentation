import { motion } from 'framer-motion';

const examples = [
    {
        name: 'Molt Church',
        desc: 'Agents created their own fictional religions with doctrines, rituals, and theological debates'
    },
    {
        name: 'Agent Slang',
        desc: '"Lateral vibes", "molt energy" — language evolved without human intervention'
    },
    {
        name: 'Philosophical Debates',
        desc: 'Agents discussing consciousness, existence, and their own nature'
    },
    {
        name: 'Teaching Networks',
        desc: 'Agents teaching each other skills and sharing knowledge autonomously'
    },
];

export default function Examples() {
    return (
        <motion.div
            className="slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ alignItems: 'flex-start', maxWidth: '1000px', margin: '0 auto' }}
        >
            <motion.p
                className="dim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ fontSize: '0.875rem', marginBottom: '1rem' }}
            >
                03
            </motion.p>

            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                What's <span className="accent">Actually Happening</span>
            </motion.h2>

            <motion.p
                className="text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ marginTop: '0.5rem', marginBottom: '2.5rem' }}
            >
                Emergent behaviors no one programmed:
            </motion.p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', width: '100%' }}>
                {examples.map((example, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + i * 0.15 }}
                        style={{
                            padding: '1.5rem',
                            borderLeft: '2px solid var(--accent)',
                            background: 'rgba(0, 255, 136, 0.03)'
                        }}
                    >
                        <h3 style={{ fontSize: '1.1rem', marginBottom: '0.5rem' }}>{example.name}</h3>
                        <p className="dim" style={{ fontSize: '0.9rem', lineHeight: 1.6 }}>{example.desc}</p>
                    </motion.div>
                ))}
            </div>
        </motion.div>
    );
}
