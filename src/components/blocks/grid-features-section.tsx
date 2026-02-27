'use client';
import { Satellite, Brain, Plane, Globe, Navigation, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';
import { FeatureCard } from '@/components/ui/grid-feature-cards';
import React from 'react';

const features = [
    {
        title: 'LEO Satellite Systems',
        icon: Satellite,
        description: 'Robust, secure LEO communication systems tailored for modern aviation needs.',
    },
    {
        title: 'AI-Driven Network Slicing',
        icon: Brain,
        description: 'AI-optimized resource allocation enhancing connectivity for critical aerial operations.',
    },
    {
        title: 'Aviation & UAV Integration',
        icon: Plane,
        description: 'Seamless UAV integration with aviation infrastructure for improved safety protocols.',
    },
    {
        title: 'SAGIN Networks',
        icon: Globe,
        description: 'Integrated space-air-ground networks for real-time data exchange and operational integrity.',
    },
    {
        title: 'Advanced Navigation',
        icon: Navigation,
        description: 'Systems-engineered navigation enhancing precision and reliability for aerospace.',
    },
    {
        title: 'Regulatory Compliance',
        icon: ShieldCheck,
        description: 'Solutions aligned with international aerospace standards and regulatory frameworks.',
    },
];

export default function GridFeaturesSection() {
    return (
        <div className="dark" style={{ background: "#000", color: "#fff", minHeight: "100vh", display: "flex", alignItems: "center" }}>
            <section className="py-16 md:py-32" style={{ width: "100%" }}>
                <div className="mx-auto w-full px-4" style={{ maxWidth: "90%" }}>
                    <AnimatedContainer
                        delay={0.4}
                        className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3"
                    >
                        {features.map((feature, i) => (
                            <FeatureCard key={i} feature={feature} />
                        ))}
                    </AnimatedContainer>
                </div>
            </section>
        </div>
    );
}

type ViewAnimationProps = {
    delay?: number;
    className?: React.ComponentProps<typeof motion.div>['className'];
    children: React.ReactNode;
};

function AnimatedContainer({ className, delay = 0.1, children }: ViewAnimationProps) {
    const shouldReduceMotion = useReducedMotion();

    if (shouldReduceMotion) {
        return children;
    }

    return (
        <motion.div
            initial={{ filter: 'blur(4px)', translateY: -8, opacity: 0 }}
            whileInView={{ filter: 'blur(0px)', translateY: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay, duration: 0.8 }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
