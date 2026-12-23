import { motion } from 'framer-motion';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion';

const SYSTEM_METRICS = [
  { value: 'Java 21', label: 'Primary Backend Runtime' },
  { value: '07', label: 'VoltGrid Microservices' },
  { value: '07', label: 'Vehicle Rental Services' },
  { value: '7.0', label: 'CGPA through 3rd Year' },
];

export function Manifesto() {
  return (
    <section
      id="systems"
      className="scroll-mt-24 border-b border-hairline bg-band py-16 md:py-24"
    >
      <div className="layout-shell">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 md:gap-10">
          {SYSTEM_METRICS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0.92, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={VIEWPORT_ONCE}
              transition={{ duration: 0.5, delay: idx * 0.05, ease: EASE_EDITORIAL }}
              className="border-l border-hairline pl-5 first:border-l-0 first:pl-0 md:first:border-l md:first:pl-5"
            >
              <span className="font-display block text-[clamp(2rem,3.6vw,3.1rem)] font-bold leading-none tracking-[-0.04em] text-ink">
                {item.value}
              </span>
              <span className="mt-2.5 block text-xs text-ink-secondary md:text-sm">
                {item.label}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
