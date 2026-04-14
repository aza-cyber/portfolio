import { motion } from 'framer-motion';

const ServiceCard = ({ title, description }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      className="p-6 rounded-2xl bg-slate-800/50 border border-white/20 hover:border-emerald-400 hover:shadow-2xl transition-all group"
    >
      <h3 className="text-xl font-semibold mb-4 group-hover:text-emerald-400 transition-colors">{title}</h3>
      <p className="text-slate-400 leading-relaxed">{description}</p>
    </motion.div>
  );
};

export default ServiceCard;
