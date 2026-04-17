import { motion } from 'framer-motion';

const AboutCard = ({ value, label }) => {
  return (
    <motion.div 
      whileHover={{ scale: 1.05 }}
      className="text-center p-6 bg-white dark:bg-black/50 rounded-2xl border border-black/20 dark:border-white/20"
    >
      <div className="text-3xl font-black text-emerald-400 mb-2">{value}</div>
      <div className="text-gray-600 dark:text-slate-400 font-medium">{label}</div>
    </motion.div>
  );
};

export default AboutCard;

