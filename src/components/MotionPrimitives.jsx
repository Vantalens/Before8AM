import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Image as ImageIcon, ArrowUpRight } from 'lucide-react';

/**
 * 视口触发丝滑跳字计数器（支持小数与前后缀）
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 1.35,
  className = ''
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-60px' });
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(0, Number(value), {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (latest) => setDisplay(latest)
    });
    return () => controls.stop();
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  );
}

/**
 * 通用章节渐显容器
 */
export function RevealBlock({ children, delay = 0, y = 28, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-70px' }}
      transition={{ duration: 0.72, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 报刊风章节头部与正文排版组件
 */
export function ChapterNarrative({ chapter, index }) {
  return (
    <div className="max-w-4xl mx-auto">
      <RevealBlock>
        <div className="flex flex-wrap items-center gap-3 mb-4">
          <span
            className="inline-flex items-center px-3 py-1 text-xs font-bold tracking-[0.2em] uppercase border-2"
            style={{
              color: 'var(--accent-red)',
              borderColor: 'var(--accent-red)',
              backgroundColor: 'var(--accent-red-soft)',
              transform: 'rotate(-1deg)'
            }}
          >
            {chapter.kicker}
          </span>
          <div className="h-px flex-1 min-w-[60px]" style={{ backgroundColor: 'var(--border-strong)' }} />
          <span className="font-display-en text-xs tracking-widest" style={{ color: 'var(--ink-muted)' }}>
            SECTION 0{index}
          </span>
        </div>

        <h2 className="font-editorial text-3xl sm:text-4xl md:text-[2.65rem] font-black leading-[1.22] tracking-tight mb-6">
          {chapter.heading}
        </h2>
      </RevealBlock>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 items-start">
        {chapter.leadStat && (
          <RevealBlock delay={0.1} className="md:col-span-4">
            <div
              className="stamp-card p-5 rounded-xl relative overflow-hidden"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <div
                className="absolute top-0 left-0 bottom-0 w-1.5"
                style={{ backgroundColor: 'var(--accent-red)' }}
              />
              <div className="pl-2">
                <div className="flex items-baseline gap-1.5">
                  <span
                    className="font-editorial text-4xl sm:text-5xl font-black tabular-nums"
                    style={{ color: 'var(--accent-red)' }}
                  >
                    {chapter.leadStat.value}
                  </span>
                  <span
                    className="text-sm font-bold tracking-wide"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {chapter.leadStat.unit}
                  </span>
                </div>
                <p className="text-xs sm:text-sm mt-2.5 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                  {chapter.leadStat.caption}
                </p>
              </div>
            </div>
          </RevealBlock>
        )}

        <div className={`${chapter.leadStat ? 'md:col-span-8' : 'md:col-span-12'} space-y-4`}>
          {chapter.paragraphs.map((p, idx) => (
            <RevealBlock key={idx} delay={0.08 * (idx + 1)}>
              <p
                className={`text-base sm:text-[1.08rem] leading-[1.9] tracking-[0.01em] ${
                  idx === 0 ? 'first-letter:text-3xl first-letter:font-editorial first-letter:font-black first-letter:mr-1' : ''
                }`}
                style={{ color: 'var(--ink-primary)' }}
              >
                {p}
              </p>
            </RevealBlock>
          ))}
        </div>
      </div>
    </div>
  );
}

/**
 * 查看原版手绘海报触发按钮
 */
export function PosterTriggerButton({ onClick, label = '查看小组手绘原版海报' }) {
  return (
    <motion.button
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-colors"
      style={{
        backgroundColor: 'var(--bg-elevated)',
        color: 'var(--ink-primary)',
        border: '1px solid var(--border-strong)'
      }}
    >
      <ImageIcon className="w-3.5 h-3.5" style={{ color: 'var(--accent-red)' }} />
      <span>{label}</span>
      <ArrowUpRight className="w-3.5 h-3.5 opacity-70" />
    </motion.button>
  );
}
