import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Image as ImageIcon, ArrowUpRight, Quote } from 'lucide-react';

/**
 * 视口触发丝滑跳字计数器
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 0.7,
  className = ''
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.05 });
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
 * 通用渐显容器
 */
export function RevealBlock({ children, delay = 0, y = 10, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.05 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 宽屏左栏叙事组件（与右侧交互图表并排构成单屏「左文右图」杂志跨页布局）：
 * 充分利用宽屏横向空间，将每个章节的总高度控制在 ~540–620px 内，一屏完整显示不裁切。
 */
export function ChapterSidebar({ chapter, index, pullQuote }) {
  return (
    <RevealBlock className="h-full flex flex-col justify-between gap-4 p-5 sm:p-6 rounded-3xl editorial-card">
      <div>
        <div className="flex items-center justify-between gap-2 mb-2.5">
          <span
            className="inline-flex items-center px-2.5 py-0.5 text-[10.5px] font-bold tracking-[0.14em] uppercase border"
            style={{
              color: 'var(--accent-red)',
              borderColor: 'var(--accent-red)',
              backgroundColor: 'var(--accent-red-soft)'
            }}
          >
            {chapter.kicker}
          </span>
          <span className="font-display-en text-xs font-bold tracking-widest" style={{ color: 'var(--ink-muted)' }}>
            / 0{index}
          </span>
        </div>

        <h2 className="font-editorial text-xl sm:text-2xl xl:text-[1.62rem] font-black leading-[1.26] tracking-tight mb-3.5">
          {chapter.heading}
        </h2>

        {chapter.leadStat && (
          <div
            className="p-3 sm:p-3.5 rounded-2xl border-l-4 mb-3.5 flex items-center gap-3"
            style={{
              backgroundColor: 'var(--bg-elevated)',
              borderLeftColor: 'var(--accent-red)'
            }}
          >
            <div className="shrink-0">
              <span
                className="font-editorial text-2xl sm:text-3xl font-black tabular-nums leading-none"
                style={{ color: 'var(--accent-red)' }}
              >
                {chapter.leadStat.value}
              </span>
              <span className="text-xs font-bold ml-1" style={{ color: 'var(--ink-primary)' }}>
                {chapter.leadStat.unit}
              </span>
            </div>
            <div className="h-7 w-px shrink-0" style={{ backgroundColor: 'var(--border-strong)' }} />
            <p className="text-[11.5px] leading-snug" style={{ color: 'var(--ink-secondary)' }}>
              {chapter.leadStat.caption}
            </p>
          </div>
        )}

        <div className="space-y-2.5">
          {chapter.paragraphs.map((p, idx) => (
            <p
              key={idx}
              className={`text-[14px] xl:text-[14.8px] leading-[1.76] tracking-[0.01em] ${
                idx === 0
                  ? 'first-letter:text-2xl first-letter:font-editorial first-letter:font-black first-letter:mr-1 first-letter:leading-none'
                  : ''
              }`}
              style={{ color: 'var(--ink-primary)' }}
            >
              {p}
            </p>
          ))}
        </div>
      </div>

      {pullQuote && (
        <div
          className="mt-2 p-3.5 rounded-2xl border relative overflow-hidden"
          style={{
            backgroundColor: 'var(--bg-elevated)',
            borderColor: 'var(--border-strong)'
          }}
        >
          <Quote
            className="w-8 h-8 absolute -top-1 -left-1 opacity-15"
            style={{ color: 'var(--accent-red)' }}
          />
          <p className="relative z-10 font-editorial text-sm sm:text-[15px] font-black leading-relaxed">
            “{pullQuote}”
          </p>
        </div>
      )}
    </RevealBlock>
  );
}

/**
 * 查看原版手绘海报触发按钮
 */
export function PosterTriggerButton({ onClick, label = '查看原版手绘海报' }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -1.5, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer shrink-0 transition-colors"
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
