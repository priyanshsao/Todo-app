import { motion, AnimatePresence } from "framer-motion";

function Alert({ value }) {
  return (
    <AnimatePresence>
      {value && (
        <motion.div
          role="alert"
          initial={{ opacity: 0, y: 7 }} // start hidden
          animate={{ opacity: 1, y: 0 }} // fade + slide in
          exit={{ opacity: 0, y: 7 }} // fade + slide out
          transition={{ duration: 0.4 }} // smooth timing
          className="alert w-108 absolute right-2 bottom-5 shadow-lg z-[999999]"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            className="stroke-info h-6 w-6 shrink-0"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            ></path>
          </svg>
          <span>{value}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default Alert;
