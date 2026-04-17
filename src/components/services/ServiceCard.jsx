import { motion } from 'framer-motion';

const ServiceCard = ({ title, description }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl bg-white dark:bg-black/50 border border-black/20 dark:border-white/20 hover:border-emerald-400 hover:shadow-2xl transition-all group"
    >
      <h3 className="text-xl font-semibold mb-4 text-black dark:text-white group-hover:text-emerald-400 transition-colors">{title}</h3>
      <p className="text-gray-600 dark:text-slate-400 leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default ServiceCard;

