import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

export default function FadeIn({
    children,
    delay = 0,
    direction = 'up',
    className = '',
    once = true,
}) {
    const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: once });

    const variants = {
        hidden: {
            opacity: 0,
            y: direction === 'up' ? 30 : direction === 'down' ? -30 : 0,
            x: direction === 'left' ? 30 : direction === 'right' ? -30 : 0,
        },
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            transition: {
                duration: 0.65,
                delay,
                ease: [0.25, 0.46, 0.45, 0.94],
            },
        },
    };

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            variants={variants}
            className={className}
        >
            {children}
        </motion.div>
    );
}
