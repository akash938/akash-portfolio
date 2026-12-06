"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import Footer from "@/components/features/Footer";
import NoiseButtonSection from "@/components/NoiseButton";

function AlertModal({
  open,
  message,
  onClose,
}: {
  open: boolean;
  message: string;
  onClose: () => void;
}) {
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

export default function ContactPage() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const [alert, setAlert] = useState({
    open: false,
    message: "",
  });

  const handleSubmit = async () => {
    if (!form.name || !form.email || !form.message) {
      setAlert({
        open: true,
        message: "Please fill required fields",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      if (response.ok) {
        setAlert({
          open: true,
          message: "Message sent successfully!",
        });

        setForm({
          name: "",
          email: "",
          phone: "",
          message: "",
        });
      } else {
        setAlert({
          open: true,
          message: "Failed to send message. Please check your connection.",
        });
      }
    } catch (error) {
      console.error("Submission error:", error);
      setAlert({
        open: true,
        message: "An error occurred. Please try again later.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <main className="relative min-h-screen bg-[#f5f5f7] overflow-hidden flex items-center">
        {/* Apple Sapphire Ambient Gradient Blob */}
        <div className="absolute -left-40 top-20 w-[280px] h-[280px] sm:w-[350px] sm:h-[350px] lg:w-[420px] lg:h-[420px] bg-gradient-to-br from-[#0071e3]/35 to-[#2997ff]/25 rounded-full blur-3xl opacity-80" />

        {/* Content */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 80 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 grid grid-cols-1 md:grid-cols-2 items-center gap-14 lg:gap-20"
        >
          {/* LEFT */}
          <div>
            <h1 className="cursor-hover text-[3.5rem] sm:text-[4.5rem] lg:text-[6rem] leading-tight font-extrabold text-black">
              LET’S
              <br />
              GET IN
              <br />
              TOUCH
            </h1>

            <p className="mt-6 cursor-hover text-gray-500 text-xl underline 2xl:text-base">
              akashnadukandy@gmail.com
            </p>
          </div>

          {/* RIGHT */}
          <div className="w-full max-w-md">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <input
                type="text"
                placeholder="Full Name"
                value={form.name}
                onChange={(e) =>
                  setForm({ ...form, name: e.target.value })
                }
                className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none focus:border-black transition"
              />

              <div className="flex flex-col sm:flex-row gap-6">
                <input
                  type="email"
                  placeholder="Your email"
                  value={form.email}
                  onChange={(e) =>
                    setForm({ ...form, email: e.target.value })
                  }
                  className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none focus:border-black transition"
                />
                <input
                  type="tel"
                  placeholder="Phone"
                  value={form.phone}
                  onChange={(e) =>
                    setForm({ ...form, phone: e.target.value })
                  }
                  className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none focus:border-black transition"
                />
              </div>

              <input
                type="text"
                placeholder="Your Message"
                value={form.message}
                onChange={(e) =>
                  setForm({ ...form, message: e.target.value })
                }
                className="w-full border-b border-gray-300 bg-transparent py-3 text-sm outline-none focus:border-black transition"
              />

              <motion.div
                className={`mt-10 cursor-hover transition-opacity ${
                  isSubmitting
                    ? "opacity-50 pointer-events-none"
                    : "opacity-100"
                }`}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
                onClick={!isSubmitting ? handleSubmit : undefined}
              >
                <NoiseButtonSection
                  text={isSubmitting ? "SENDING..." : "SEND MESSAGE"}
                />
              </motion.div>
            </form>
          </div>
        </motion.div>
      </main>

      {/* Alert Modal */}
      <AlertModal
        open={alert.open}
        message={alert.message}
        onClose={() => setAlert({ open: false, message: "" })}
      />

      <Footer />
    </>
  );
}
