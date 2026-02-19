import React from 'react';
import { motion } from 'framer-motion';

const Card = ({ children, className = '', hoverEffect = false, ...props }) => {
    const Component = hoverEffect ? motion.div : 'div';

    return (
        <Component
            className={`bg-white rounded-2xl border border-gray-100 shadow-sm ${className}`}
            {...(hoverEffect && {
                whileHover: { y: -5, boxShadow: '0 20px 40px -15px rgba(0,0,0,0.1)' },
                transition: { duration: 0.2 }
            })}
            {...props}
        >
            {children}
        </Component>
    );
};

export default Card;
