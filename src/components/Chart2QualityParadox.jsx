import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { CalendarDays, AlertCircle, CheckCircle } from 'lucide-react';
import { AnimatedNumber, PosterTriggerButton } from './MotionPrimitives.jsx';

const CATEGORY_COLORS = {
  grain: 'var(--accent-amber)',
  protein: 'var(--accent-red)',
  dairy: 'var(--accent-blue)',
  veg: 'var(--accent-green)'
};

export default function Chart2QualityParadox({ data, onOpenPoster }) {
  const [highlightGroup, setHighlightGroup] = useState('unqualified');
  const [dayMode, setDayMode] = useState('weekend');
  const chartRef = useRef(null);
  const inView = useInView(chartRef, { once: true, margin: '-40px' });

  return (
    <div ref={chartRef} className="editorial-card rounded-3xl p-5 sm:p-7 mt-7">
      {/* 头部 */}
      <div
        className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 pb-5 border-b"
        style={{ borderColor: 'var(--border-ink)' }}
      >
        <div>
          <span
            className="inline-block px-2.5 py-0.5 rounded text-xs font-bold tracking-wider mb-1.5"
            style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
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
        <PosterTriggerButton onClick={() => onOpenPoster(1)} />
      </div>

      {/* 左右双图表等高区（统一容器级触发，消除上下条形异步与内部空洞） */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 mt-5 items-stretch">
        {/* 左：四类食物出现频率（统一 0–100% 标尺） */}
        <div
          className="lg:col-span-6 p-4 sm:p-5 rounded-2xl border flex flex-col justify-between"
          style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}
        >
          <div className="mb-3.5 flex items-baseline justify-between gap-2">
            <div>
              <h4 className="font-editorial text-base sm:text-lg font-bold">
                哪些食物在早餐中更常出现？
              </h4>
              <p className="text-[11.5px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                四类食物摄入比例（横轴标尺：0% — 100%）
              </p>
            </div>
          </div>

          <div className="space-y-3 my-auto">
            {data.foodTypes.map((food, idx) => {
              const color = CATEGORY_COLORS[food.key] || 'var(--accent-red)';
              return (
                <div
                  key={food.label}
                  className="p-2.5 sm:p-3 rounded-xl border"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-ink)' }}
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <div className="min-w-0 truncate">
                      <span className="font-bold text-xs sm:text-sm">{food.label}</span>
                      <span className="text-[11px] ml-2" style={{ color: 'var(--ink-muted)' }}>
                        {food.examples}
                      </span>
                    </div>
                    <span
                      className="font-editorial text-lg sm:text-xl font-black tabular-nums shrink-0 leading-none"
                      style={{ color }}
                    >
                      <AnimatedNumber value={food.value} decimals={1} suffix="%" />
                    </span>
                  </div>
                  <div
                    className="h-3 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: inView ? `${food.value}%` : 0 }}
                      transition={{ duration: 0.8, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bar-stripe-pattern"
                      style={{ backgroundColor: color }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 右：一顿早餐包含几类食物（同样采用诚实的 0–100% 比例 + 2x2 对比矩阵卡，彻底消除视觉比例失真与空白） */}
        <div
          className="lg:col-span-6 p-4 sm:p-5 rounded-2xl border flex flex-col justify-between"
          style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3.5">
            <div>
              <h4 className="font-editorial text-base sm:text-lg font-bold">
                一顿早餐包含几类食物？
              </h4>
              <p className="text-[11.5px] mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                《膳食指南》建议至少含 3 类食物
              </p>
            </div>

            <div
              className="inline-flex rounded-full p-0.5 border"
              style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-ink)' }}
            >
              <button
                type="button"
                onClick={() => setHighlightGroup('unqualified')}
                className="px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer"
                style={{
                  backgroundColor:
                    highlightGroup === 'unqualified' ? 'var(--accent-red)' : 'transparent',
                  color: highlightGroup === 'unqualified' ? '#fff' : 'var(--ink-secondary)'
                }}
              >
                未达标 55.3%
              </button>
              <button
                type="button"
                onClick={() => setHighlightGroup('qualified')}
                className="px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer"
                style={{
                  backgroundColor:
                    highlightGroup === 'qualified' ? 'var(--accent-green)' : 'transparent',
                  color: highlightGroup === 'qualified' ? '#fff' : 'var(--ink-secondary)'
                }}
              >
                达标 44.8%
              </button>
            </div>
          </div>

          {/* 100% 全量构成光谱条 */}
          <div className="mb-3.5">
            <div className="flex justify-between text-[11px] font-bold mb-1">
              <span style={{ color: 'var(--accent-red)' }}>← 1–2 类未达标合计 55.3%</span>
              <span style={{ color: 'var(--accent-green)' }}>3–4 类达标合计 44.8% →</span>
            </div>
            <div
              className="h-8 rounded-xl overflow-hidden flex p-1 gap-1"
              style={{ backgroundColor: 'var(--bg-elevated)' }}
            >
              {data.diversityDist.map((seg) => {
                const isEmphasized =
                  (highlightGroup === 'unqualified' && !seg.qualified) ||
                  (highlightGroup === 'qualified' && seg.qualified);
                return (
                  <motion.div
                    key={seg.label}
                    animate={{ opacity: isEmphasized ? 1 : 0.35 }}
                    style={{
                      width: `${seg.value}%`,
                      backgroundColor: seg.qualified ? 'var(--accent-green)' : 'var(--accent-red)'
                    }}
                    className="h-full rounded-md flex items-center justify-center text-[11px] font-bold text-white tabular-nums"
                  >
                    {seg.value}%
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* 2x2 均衡指标格（与左侧 4 行高度严丝合缝匹配，采用真实 0-100% 迷你进度条） */}
          <div className="grid grid-cols-2 gap-2.5 my-auto">
            {data.diversityDist.map((item, idx) => {
              const isEmphasized =
                (highlightGroup === 'unqualified' && !item.qualified) ||
                (highlightGroup === 'qualified' && item.qualified);
              const barColor = item.qualified ? 'var(--accent-green)' : 'var(--accent-red)';
              return (
                <motion.div
                  key={item.label}
                  animate={{ opacity: isEmphasized ? 1 : 0.5 }}
                  className="p-3 rounded-xl border"
                  style={{
                    backgroundColor: 'var(--bg-card)',
                    borderColor: isEmphasized ? barColor : 'var(--border-ink)'
                  }}
                >
                  <div className="flex items-center justify-between gap-1 mb-1.5">
                    <span className="text-xs font-bold">{item.label}</span>
                    <span
                      className="text-[10px] px-1.5 py-0.5 rounded font-bold"
                      style={{
                        backgroundColor: item.qualified
                          ? 'var(--accent-green-soft)'
                          : 'var(--accent-red-soft)',
                        color: barColor
                      }}
                    >
                      {item.qualified ? '达标' : '偏单一'}
                    </span>
                  </div>
                  <div
                    className="font-editorial text-2xl font-black tabular-nums leading-none mb-2"
                    style={{ color: barColor }}
                  >
                    {item.value}%
                  </div>
                  <div
                    className="h-2 rounded-full overflow-hidden"
                    style={{ backgroundColor: 'var(--bg-elevated)' }}
                  >
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: inView ? `${item.value}%` : 0 }}
                      transition={{ duration: 0.75, delay: idx * 0.07 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: barColor }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>

          <div
            className="mt-3.5 p-3 rounded-xl flex items-start gap-2 text-xs leading-relaxed"
            style={{
              backgroundColor:
                highlightGroup === 'unqualified'
                  ? 'var(--accent-red-soft)'
                  : 'var(--accent-green-soft)'
            }}
          >
            {highlightGroup === 'unqualified' ? (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
            ) : (
              <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-green)' }} />
            )}
            <span>
              {highlightGroup === 'unqualified'
                ? '超半数人（55.3%）早餐仅靠 1–2 类高碳水匆忙填肚，缺失优质蛋白与蔬果膳食纤维。'
                : '仅 44.8% 受访者达到 3 类及以上膳食标准（集齐 4 类者仅 16.6%）。'}
            </span>
          </div>
        </div>
      </div>

      {/* 周末早餐悖论卡片 */}
      <div className="mt-5 stamp-card rounded-2xl p-4 sm:p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3">
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: 'var(--accent-blue-soft)', color: 'var(--accent-blue)' }}
            >
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <div
                className="text-[11px] font-bold tracking-wider uppercase"
                style={{ color: 'var(--accent-blue)' }}
              >
                反直觉发现 · 周末早餐悖论
              </div>
              <h4 className="font-editorial text-base sm:text-lg font-black mt-0.5">
                周末没了早八压迫，每天吃早餐比例反而跌落 {data.weekendParadox.drop}
              </h4>
              <p
                className="text-xs mt-1 leading-relaxed max-w-2xl"
                style={{ color: 'var(--ink-secondary)' }}
              >
                {data.weekendParadox.insight}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0 self-start md:self-center">
            <button
              type="button"
              onClick={() => setDayMode('weekday')}
              className="py-2.5 px-3.5 rounded-xl border-2 text-center min-w-[98px] cursor-pointer transition-all"
              style={{
                backgroundColor:
                  dayMode === 'weekday' ? 'var(--accent-blue-soft)' : 'var(--bg-paper)',
                borderColor: dayMode === 'weekday' ? 'var(--accent-blue)' : 'var(--border-ink)'
              }}
            >
              <div className="text-[11px] font-bold" style={{ color: 'var(--ink-secondary)' }}>
                工作日每天吃
              </div>
              <div
                className="font-editorial text-xl sm:text-2xl font-black tabular-nums mt-0.5"
                style={{ color: 'var(--accent-blue)' }}
              >
                {data.weekendParadox.weekday}%
              </div>
            </button>
            <span className="font-bold text-sm" style={{ color: 'var(--ink-muted)' }}>
              →
            </span>
            <button
              type="button"
              onClick={() => setDayMode('weekend')}
              className="py-2.5 px-3.5 rounded-xl border-2 text-center min-w-[98px] cursor-pointer transition-all"
              style={{
                backgroundColor:
                  dayMode === 'weekend' ? 'var(--accent-red-soft)' : 'var(--bg-paper)',
                borderColor: dayMode === 'weekend' ? 'var(--accent-red)' : 'var(--border-ink)'
              }}
            >
              <div className="text-[11px] font-bold" style={{ color: 'var(--ink-secondary)' }}>
                周末每天吃
              </div>
              <div
                className="font-editorial text-xl sm:text-2xl font-black tabular-nums mt-0.5"
                style={{ color: 'var(--accent-red)' }}
              >
                {data.weekendParadox.weekend}%
              </div>
            </button>
          </div>
        </div>
      </div>

      <div
        className="mt-4 pt-3.5 border-t text-[11px] font-semibold"
        style={{ borderColor: 'var(--border-ink)', color: 'var(--ink-muted)' }}
      >
        数据来源：{data.source}
      </div>
    </div>
  );
}
