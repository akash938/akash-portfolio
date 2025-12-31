'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

const navItem = {
  rest: { y: 0 },
  hover: { y: -3 },
};

export default function Navbar() {
  return (
    <nav className="w-full bg-black flex items-center justify-evenly py-5 px-10">
      <div className="w-3/4 flex justify-between text-[1rem] font-medium">
        {['Home', 'About', 'Projects', 'Contact'].map((item) => (
          <motion.div
            key={item}
            variants={navItem}
            initial="rest"
            whileHover="hover"
            className="relative"
          >
            <Link
              href={`/${item === 'Home' ? '' : item.toLowerCase()}`}
              className="text-white hover:text-green-500 matrix-text"
            >
              {item}

              {/* underline */}
              <motion.span
                className="absolute left-0 -bottom-1 h-[2px] w-full bg-white-500"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 2 }}
                transition={{ duration: 0.3 }}
                style={{ originX: 0 }}
              />
            </Link>
          </motion.div>
        ))}
      </div>
    </nav>
  );
}
