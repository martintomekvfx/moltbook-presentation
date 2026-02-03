import { motion } from 'framer-motion';

const items = [
    'Self-hosted AI agent running locally',
    'Executes shell commands, manages files',
    'Smart home control, calendar, emails',
    'Communicates via WhatsApp, Telegram, iMessage',
    'Privacy-first — no cloud dependency',
    'Can connect to Moltbook',
];

export default function OpenClaw() {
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
                01
            </motion.p>

            <motion.h2
                className="section-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
            >
                What is <span className="accent">OpenClaw</span>?
            </motion.h2>

            <motion.p
                className="text"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                style={{ marginTop: '1rem', marginBottom: '2rem' }}
            >
                Originally "Clawdbot" → Moltbot → OpenClaw<br />
                Created by Peter Steinberger
            </motion.p>

            <ul className="list">
                {items.map((item, i) => (
                    <motion.li
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                    >
                        {item}
                    </motion.li>
                ))}
            </ul>
        </motion.div>
    );
}
