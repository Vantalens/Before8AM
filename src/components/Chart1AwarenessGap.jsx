import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Timer, Info } from 'lucide-react';
import { AnimatedNumber, PosterTriggerButton } from './MotionPrimitives.jsx';

export default function Chart1AwarenessGap({ data, onOpenPoster }) {
  const [matrixMode, setMatrixMode] = useState('both');
  const [surveyYear, setSurveyYear] = useState('2018');
  const chartRef = useRef(null);
  const inView = useInView(chartRef, { once: true, amount: 0.05 });

  const cells = Array.from({ length: 100 }, (_, i) => i);

  const getCellColor = (idx) => {
    if (matrixMode === 'aware') {
      return idx < 96 ? 'var(--accent-blue)' : 'var(--border-ink)';
    }
    if (matrixMode === 'skip') {
      return idx < 35 ? 'var(--accent-red)' : 'var(--border-ink)';
    }
    if (idx < 35) return 'var(--accent-red)';
    if (idx < 96) return 'var(--accent-blue)';
    return 'var(--border-strong)';
  };

  return (
    <div ref={chartRef} className="h-full editorial-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
      {/* 图表头部 */}
      <div
        className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-4 border-b"
        style={{ borderColor: 'var(--border-ink)' }}
      >
        <div>
          <span
            className="inline-block px-2.5 py-0.5 rounded text-xs font-bold tracking-wider mb-1.5"
            style={{ backgroundColor: 'var(--accent-red-soft)', color: 'var(--accent-red)' }}
          >
            {data.badge}
          </span>
          <h3 className="font-editorial text-xl sm:text-2xl font-black leading-tight">
            {data.title}
          </h3>
          <p className="text-xs sm:text-[13.5px] mt-1" style={{ color: 'var(--ink-secondary)' }}>
            {data.subtitle}
          </p>
        </div>
        <PosterTriggerButton onClick={() => onOpenPoster(0)} />
      </div>

      {/* 双面板等高并置：左 百人矩阵（图文左右紧凑排布） + 右 不规律原因与速食仪表 */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 my-4 items-stretch flex-1">
        {/* 左面板：认知与行为并置 */}
        <div
          className="xl:col-span-6 p-4 rounded-2xl border flex flex-col justify-between"
          style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h4 className="font-editorial text-base sm:text-lg font-bold">
              认知与行为的并置（百人样本）
            </h4>
            <div
              className="inline-flex rounded-full p-0.5 border"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-ink)' }}
            >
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

          {/* 10x10 紧凑点阵 + 图例横向组合，消除纵向高度膨胀 */}
          <div className="flex flex-col sm:flex-row items-center gap-5 my-auto py-1">
            <div className="grid grid-cols-10 gap-1.5 w-[178px] sm:w-[188px] shrink-0">
              {cells.map((idx) => (
                <motion.div
                  key={idx}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={
                    inView
                      ? {
                          scale: 1,
                          opacity: 1,
                          backgroundColor: getCellColor(idx)
                        }
                      : {}
                  }
                  transition={{
                    delay: (idx % 10) * 0.012 + Math.floor(idx / 10) * 0.012,
                    duration: 0.28
                  }}
                  className="aspect-square rounded-[4px]"
                />
              ))}
            </div>

            <div className="flex-1 w-full space-y-4">
              {data.juxtaposition.map((bar, idx) => (
                <div key={idx}>
                  <div className="flex items-baseline justify-between gap-2 text-xs mb-1">
                    <span className="font-bold leading-snug" style={{ color: 'var(--ink-primary)' }}>
                      {bar.tag}
                    </span>
                    <span
                      className="font-editorial text-2xl font-black tabular-nums shrink-0 leading-none"
                      style={{ color: bar.color }}
                    >
                      <AnimatedNumber value={bar.value} suffix="%" />
                    </span>
                  </div>
                  <p className="text-[11px] mb-1.5 leading-snug" style={{ color: 'var(--ink-secondary)' }}>
                    {bar.label}
                  </p>
                  <div
                    className="h-3 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: inView ? `${bar.value}%` : 0 }}
                      transition={{ duration: 0.8, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bar-stripe-pattern"
                      style={{ backgroundColor: bar.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-4 pt-3 border-t flex items-center justify-between text-[11px]"
            style={{ borderColor: 'var(--border-ink)', color: 'var(--ink-muted)' }}
          >
            <span>■ 红格：35% 未能每天吃早餐</span>
            <span>■ 蓝格：知晓危害且规律就餐</span>
          </div>
        </div>

        {/* 右面板：不规律原因 + 81% 速食压缩卡（上下紧密衔接无断层） */}
        <div className="xl:col-span-6 flex flex-col justify-between gap-3.5">
          <div
            className="p-4 sm:p-5 rounded-2xl border flex-1 flex flex-col justify-between"
            style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
              <h4 className="font-editorial text-base sm:text-lg font-bold">
                不规律吃早餐的原因
              </h4>
              <div
                className="inline-flex rounded-full p-0.5 border"
                style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-ink)' }}
              >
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
              <div className="space-y-3 my-auto">
                {data.reasons2018.map((r, i) => (
                  <div key={r.label}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-semibold">{r.label}</span>
                      <span
                        className="font-editorial text-lg font-black tabular-nums"
                        style={{ color: r.highlight ? 'var(--accent-red)' : 'var(--ink-secondary)' }}
                      >
                        {r.value}%
                      </span>
                    </div>
                    <div
                      className="h-3.5 rounded-lg overflow-hidden"
                      style={{ backgroundColor: 'var(--bg-elevated)' }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: inView ? `${r.value}%` : 0 }}
                        transition={{ duration: 0.75, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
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
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3.5 rounded-xl border-2 border-dashed my-auto"
                style={{ borderColor: 'var(--accent-red)', backgroundColor: 'var(--accent-red-soft)' }}
              >
                <div className="flex items-baseline gap-2.5">
                  <span
                    className="font-editorial text-3xl sm:text-4xl font-black tabular-nums"
                    style={{ color: 'var(--accent-red)' }}
                  >
                    {data.callout2022.value}
                  </span>
                  <span className="text-xs font-bold">{data.callout2022.title}</span>
                </div>
                <p className="text-xs mt-2 leading-relaxed" style={{ color: 'var(--ink-primary)' }}>
                  {data.callout2022.desc}
                </p>
              </motion.div>
            )}
          </div>

          {/* 81% ≤ 15 分钟速食压缩仪表卡 */}
          <div className="stamp-card rounded-2xl p-4 flex items-center gap-3.5">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center shrink-0"
              style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
            >
              <Timer className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-baseline gap-2">
                <span
                  className="font-editorial text-2xl font-black tabular-nums leading-none"
                  style={{ color: 'var(--accent-amber)' }}
                >
                  <AnimatedNumber value={data.fastEatingRate} suffix="%" />
                </span>
                <span className="text-xs font-bold">受访者早餐耗时 ≤ 15 分钟</span>
              </div>
              <p className="text-[11.5px] mt-1 leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                不仅缺席者归因于「没时间」（49% → 53.9%），即便吃上早饭的人也有超八成沦为极致速食。
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 底部方法论注释与数据来源 */}
      <div
        className="pt-3 border-t text-[11px] space-y-0.5 leading-relaxed"
        style={{ borderColor: 'var(--border-ink)', color: 'var(--ink-muted)' }}
      >
        <p className="flex items-start gap-1.5">
          <Info className="w-3.5 h-3.5 shrink-0 mt-0.5" />
          <span>{data.methodNote}</span>
        </p>
        <p className="font-semibold">数据来源：{data.source}</p>
      </div>
    </div>
  );
}
