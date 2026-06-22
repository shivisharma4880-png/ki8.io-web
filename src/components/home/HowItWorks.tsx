import { QrCode, Smartphone, Map } from 'lucide-react';
import styles from './HowItWorks.module.css';

const STEPS = [
    {
        icon: QrCode,
        title: '1. Generate Identity',
        description: 'Create unique, secure QR codes for every commodity batch or individual asset instantly.'
    },
    {
        icon: Smartphone,
        title: '2. Scan at Checkpoints',
        description: 'Partners and logistics providers scan the code at every key location in the supply chain.'
    },
    {
        icon: Map,
        title: '3. Real-Time Analytics',
        description: 'Gain instant visibility into location, status, and custody chain from a centralized dashboard.'
    }
];

export function HowItWorks() {
    return (
        <section className={styles.section} id="how-it-works">
            <div className="container">
                <h2 className={styles.sectionTitle}>How Ki8.io Works</h2>
                <div className={styles.grid}>
                    {STEPS.map((step, index) => (
                        <div key={index} className={styles.card}>
                            <div className={styles.iconWrapper}>
                                <step.icon size={32} />
                            </div>
                            <h3 className={styles.cardTitle}>{step.title}</h3>
                            <p className={styles.cardDescription}>{step.description}</p>
                            {index < STEPS.length - 1 && <div className={styles.arrow}>→</div>}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
