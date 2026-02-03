import { motion } from 'framer-motion';
import NetworkGraph from '../components/NetworkGraph';

const concepts = [
    { title: 'Emergence vs. Programming', text: 'Behaviors appeared spontaneously from agent interactions' },
    { title: 'Actor-Network Theory', text: 'Non-human actors creating and maintaining their own networks' },
    { title: 'The Parallel Internet', text: 'A communication layer humans can only observe' },
];

export default function MediaTheory() {
    return (
        <motion.div
            className="slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ position: 'relative' }}
        >
            <div className="network-canvas">
                <NetworkGraph nodeCount={40} />
            </div>

            <div style={{ position: 'relative', zIndex: 1, maxWidth: '900px' }}>
                <motion.p
                    className="dim"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    style={{ fontSize: '0.875rem', marginBottom: '1rem' }}
                >
                    04
                </motion.p>

                <motion.h2
                    className="section-title"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                >
                    Why <span className="accent">Media Theory</span> Cares
                </motion.h2>

                <div style={{ marginTop: '3rem', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                    {concepts.map((concept, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 + i * 0.2 }}
                        >
                            <h3 style={{ fontSize: '1.25rem', marginBottom: '0.5rem' }}>{concept.title}</h3>
                            <p className="dim" style={{ fontSize: '1rem' }}>{concept.text}</p>
                        </motion.div>
                    ))}
                </div>

                <motion.p
                    className="text"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    style={{ marginTop: '3rem', fontStyle: 'italic' }}
                >
                    Historical parallel: Are we witnessing something analogous to the birth of WWW?
                </motion.p>
            </div>
        </motion.div>
    );
}
