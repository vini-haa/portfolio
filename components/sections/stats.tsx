'use client';

import { useTranslations } from 'next-intl';
import { motion } from 'framer-motion';
import CountUp from 'react-countup';
import { useState } from 'react';

function CountUpStat({
  end,
  suffix,
  label,
}: {
  end: number;
  suffix: string;
  label: string;
}) {
  const [started, setStarted] = useState(false);

  return (
    <div className="flex flex-col items-center gap-1 px-4 py-2">
      <CountUp
        end={end}
        suffix={suffix}
        duration={2}
        start={0}
        useEasing
        startOnMount={false}
      >
        {({ countUpRef, start }) => (
          <motion.span
            ref={countUpRef}
            className="text-2xl sm:text-3xl md:text-4xl font-display font-bold text-text-primary"
            onViewportEnter={() => {
              if (!started) {
                setStarted(true);
                start();
              }
            }}
          />
        )}
      </CountUp>
      <span className="text-xs sm:text-sm text-text-secondary">{label}</span>
    </div>
  );
}

export function Stats() {
  const t = useTranslations('stats');

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="py-16 px-6"
    >
      <div className="max-w-4xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-0 rounded-xl border border-border bg-bg-secondary/50 overflow-hidden">
          {/* 73% */}
          <div className="flex items-center justify-center border-r border-b md:border-b-0 border-border">
            <CountUpStat end={73} suffix="%" label={t('effort_label')} />
          </div>

          {/* 40% */}
          <div className="flex items-center justify-center border-b md:border-b-0 md:border-r border-border">
            <CountUpStat end={40} suffix="%" label={t('loading_label')} />
          </div>

          {/* 50+ */}
          <div className="flex items-center justify-center border-r border-border">
            <CountUpStat end={50} suffix="+" label={t('users_label')} />
          </div>

          {/* Languages */}
          <div className="flex flex-col items-center gap-1 px-4 py-4 justify-center">
            <span className="text-lg sm:text-xl md:text-2xl font-display font-bold text-text-primary">
              <span className="text-accent">Python</span>
              {' · '}
              <span className="text-accent">SQL</span>
              {' · '}
              <span className="text-accent">Power BI</span>
            </span>
            <span className="text-xs sm:text-sm text-text-secondary">
              {t('languages_label')}
            </span>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
