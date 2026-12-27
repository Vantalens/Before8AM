import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView, animate } from 'framer-motion';
import { Image as ImageIcon, ArrowUpRight } from 'lucide-react';

/**
 * 视口触发丝滑跳字计数器（响应迅速，杜绝滚动后长时间停留在半途数字）
 */
export function AnimatedNumber({
  value,
  decimals = 0,
  suffix = '',
  prefix = '',
  duration = 0.75,
  className = ''
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-20px' });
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
export function RevealBlock({ children, delay = 0, y = 20, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * 编辑部 5:7 对称平衡双栏章节叙事组件：
 * - 与下方图表卡片完全同宽（100% 满栅格对齐，消除左右缩进跳变）
 * - 左栏（5列）垂直整合「章节标签 + 大标题 + 核心指标印章卡」，右栏（7列）承载黄金字宽（约34字/行）正文
 * - 左右栏高度自然齐平，彻底消除 200px 空白断层
 */
export function ChapterNarrative({ chapter, index }) {
  return (
    <div className="pt-8 border-t-2" style={{ borderColor: 'var(--border-strong)' }}>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        {/* 左栏 5 列：编号 + 标题 + 核心指标卡 */}
        <RevealBlock className="lg:col-span-5 flex flex-col justify-between gap-5">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span
                className="inline-flex items-center px-2.5 py-0.5 text-[11px] font-bold tracking-[0.16em] uppercase border"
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

            <h2 className="font-editorial text-2xl sm:text-3xl lg:text-[1.95rem] font-black leading-[1.28] tracking-tight">
              {chapter.heading}
            </h2>
          </div>

          {chapter.leadStat && (
            <div
              className="stamp-card p-4 sm:p-5 rounded-2xl relative overflow-hidden"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              <div
                className="absolute top-0 left-0 bottom-0 w-1.5"
                style={{ backgroundColor: 'var(--accent-red)' }}
              />
              <div className="pl-2.5 flex items-center justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-1.5">
                    <span
                      className="font-editorial text-3xl sm:text-4xl font-black tabular-nums leading-none"
                      style={{ color: 'var(--accent-red)' }}
                    >
                      {chapter.leadStat.value}
                    </span>
                    <span
                      className="text-xs sm:text-sm font-bold"
                      style={{ color: 'var(--ink-primary)' }}
                    >
                      {chapter.leadStat.unit}
                    </span>
                  </div>
                  <p className="text-xs mt-2 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                    {chapter.leadStat.caption}
                  </p>
                </div>
              </div>
            </div>
          )}
        </RevealBlock>

        {/* 右栏 7 列：黄金阅读行宽正文（~34–38 汉字/行） */}
        <div className="lg:col-span-7 space-y-4">
          {chapter.paragraphs.map((p, idx) => (
            <RevealBlock key={idx} delay={0.06 * (idx + 1)}>
              <p
                className={`text-[15.5px] sm:text-[16.5px] leading-[1.88] tracking-[0.01em] ${
                  idx === 0
                    ? 'first-letter:text-3xl first-letter:font-editorial first-letter:font-black first-letter:mr-1.5 first-letter:leading-none'
                    : ''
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
export function PosterTriggerButton({ onClick, label = '查看原版手绘海报' }) {
  return (
    <motion.button
      type="button"
      whileHover={{ y: -1.5, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer shrink-0 transition-colors"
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
