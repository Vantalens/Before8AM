import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, AlertCircle, CheckCircle } from 'lucide-react';
import { AnimatedNumber, PosterTriggerButton } from './MotionPrimitives.jsx';

const CATEGORY_COLORS = {
  grain: 'var(--accent-amber)',
  protein: 'var(--accent-red)',
  dairy: 'var(--accent-blue)',
  veg: 'var(--accent-green)'
};

export default function Chart2QualityParadox({ data, onOpenPoster }) {
  const [highlightGroup, setHighlightGroup] = useState('unqualified'); // 'unqualified' | 'qualified'
  const [dayMode, setDayMode] = useState('weekend'); // 'weekday' | 'weekend'

  return (
    <div className="editorial-card rounded-3xl p-5 sm:p-8 mt-10">
      {/* 头部 */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--border-ink)' }}>
        <div>
          <span
            className="inline-block px-2.5 py-1 rounded text-xs font-bold tracking-wider mb-2"
            style={{ backgroundColor: 'var(--accent-amber-soft)', color: 'var(--accent-amber)' }}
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
        <PosterTriggerButton onClick={() => onOpenPoster(1)} />
      </div>

      {/* 左右双图表区 */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mt-6">
        {/* 左：四类食物出现频率 */}
        <div className="lg:col-span-6 p-5 rounded-2xl border" style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}>
          <div className="mb-4">
            <h4 className="font-editorial text-lg font-bold">哪些食物在早餐中更常出现？</h4>
            <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
              四类食物摄入比例（高碳水断层领跑，蔬果垫底）
            </p>
          </div>

          <div className="space-y-4">
            {data.foodTypes.map((food, idx) => {
              const color = CATEGORY_COLORS[food.key] || 'var(--accent-red)';
              return (
                <motion.div
                  key={food.label}
                  whileHover={{ x: 4 }}
                  className="p-3 rounded-xl border transition-colors"
                  style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-ink)' }}
                >
                  <div className="flex items-baseline justify-between gap-2 mb-1.5">
                    <div>
                      <span className="font-bold text-sm">{food.label}</span>
                      <span className="text-[11px] ml-2" style={{ color: 'var(--ink-muted)' }}>
                        {food.examples}
                      </span>
                    </div>
                    <span className="font-editorial text-xl font-black tabular-nums" style={{ color }}>
                      <AnimatedNumber value={food.value} decimals={1} suffix="%" />
                    </span>
                  </div>
                  <div className="h-3.5 rounded-full overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${food.value}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 1, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                      className="h-full rounded-full bar-stripe-pattern"
                      style={{ backgroundColor: color }}
                    />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* 右：一顿早餐包含几类食物 */}
        <div className="lg:col-span-6 p-5 rounded-2xl border flex flex-col justify-between" style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}>
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h4 className="font-editorial text-lg font-bold">一顿早餐包含几类食物？</h4>
                <p className="text-xs mt-0.5" style={{ color: 'var(--ink-muted)' }}>
                  《膳食指南》建议至少包含 3 类及以上食物
                </p>
              </div>

              <div className="inline-flex rounded-full p-0.5 border" style={{ backgroundColor: 'var(--bg-card)', borderColor: 'var(--border-ink)' }}>
                <button
                  type="button"
                  onClick={() => setHighlightGroup('unqualified')}
                  className="px-2.5 py-1 rounded-full text-[11px] font-bold cursor-pointer"
                  style={{
                    backgroundColor: highlightGroup === 'unqualified' ? 'var(--accent-red)' : 'transparent',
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
                    backgroundColor: highlightGroup === 'qualified' ? 'var(--accent-green)' : 'transparent',
                    color: highlightGroup === 'qualified' ? '#fff' : 'var(--ink-secondary)'
                  }}
                >
                  达标 44.8%
                </button>
              </div>
            </div>

            {/* 顶部 100% 构成光谱条 */}
            <div className="h-7 rounded-xl overflow-hidden flex p-1 gap-1 mb-5" style={{ backgroundColor: 'var(--bg-elevated)' }}>
              {data.diversityDist.map((seg) => {
                const isEmphasized =
                  (highlightGroup === 'unqualified' && !seg.qualified) ||
                  (highlightGroup === 'qualified' && seg.qualified);
                return (
                  <motion.div
                    key={seg.label}
                    animate={{ opacity: isEmphasized ? 1 : 0.32 }}
                    style={{
                      width: `${seg.value}%`,
                      backgroundColor: seg.qualified ? 'var(--accent-green)' : 'var(--accent-red)'
                    }}
                    className="h-full rounded-md flex items-center justify-center text-[10px] font-bold text-white tabular-nums"
                  >
                    {seg.value}%
                  </motion.div>
                );
              })}
            </div>

            {/* 四档分类详情条 */}
            <div className="space-y-3">
              {data.diversityDist.map((item, idx) => {
                const isEmphasized =
                  (highlightGroup === 'unqualified' && !item.qualified) ||
                  (highlightGroup === 'qualified' && item.qualified);
                const barColor = item.qualified ? 'var(--accent-green)' : 'var(--accent-red)';
                return (
                  <motion.div
                    key={item.label}
                    animate={{ opacity: isEmphasized ? 1 : 0.48, scale: isEmphasized ? 1 : 0.99 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-24 text-xs font-bold shrink-0">{item.label}</div>
                    <div className="flex-1 h-4 rounded-lg overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${(item.value / 35) * 100}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.9, delay: idx * 0.08 }}
                        className="h-full rounded-lg bar-stripe-pattern"
                        style={{ backgroundColor: barColor }}
                      />
                    </div>
                    <div className="w-14 text-right font-editorial font-black text-base tabular-nums" style={{ color: barColor }}>
                      {item.value}%
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div
            className="mt-5 p-3.5 rounded-xl flex items-start gap-2.5 text-xs leading-relaxed"
            style={{
              backgroundColor: highlightGroup === 'unqualified' ? 'var(--accent-red-soft)' : 'var(--accent-green-soft)'
            }}
          >
            {highlightGroup === 'unqualified' ? (
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-red)' }} />
            ) : (
              <CheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--accent-green)' }} />
            )}
            <span>
              {highlightGroup === 'unqualified'
                ? '1 类（26.5%）+ 2 类（28.8%）合计达 55.3%：超半数人的早餐只是用包子、面包或面条匆忙填饱肚子，缺乏优质蛋白与蔬果纤维。'
                : '仅有 44.8% 的受访者能吃上包含 3 类及以上食物的合格早餐（其中集齐 4 类者仅占 16.6%）。'}
            </span>
          </div>
        </div>
      </div>

      {/* 块 3 深度洞察交互卡：工作日 81.6% vs 周末 70.3% 支撑系统瓦解 */}
      <div className="mt-6 stamp-card rounded-2xl p-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 mt-0.5"
              style={{ backgroundColor: 'var(--accent-blue-soft)', color: 'var(--accent-blue)' }}
            >
              <CalendarDays className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xs font-bold tracking-wider uppercase" style={{ color: 'var(--accent-blue)' }}>
                反直觉数据 · 周末早餐悖论
              </div>
              <h4 className="font-editorial text-lg sm:text-xl font-black mt-0.5">
                周末没了早八压迫，每天吃早餐比例反而跌落 {data.weekendParadox.drop}
              </h4>
              <p className="text-xs sm:text-sm mt-1.5 leading-relaxed max-w-3xl" style={{ color: 'var(--ink-secondary)' }}>
                {data.weekendParadox.insight}
              </p>
            </div>
          </div>

          {/* 工作日 vs 周末交互切换对比 */}
          <div className="flex items-center gap-3 shrink-0 self-start md:self-center">
            <button
              type="button"
              onClick={() => setDayMode('weekday')}
              className="p-3 rounded-xl border-2 text-center min-w-[104px] cursor-pointer transition-all"
              style={{
                backgroundColor: dayMode === 'weekday' ? 'var(--accent-blue-soft)' : 'var(--bg-paper)',
                borderColor: dayMode === 'weekday' ? 'var(--accent-blue)' : 'var(--border-ink)'
              }}
            >
              <div className="text-[11px] font-bold" style={{ color: 'var(--ink-secondary)' }}>工作日每天吃</div>
              <div className="font-editorial text-2xl font-black tabular-nums mt-0.5" style={{ color: 'var(--accent-blue)' }}>
                {data.weekendParadox.weekday}%
              </div>
            </button>
            <span className="font-bold text-sm" style={{ color: 'var(--ink-muted)' }}>→</span>
            <button
              type="button"
              onClick={() => setDayMode('weekend')}
              className="p-3 rounded-xl border-2 text-center min-w-[104px] cursor-pointer transition-all"
              style={{
                backgroundColor: dayMode === 'weekend' ? 'var(--accent-red-soft)' : 'var(--bg-paper)',
                borderColor: dayMode === 'weekend' ? 'var(--accent-red)' : 'var(--border-ink)'
              }}
            >
              <div className="text-[11px] font-bold" style={{ color: 'var(--ink-secondary)' }}>周末每天吃</div>
              <div className="font-editorial text-2xl font-black tabular-nums mt-0.5" style={{ color: 'var(--accent-red)' }}>
                {data.weekendParadox.weekend}%
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t text-[11px] font-semibold" style={{ borderColor: 'var(--border-ink)', color: 'var(--ink-muted)' }}>
        数据来源：{data.source}
      </div>
    </div>
  );
}
