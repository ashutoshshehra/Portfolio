import { motion } from 'framer-motion';
import { EASE_EDITORIAL, VIEWPORT_ONCE } from '../../lib/motion';
import { cn } from '../../lib/utils';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  titleLead: string;
  titleItalic?: string;
  description?: string;
  className?: string;
  rightSlot?: React.ReactNode;
}

export function SectionHeader({
  index,
  eyebrow,
  titleLead,
  titleItalic,
  description,
  className,
  rightSlot,
}: SectionHeaderProps) {
  return (
    <div className={cn('mb-12 md:mb-16', className)}>
      <div className="mb-7 flex items-center justify-between gap-4 border-t border-hairline pt-5">
        <div className="flex items-center gap-3">
          <span className="meta-label text-accent">[{index}]</span>
          <span className="meta-label text-ink-secondary">{eyebrow}</span>
        </div>
        {rightSlot}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <motion.h2
          initial={{ opacity: 0.92, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={VIEWPORT_ONCE}
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="display-section lg:col-span-8 text-ink"
        >
          {titleLead}{' '}
          {titleItalic && (
            <span className="font-editorial font-normal italic tracking-[-0.01em] text-accent">
              {titleItalic}
            </span>
          )}
        </motion.h2>

        {description && (
          <motion.p
            initial={{ opacity: 0.92, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={VIEWPORT_ONCE}
            transition={{ duration: 0.52, delay: 0.06, ease: EASE_EDITORIAL }}
            className="text-sm leading-relaxed text-ink-secondary md:text-[0.98rem] lg:col-span-4 lg:max-w-md lg:justify-self-end"
          >
            {description}
          </motion.p>
        )}
      </div>
    </div>
  );
}
