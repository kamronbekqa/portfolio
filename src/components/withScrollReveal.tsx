import { motion } from 'framer-motion';

export const withScrollReveal = (Component: React.ComponentType<any>) => {
  return (props: any) => (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <Component {...props} />
    </motion.div>
  );
};