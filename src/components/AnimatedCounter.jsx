import { useState, useEffect, useRef } from 'react';
import { useInView } from 'react-intersection-observer';

export default function AnimatedCounter({ end, duration = 2000, suffix = '', prefix = '' }) {
    const [count, setCount] = useState(0);
    const { ref, inView } = useInView({ threshold: 0.5, triggerOnce: true });
    const hasStarted = useRef(false);

    useEffect(() => {
        if (inView && !hasStarted.current) {
            hasStarted.current = true;
            const startTime = performance.now();
            const startValue = 0;

            const animate = (currentTime) => {
                const elapsed = currentTime - startTime;
                const progress = Math.min(elapsed / duration, 1);
                // Easing: ease-out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(startValue + (end - startValue) * eased);
                setCount(current);
                if (progress < 1) requestAnimationFrame(animate);
            };

            requestAnimationFrame(animate);
        }
    }, [inView, end, duration]);

    return (
        <span ref={ref} className="counter-value tabular-nums">
            {prefix}{count.toLocaleString()}{suffix}
        </span>
    );
}
