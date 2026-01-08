"use client";

import { AnimatePresence, motion } from "framer-motion";

type AlertModalProps = {
  open: boolean;
  message: string;
  onClose: () => void;
};

export default function AlertModal({
  open,
  message,
  onClose,
}: AlertModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[999] flex items-center justify-center bg-black/40 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          <motion.div
            initial={{ scale: 0.85, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 10 }}
            transition={{ ease: "easeOut", duration: 0.3 }}
            className="bg-white rounded-2xl px-8 py-6 max-w-sm w-[90%] shadow-2xl text-center"
          >
            <p className="text-sm text-black mb-6">{message}</p>

            <button
              onClick={onClose}
              className="text-sm font-medium underline cursor-hover"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
