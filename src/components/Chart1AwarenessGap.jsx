import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Timer, Info } from 'lucide-react';
import { AnimatedNumber, PosterTriggerButton } from './MotionPrimitives.jsx';

export default function Chart1AwarenessGap({ data, onOpenPoster }) {
  // matrixMode: 'both' (并置裂谷) | 'aware' (96% 知道危害) | 'skip' (35% 吃不上)
  const [matrixMode, setMatrixMode] = useState('both');
  // surveyYear: '2018' | '2022'
  const [surveyYear, setSurveyYear] = useState('2018');

  const cells = Array.from({ length: 100 }, (_, i) => i);

  const getCellColor = (idx) => {
    if (matrixMode === 'aware') {
      return idx < 96 ? 'var(--accent-blue)' : 'var(--border-ink)';
    }
    if (matrixMode === 'skip') {
      return idx < 35 ? 'var(--accent-red)' : 'var(--border-ink)';
    }
    // 并置模式：前 35 个代表「不能每天吃早餐 (35%)」，35..95 代表「知晓危害且规律就餐」，96..99 代表「未充分知晓 (4%)」
    if (idx < 35) return 'var(--accent-red)';
    if (idx < 96) return 'var(--accent-blue)';
    return 'var(--border-strong)';
  };

  return (
    <div className="editorial-card rounded-3xl p-5 sm:p-8 mt-10">
      {/* 图表头部 */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--border-ink)' }}>
        <div>
          <span
            className="inline-block px-2.5 py-1 rounded text-xs font-bold tracking-wider mb-2"
            style={{ backgroundColor: 'var(--accent-red-soft)', color: 'var(--accent-red)' }}
          >
            {data.badge}
          </span>
          <h3 className="font-editorial text-2xl sm:text-3xl font-black leading-tight">
            {data.title}
          </h3>
          <p className="text-xs sm:text-sm mt-1.5" style={{ color: 'var(--ink-secondary)' }}>
            {data.subtitle}
          </p>
        </div>
        <PosterTriggerButton onClick={() => onOpenPoster(0)} />
      </div>

      {/* 双面板主体：左 百人知行并置矩阵 + 右 不规律原因与年份对照 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mt-6">
        {/* 左面板：认知与行为的并置 */}
        <div className="lg:col-span-6 p-5 rounded-2xl border" style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}>
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="font-editorial text-lg font-bold">认知与行为的并置（百人缩影）</h4>
            <div className="inline-flex rounded-full p-0.5 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-ink)' }}>
              {[
                { id: 'both', label: '知行反差' },
                { id: 'aware', label: '96% 知危害' },
                { id: 'skip', label: '35% 吃不上' }
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMatrixMode(tab.id)}
                  className="px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer transition-colors"
                  style={{
                    backgroundColor: matrixMode === tab.id ? 'var(--ink-primary)' : 'transparent',
                    color: matrixMode === tab.id ? 'var(--bg-card)' : 'var(--ink-secondary)'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* 10x10 动态点阵 */}
          <div className="grid grid-cols-10 gap-1.5 sm:gap-2 max-w-[310px] mx-auto my-4">
            {cells.map((idx) => (
              <motion.div
                key={idx}
                initial={{ scale: 0, opacity: 0 }}
                whileInView={{ scale: 1, opacity: 1 }}
                viewport={{ once: true }}
                animate={{
                  backgroundColor: getCellColor(idx),
                  scale: matrixMode === 'both' && idx < 35 ? [1, 1.08, 1] : 1
                }}
                transition={{
                  delay: (idx % 10) * 0.018 + Math.floor(idx / 10) * 0.018,
                  duration: 0.35
                }}
                className="aspect-square rounded-md shadow-2xs"
                title={
                  idx < 35
                    ? '不能做到每天吃早餐 (35%)'
                    : idx < 96
                    ? '清楚认知不吃早餐对健康有害 (96%)'
                    : '其他受访者 (4%)'
                }
              />
            ))}
          </div>

          {/* 两条核心对比条 */}
          <div className="space-y-3.5 mt-5">
            {data.juxtaposition.map((bar, idx) => (
              <div key={idx}>
                <div className="flex items-baseline justify-between gap-2 text-xs mb-1">
                  <span className="font-semibold" style={{ color: 'var(--ink-primary)' }}>
                    {bar.label}
                  </span>
                  <span className="font-editorial text-xl font-black tabular-nums shrink-0" style={{ color: bar.color }}>
                    <AnimatedNumber value={bar.value} suffix="%" />
                  </span>
                </div>
                <div className="h-3.5 rounded-full overflow-hidden p-0.5" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${bar.value}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.05, delay: idx * 0.15, ease: [0.22, 1, 0.36, 1] }}
                    className="h-full rounded-full bar-stripe-pattern"
                    style={{ backgroundColor: bar.color }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* 右面板：不规律吃早餐的原因 + 2018/2022 双调查印证 */}
        <div className="lg:col-span-6 flex flex-col justify-between gap-4">
          <div className="p-5 rounded-2xl border" style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}>
            <div className="flex items-center justify-between gap-2 mb-4">
              <h4 className="font-editorial text-lg font-bold">不规律吃早餐的原因</h4>
              <div className="inline-flex rounded-full p-0.5 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-ink)' }}>
                <button
                  type="button"
                  onClick={() => setSurveyYear('2018')}
                  className="px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer"
                  style={{
                    backgroundColor: surveyYear === '2018' ? 'var(--accent-red)' : 'transparent',
                    color: surveyYear === '2018' ? '#fff' : 'var(--ink-secondary)'
                  }}
                >
                  2018 营养学会
                </button>
                <button
                  type="button"
                  onClick={() => setSurveyYear('2022')}
                  className="px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer"
                  style={{
                    backgroundColor: surveyYear === '2022' ? 'var(--accent-red)' : 'transparent',
                    color: surveyYear === '2022' ? '#fff' : 'var(--ink-secondary)'
                  }}
                >
                  2022 疾控白皮书
                </button>
              </div>
            </div>

            {surveyYear === '2018' ? (
              <div className="space-y-4">
                {data.reasons2018.map((r, i) => (
                  <div key={r.label}>
                    <div className="flex items-center justify-between text-xs sm:text-sm mb-1.5">
                      <span className="font-semibold">{r.label}</span>
                      <span
                        className="font-editorial text-xl font-black tabular-nums"
                        style={{ color: r.highlight ? 'var(--accent-red)' : 'var(--ink-secondary)' }}
                      >
                        {r.value}%
                      </span>
                    </div>
                    <div className="h-4 rounded-lg overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${r.value}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-lg bar-stripe-pattern"
                        style={{
                          backgroundColor: r.highlight ? 'var(--accent-red)' : 'var(--ink-muted)'
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 rounded-xl border-2 border-dashed"
                style={{ borderColor: 'var(--accent-red)', backgroundColor: 'var(--accent-red-soft)' }}
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-editorial text-4xl sm:text-5xl font-black tabular-nums" style={{ color: 'var(--accent-red)' }}>
                    {data.callout2022.value}
                  </span>
                  <span className="text-xs sm:text-sm font-bold">
                    {data.callout2022.title}
                  </span>
                </div>
                <p className="text-xs sm:text-sm mt-2.5 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {data.callout2022.desc}
                </p>
              </motion.div>
            )}
          </div>

          {/* 81% ≤ 15 分钟速食压缩仪表卡 */}
          <div className="stamp-card rounded-2xl p-4 sm:p-5 flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
            >
              <Timer className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span className="font-editorial text-2xl sm:text-3xl font-black tabular-nums" style={{ color: 'var(--accent-amber)' }}>
                  <AnimatedNumber value={data.fastEatingRate} suffix="%" />
                </span>
                <span className="text-xs font-bold">早餐耗时在 15 分钟以内</span>
              </div>
              <p className="text-xs mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                不仅不吃的人归咎于「没时间」（49% → 53.9%），即便吃上早餐的人，也有超八成被严重压缩成匆忙吞咽的速食行为。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 底部方法论注释与数据来源 */}
      <div className="mt-6 pt-4 border-t text-[11px] space-y-1 leading-relaxed" style={{ borderColor: 'var(--border-ink)', color: 'var(--ink-muted)' }}>
        <p className="flex items-start gap-1.5">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{data.methodNote}</span>
        </p>
        <p className="font-semibold">数据来源：{data.source}</p>
      </div>
    </div>
  );
}
