import { motion } from "framer-motion";

export function Card({ className, children, animate = true }) {
    const Component = animate ? motion.div : "div";
    const animations = animate ? {
        initial: { opacity: 0, y: 30, scale: 0.95 },
        animate: { opacity: 1, y: 0, scale: 1 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
    } : {};

    return (
        <Component
            {...animations}
            className={`glass-morphism rounded-[2rem] p-8 ${className}`}
        >
            {children}
        </Component>
    );
}

export default Card;
