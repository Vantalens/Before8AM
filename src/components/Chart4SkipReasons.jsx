import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Filter, MessageSquareWarning } from 'lucide-react';
import { PosterTriggerButton } from './MotionPrimitives.jsx';

export default function Chart4SkipReasons({ data, onOpenPoster }) {
  const [selectedCohort, setSelectedCohort] = useState('all');
  const chartRef = useRef(null);
  const inView = useInView(chartRef, { once: true, amount: 0.05 });

  const visibleCohorts =
    selectedCohort === 'all'
      ? data.cohorts
      : data.cohorts.filter((c) => c.id === selectedCohort);

  return (
    <div ref={chartRef} className="editorial-card rounded-3xl p-5 sm:p-6">
      {/* 头部与单行筛选胶囊整合，大幅压缩纵向高度 */}
      <div
        className="flex flex-col xl:flex-row xl:items-center justify-between gap-3 pb-4 border-b"
        style={{ borderColor: 'var(--border-ink)' }}
      >
        <div>
          <div className="flex flex-wrap items-center gap-2.5 mb-1">
            <span
              className="inline-block px-2.5 py-0.5 rounded text-xs font-bold tracking-wider"
              style={{ backgroundColor: 'var(--accent-green-soft)', color: 'var(--accent-green)' }}
            >
              {data.badge}
            </span>
            <h3 className="font-editorial text-xl sm:text-2xl font-black leading-tight">
              {data.title}
            </h3>
          </div>
          <p className="text-xs sm:text-[13px]" style={{ color: 'var(--ink-secondary)' }}>
            {data.subtitle}
          </p>
        </div>

        <PosterTriggerButton onClick={() => onOpenPoster(3)} />
      </div>

      {/* 调查样本筛选胶囊 */}
      <div className="mt-3.5 flex flex-wrap items-center gap-1.5">
        <span
          className="inline-flex items-center gap-1 text-xs font-bold shrink-0 mr-1"
          style={{ color: 'var(--ink-muted)' }}
        >
          <Filter className="w-3.5 h-3.5" />
          样本筛选：
        </span>

        <button
          type="button"
          onClick={() => setSelectedCohort('all')}
          className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer border transition-all"
          style={{
            backgroundColor:
              selectedCohort === 'all' ? 'var(--ink-primary)' : 'var(--bg-elevated)',
            color: selectedCohort === 'all' ? 'var(--bg-card)' : 'var(--ink-secondary)',
            borderColor:
              selectedCohort === 'all' ? 'var(--ink-primary)' : 'var(--border-ink)'
          }}
        >
          四组全部并列
        </button>
        {data.cohorts.map((cohort) => {
          const active = selectedCohort === cohort.id;
          const shortMeta = cohort.meta.split(',').pop().trim();
          return (
            <button
              key={cohort.id}
              type="button"
              onClick={() => setSelectedCohort(cohort.id)}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold cursor-pointer border transition-all"
              style={{
                backgroundColor: active ? cohort.color : 'var(--bg-card)',
                color: active ? '#fff' : 'var(--ink-primary)',
                borderColor: active ? cohort.color : 'var(--border-ink)'
              }}
            >
              <span
                className="w-2 h-2 rounded-full shrink-0"
                style={{ backgroundColor: active ? '#fff' : cohort.color }}
              />
              <span>{cohort.name}</span>
              <span className="opacity-75 text-[10px]">({shortMeta})</span>
            </button>
          );
        })}
      </div>

      {/* 宽屏双列（2x3）紧凑矩阵排布：使整张多源对比大图完整收纳进单屏高度内 */}
      <div className="mt-3.5 grid grid-cols-1 lg:grid-cols-2 gap-3">
        {data.reasons.map((reasonObj) => {
          const entries = visibleCohorts
            .filter((c) => reasonObj.values[c.id] !== undefined)
            .map((c) => ({ ...c, val: reasonObj.values[c.id] }));

          if (entries.length === 0) return null;

          return (
            <motion.div
              layout
              key={reasonObj.category}
              className="p-3.5 sm:p-4 rounded-2xl border flex flex-col justify-between gap-2.5"
              style={{
                backgroundColor: 'var(--bg-paper)',
                borderColor: 'var(--border-ink)'
              }}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-editorial text-sm sm:text-[15.5px] font-black">
                  {reasonObj.category}
                </h4>
                <span className="text-[10.5px]" style={{ color: 'var(--ink-muted)' }}>
                  {reasonObj.note}
                </span>
              </div>

              <div className="space-y-1.5">
                {entries.map((entry, idx) => (
                  <div key={entry.id} className="flex items-center gap-2.5">
                    <div
                      className="w-28 sm:w-32 text-[11.5px] font-semibold truncate shrink-0"
                      style={{ color: 'var(--ink-secondary)' }}
                    >
                      {entry.name}
                    </div>
                    <div
                      className="flex-1 h-4 rounded-md overflow-hidden flex items-center"
                      style={{ backgroundColor: 'var(--bg-elevated)' }}
                    >
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: inView ? `${entry.val}%` : 0 }}
                        transition={{
                          duration: 0.75,
                          delay: idx * 0.05,
                          ease: [0.22, 1, 0.36, 1]
                        }}
                        className="h-full rounded-md bar-stripe-pattern"
                        style={{ backgroundColor: entry.color }}
                      />
                    </div>
                    <div
                      className="w-12 text-right font-editorial text-sm font-black tabular-nums shrink-0"
                      style={{ color: entry.color }}
                    >
                      {entry.val.toFixed(1)}%
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* 底部供给侧洞察与来源同行并排，节省纵向空间 */}
      <div
        className="mt-3.5 pt-3 border-t flex flex-col xl:flex-row xl:items-center justify-between gap-2 text-xs"
        style={{ borderColor: 'var(--border-ink)' }}
      >
        <div className="flex items-center gap-2" style={{ color: 'var(--ink-primary)' }}>
          <MessageSquareWarning
            className="w-4 h-4 shrink-0"
            style={{ color: 'var(--accent-amber)' }}
          />
          <span>
            <strong>供给侧共振：</strong>
            {data.extraInsight.replace(/^隐藏线索：/, '')}
          </span>
        </div>
        <div className="text-[11px] font-semibold shrink-0" style={{ color: 'var(--ink-muted)' }}>
          数据来源：{data.source}
        </div>
      </div>
    </div>
  );
}
