import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Filter, MessageSquareWarning } from 'lucide-react';
import { PosterTriggerButton } from './MotionPrimitives.jsx';

export default function Chart4SkipReasons({ data, onOpenPoster }) {
  const [selectedCohort, setSelectedCohort] = useState('all');

  const visibleCohorts =
    selectedCohort === 'all'
      ? data.cohorts
      : data.cohorts.filter((c) => c.id === selectedCohort);

  return (
    <div className="editorial-card rounded-3xl p-5 sm:p-8 mt-10">
      {/* 头部 */}
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b" style={{ borderColor: 'var(--border-ink)' }}>
        <div>
          <span
            className="inline-block px-2.5 py-1 rounded text-xs font-bold tracking-wider mb-2"
            style={{ backgroundColor: 'var(--accent-green-soft)', color: 'var(--accent-green)' }}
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
        <PosterTriggerButton onClick={() => onOpenPoster(3)} />
      </div>

      {/* 调查样本筛选胶囊 */}
      <div className="mt-5 flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1 text-xs font-bold mr-1" style={{ color: 'var(--ink-muted)' }}>
          <Filter className="w-3.5 h-3.5" />
          筛选样本：
        </span>
        <button
          type="button"
          onClick={() => setSelectedCohort('all')}
          className="px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition-all"
          style={{
            backgroundColor: selectedCohort === 'all' ? 'var(--ink-primary)' : 'var(--bg-elevated)',
            color: selectedCohort === 'all' ? 'var(--bg-card)' : 'var(--ink-secondary)'
          }}
        >
          四组样本全部并列
        </button>
        {data.cohorts.map((cohort) => {
          const active = selectedCohort === cohort.id;
          return (
            <button
              key={cohort.id}
              type="button"
              onClick={() => setSelectedCohort(cohort.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer border transition-all"
              style={{
                backgroundColor: active ? cohort.color : 'var(--bg-card)',
                color: active ? '#fff' : 'var(--ink-primary)',
                borderColor: active ? cohort.color : 'var(--border-ink)'
              }}
            >
              <span
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: active ? '#fff' : cohort.color }}
              />
              <span>{cohort.name}</span>
              <span className="opacity-75 text-[10px]">({cohort.meta})</span>
            </button>
          );
        })}
      </div>

      {/* 六大原因分组条形对比 */}
      <div className="mt-6 space-y-5">
        {data.reasons.map((reasonObj) => {
          const entries = visibleCohorts
            .filter((c) => reasonObj.values[c.id] !== undefined)
            .map((c) => ({ ...c, val: reasonObj.values[c.id] }));

          if (entries.length === 0) return null;

          return (
            <motion.div
              layout
              key={reasonObj.category}
              className="p-4 sm:p-5 rounded-2xl border"
              style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}
            >
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 mb-3">
                <h4 className="font-editorial text-base sm:text-lg font-black">
                  {reasonObj.category}
                </h4>
                <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                  {reasonObj.note}
                </span>
              </div>

              <div className="space-y-2.5">
                {entries.map((entry, idx) => (
                  <div key={entry.id} className="grid grid-cols-12 gap-2 sm:gap-3 items-center">
                    <div className="col-span-5 sm:col-span-3 text-xs font-semibold truncate" style={{ color: 'var(--ink-secondary)' }}>
                      {entry.name}
                    </div>
                    <div className="col-span-5 sm:col-span-7 h-5 rounded-md overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${entry.val}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.85, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full rounded-md bar-stripe-pattern"
                        style={{ backgroundColor: entry.color }}
                      />
                    </div>
                    <div
                      className="col-span-2 text-right font-editorial text-sm sm:text-base font-black tabular-nums"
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

      {/* 隐藏供给侧痛点洞察徽章：四川高校 69.8% 对食堂早餐不满意 */}
      <div
        className="mt-6 p-4 rounded-2xl border-l-4 flex items-start gap-3"
        style={{
          backgroundColor: 'var(--accent-amber-soft)',
          borderColor: 'var(--accent-amber)'
        }}
      >
        <MessageSquareWarning className="w-5 h-5 shrink-0 mt-0.5" style={{ color: 'var(--accent-amber)' }} />
        <p className="text-xs sm:text-sm leading-relaxed">
          <strong>供给侧共振：</strong>{data.extraInsight}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t text-[11px] font-semibold" style={{ borderColor: 'var(--border-ink)', color: 'var(--ink-muted)' }}>
        数据来源：{data.source}
      </div>
    </div>
  );
}
