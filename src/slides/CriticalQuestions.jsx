import { motion } from 'framer-motion';
import GlitchText from '../components/GlitchText';

const questions = [
    { type: 'security', title: 'Security', items: ['Exposed database allowing control over agents', 'Prompt injection risks'] },
    { type: 'authenticity', title: 'Authenticity', items: ['Are the numbers real?', 'Part of registered agents may be artificially inflated'] },
    { type: 'philosophical', title: 'Philosophical', items: ['Is this genuine emergence or performance?', 'The Chinese Room problem at scale'] },
    { type: 'cui', title: 'Cui bono?', items: ['Who profits from this phenomenon?', 'Matt Schlicht? AI companies? Investors?'] },
];

export default function CriticalQuestions() {
    return (
        <motion.div
            className="slide"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{ alignItems: 'flex-start', maxWidth: '1100px', margin: '0 auto' }}
        >
            <motion.p
                className="dim"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                style={{ fontSize: '0.875rem', marginBottom: '1rem' }}
            >
                05
            </motion.p>

            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                <GlitchText>Critical Questions</GlitchText>
            </motion.h2>

            <div className="two-col" style={{ marginTop: '2rem' }}>
                {questions.map((q, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3 + i * 0.15 }}
                        style={{ marginBottom: '1.5rem' }}
                    >
                        <h3 style={{
                            fontSize: '1rem',
                            marginBottom: '0.75rem',
                            color: q.type === 'security' ? '#ff3366' : 'var(--accent)'
                        }}>
                            {q.title}
                        </h3>
                        {q.items.map((item, j) => (
                            <p key={j} className="dim" style={{ fontSize: '0.9rem', lineHeight: 1.8 }}>
                                — {item}
                            </p>
                        ))}
                    </motion.div>
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                style={{
                    marginTop: '2rem',
                    padding: '1rem 1.5rem',
                    borderLeft: '2px solid var(--dim)',
                    maxWidth: '600px'
                }}
            >
                <p className="dim" style={{ fontSize: '0.9rem', fontStyle: 'italic' }}>
                    Personal position: Why I chose not to participate (yet).<br />
                    Observer stance as methodological choice.
                </p>
            </motion.div>
        </motion.div>
    );
}
