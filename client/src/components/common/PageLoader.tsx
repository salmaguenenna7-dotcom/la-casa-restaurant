import { motion } from "framer-motion";

export function PageLoader() {
  return (
    <div className="fixed inset-0 bg-black flex flex-col items-center justify-center z-[100]">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <h1 className="text-4xl font-display text-white tracking-[0.3em] mb-4">
          LA CASA
        </h1>
        <div className="w-48 h-[1px] bg-gray-800 mx-auto relative overflow-hidden">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "100%" }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0 bg-gold"
          />
        </div>
      </motion.div>
    </div>
  );
}
