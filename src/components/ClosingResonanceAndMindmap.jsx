import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Ticket,
  GitBranch,
  BookOpen,
  ChevronDown,
  ArrowUpRight,
  Image as ImageIcon
} from 'lucide-react';
import { RevealBlock } from './MotionPrimitives.jsx';

const WAKE_OPTIONS = [
  { id: 'early', label: '07:15 前从容起床' },
  { id: 'rush', label: '07:35–07:45 极限卡点' },
  { id: 'noon', label: '没早八就一觉到中午' }
];

const FREQ_OPTIONS = [
  { id: 'daily', label: '每周 6–7 天规律吃' },
  { id: 'sometimes', label: '每周 2–5 天随缘糊弄' },
  { id: 'rare', label: '每周 0–1 天基本空腹' }
];

const STYLE_OPTIONS = [
  { id: 'canteen', label: '食堂坐下吃热食' },
  { id: 'grab', label: '便利店/囤面包边走边啃' },
  { id: 'coffee', label: '冰美式或空腹硬扛' }
];

function getPersona(wake, freq, style) {
  if (freq === 'daily' && wake === 'early') {
    return {
      code: 'TYPE-A · 晨间秩序守护者',
      title: '从容早餐少数派',
      percentile: '击败全国约 45.4% 的高校学生',
      desc:
        style === 'canteen'
          ? '在快节奏校园运转里，你不仅起得早，还保住了坐下吃口热饭的松弛感。记得检查餐盘是否集齐三类以上食物，迈过 44.8% 营养达标线！'
          : '你保持着极高频率的早餐习惯，但偶尔仍需向便携速食妥协。加一份圣女果或牛奶即可轻松跨过膳食多样性及格线。'
    };
  }
  if (wake === 'rush' && freq !== 'rare') {
    return {
      code: 'TYPE-B · 早八边走边啃派',
      title: '15 分钟极限速食样本',
      percentile: '与全国 81%「早餐耗时 ≤15 分钟」人群同频',
      desc: '你在「准点进教室」与「不饿肚子」之间走钢丝：便利店包子、桌面囤面包是你的晨间战友——吃上了，但往往落入 55.3% 的单一高碳水区间。'
    };
  }
  if (wake === 'noon') {
    return {
      code: 'TYPE-C · 周末支撑瓦解派',
      title: '被早八驯化的作息钟摆',
      percentile: '映射「工作日 81.6% → 周末 70.3%」反差曲线',
      desc: '有早八时靠外部硬性规定顺带吃一口，没早八时直接把早饭睡过去——当外部打卡齿轮松开，内生的早餐生活节奏也随之休眠。'
    };
  }
  return {
    code: 'TYPE-D · 时间赤字承压者',
    title: '空腹冲刺的早八特种兵',
    percentile: '身处全国 35% 居民与 45.4% 大学生的缺席阵营',
    desc:
      style === 'coffee'
        ? '靠冰美式续命对抗睡眠赤字。你一定属于知晓不吃早餐危害的那 96%，却在无解的 20 分钟窗口里把「吃饭」让渡给了准点率。'
        : '你一定属于知晓危害的那 96%，却在 20 分钟窗口 vs 29 分钟动线的算术题里，把早餐当成了最先被抛弃的时间成本。'
  };
}

/**
 * 第五章右侧并排组件：读者晨间共鸣票根生成器
 */
export function PersonaTicketLab() {
  const [wakeChoice, setWakeChoice] = useState('rush');
  const [freqChoice, setFreqChoice] = useState('sometimes');
  const [styleChoice, setStyleChoice] = useState('grab');

  const persona = getPersona(wakeChoice, freqChoice, styleChoice);

  return (
    <div className="h-full editorial-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
      <div>
        <div
          className="flex items-center gap-2 text-xs font-bold tracking-widest uppercase mb-1"
          style={{ color: 'var(--accent-amber)' }}
        >
          <Ticket className="w-4 h-4" />
          <span>读者共鸣实验室 · 生成你的晨间观察票根</span>
        </div>
        <h3 className="font-editorial text-xl sm:text-2xl font-black mb-4">
          在这份早餐数据账本里，你处在哪一格？
        </h3>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch flex-1">
        <div
          className="xl:col-span-6 p-4 rounded-2xl border flex flex-col justify-between gap-3.5"
          style={{ backgroundColor: 'var(--bg-paper)', borderColor: 'var(--border-ink)' }}
        >
          <div>
            <div className="text-xs font-bold mb-1.5" style={{ color: 'var(--ink-secondary)' }}>
              1. 你的日常起床节奏：
            </div>
            <div className="flex flex-wrap gap-1.5">
              {WAKE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setWakeChoice(opt.id)}
                  className="px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all"
                  style={{
                    backgroundColor:
                      wakeChoice === opt.id ? 'var(--ink-primary)' : 'var(--bg-card)',
                    color: wakeChoice === opt.id ? 'var(--bg-card)' : 'var(--ink-primary)',
                    borderColor:
                      wakeChoice === opt.id ? 'var(--ink-primary)' : 'var(--border-ink)'
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold mb-1.5" style={{ color: 'var(--ink-secondary)' }}>
              2. 过去一周吃早餐的频率：
            </div>
            <div className="flex flex-wrap gap-1.5">
              {FREQ_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setFreqChoice(opt.id)}
                  className="px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all"
                  style={{
                    backgroundColor:
                      freqChoice === opt.id ? 'var(--accent-red)' : 'var(--bg-card)',
                    color: freqChoice === opt.id ? '#fff' : 'var(--ink-primary)',
                    borderColor:
                      freqChoice === opt.id ? 'var(--accent-red)' : 'var(--border-ink)'
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="text-xs font-bold mb-1.5" style={{ color: 'var(--ink-secondary)' }}>
              3. 赶早八时最常采取的策略：
            </div>
            <div className="flex flex-wrap gap-1.5">
              {STYLE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStyleChoice(opt.id)}
                  className="px-2.5 py-1.5 rounded-xl text-xs font-bold border cursor-pointer transition-all"
                  style={{
                    backgroundColor:
                      styleChoice === opt.id ? 'var(--accent-blue)' : 'var(--bg-card)',
                    color: styleChoice === opt.id ? '#fff' : 'var(--ink-primary)',
                    borderColor:
                      styleChoice === opt.id ? 'var(--accent-blue)' : 'var(--border-ink)'
                  }}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="xl:col-span-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${wakeChoice}-${freqChoice}-${styleChoice}`}
              initial={{ opacity: 0, rotateX: -10, y: 8 }}
              animate={{ opacity: 1, rotateX: 0, y: 0 }}
              exit={{ opacity: 0, rotateX: 8, y: -6 }}
              transition={{ type: 'spring', stiffness: 340, damping: 26 }}
              className="h-full stamp-card rounded-2xl p-5 flex flex-col justify-between relative overflow-hidden"
              style={{ backgroundColor: 'var(--bg-paper)' }}
            >
              <div
                className="flex items-center justify-between gap-2 pb-2.5 border-b border-dashed"
                style={{ borderColor: 'var(--border-strong)' }}
              >
                <span
                  className="font-display-en text-[11px] font-bold tracking-wider"
                  style={{ color: 'var(--accent-red)' }}
                >
                  {persona.code}
                </span>
                <span className="text-[11px] font-bold" style={{ color: 'var(--ink-muted)' }}>
                  TICKET #0740
                </span>
              </div>

              <div className="my-auto py-3">
                <h4 className="font-editorial text-2xl font-black">{persona.title}</h4>
                <div
                  className="inline-block mt-1.5 px-2.5 py-0.5 rounded text-xs font-bold"
                  style={{
                    backgroundColor: 'var(--accent-amber-soft)',
                    color: 'var(--accent-amber)'
                  }}
                >
                  {persona.percentile}
                </div>
                <p
                  className="text-xs sm:text-[13.5px] mt-3 leading-relaxed"
                  style={{ color: 'var(--ink-secondary)' }}
                >
                  {persona.desc}
                </p>
              </div>

              <div
                className="pt-2.5 border-t border-dashed text-[10.5px] flex justify-between"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--ink-muted)' }}
              >
                <span>早餐观察情报 · 青年时间贫困个人回执</span>
                <span>2026.12 HUST</span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

/**
 * 篇末全景导图、原版海报缩略画廊、文献折叠舱与页脚
 */
export default function ClosingResonanceAndMindmap({
  mindMap,
  references,
  posters,
  meta,
  onJump,
  onOpenPoster
}) {
  const [refsOpen, setRefsOpen] = useState(false);

  return (
    <div className="space-y-8">
      {/* 宽屏左右并置：左 7 列 树状连线思维导图 + 右 5 列 四张原版手绘海报画廊（一屏同览！） */}
      <RevealBlock>
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
          {/* 左 7 列：树状连线思维导图 */}
          <div className="xl:col-span-7 editorial-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <div
                  className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase mb-0.5"
                  style={{ color: 'var(--accent-blue)' }}
                >
                  <GitBranch className="w-3.5 h-3.5" />
                  <span>报道逻辑全景 · 叙事结构思维导图</span>
                </div>
                <h3 className="font-editorial text-lg sm:text-xl font-black">
                  {mindMap.root}
                </h3>
              </div>
              <span className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
                点击「定位」直达对应章节
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 auto-rows-fr gap-3">
              {mindMap.branches.map((branch) => {
                const parts = branch.title.split(' · ');
                const eyebrow = parts.length > 1 ? parts[0] : '';
                const mainHeading =
                  parts.length > 1 ? parts.slice(1).join(' · ') : branch.title;
                return (
                  <div
                    key={branch.title}
                    className="p-3.5 rounded-2xl border-t-4 border flex flex-col justify-between"
                    style={{
                      backgroundColor: 'var(--bg-paper)',
                      borderColor: 'var(--border-ink)',
                      borderTopColor: branch.color
                    }}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span
                          className="text-[11px] font-extrabold tracking-wider"
                          style={{ color: branch.color }}
                        >
                          {eyebrow}
                        </span>
                        <button
                          type="button"
                          onClick={() => onJump(branch.targetId)}
                          className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10.5px] font-bold shrink-0 cursor-pointer"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            color: branch.color
                          }}
                        >
                          定位
                          <ArrowUpRight className="w-2.5 h-2.5" />
                        </button>
                      </div>

                      <h4 className="font-editorial font-black text-[15px] leading-snug mb-2">
                        {mainHeading}
                      </h4>

                      <ul className="space-y-1.5">
                        {branch.children.map((child, cIdx) => (
                          <li
                            key={cIdx}
                            className="text-xs leading-snug pl-2.5 border-l-2"
                            style={{
                              color: 'var(--ink-secondary)',
                              borderColor: `${branch.color}66`
                            }}
                          >
                            {child}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* 右 5 列：小组 4 张原版手绘海报 2x2 画廊 */}
          <div className="xl:col-span-5 editorial-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between">
            <div className="mb-3.5">
              <div
                className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase mb-0.5"
                style={{ color: 'var(--accent-red)' }}
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>视觉档案 · 四张原创手绘海报</span>
              </div>
              <h3 className="font-editorial text-lg sm:text-xl font-black">
                点击任意海报开启高清缩放灯箱
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3 flex-1">
              {posters.map((poster, idx) => (
                <motion.button
                  key={poster.img}
                  type="button"
                  whileHover={{ y: -3, scale: 1.015 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => onOpenPoster(idx)}
                  className="group text-left rounded-2xl overflow-hidden border cursor-pointer flex flex-col justify-between transition-shadow hover:shadow-lg"
                  style={{
                    backgroundColor: 'var(--bg-paper)',
                    borderColor: 'var(--border-ink)'
                  }}
                >
                  <div className="h-32 sm:h-34 w-full overflow-hidden bg-stone-200">
                    <img
                      src={poster.img}
                      alt={poster.title}
                      loading="lazy"
                      className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-2.5">
                    <div className="text-[10px] font-bold" style={{ color: 'var(--accent-red)' }}>
                      VOL.02 · 核心图 0{idx + 1}
                    </div>
                    <div className="font-editorial text-xs font-bold truncate mt-0.5">
                      {poster.shortTitle}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </RevealBlock>

      {/* 参考文献及数据源折叠抽屉 */}
      <RevealBlock>
        <div className="editorial-card rounded-3xl overflow-hidden">
          <button
            type="button"
            onClick={() => setRefsOpen((o) => !o)}
            className="w-full px-5 py-4 sm:px-6 flex items-center justify-between gap-4 text-left cursor-pointer"
          >
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0"
                style={{ backgroundColor: 'var(--bg-elevated)', color: 'var(--ink-primary)' }}
              >
                <BookOpen className="w-4.5 h-4.5" />
              </div>
              <div>
                <h3 className="font-editorial text-sm sm:text-base font-black">
                  参考文献及数据源说明（共 {references.length} 项权威报告与学术调查）
                </h3>
                <p className="text-[11.5px]" style={{ color: 'var(--ink-muted)' }}>
                  点击{refsOpen ? '收起' : '展开'}完整学术引用列表与统计口径依据
                </p>
              </div>
            </div>
            <motion.div animate={{ rotate: refsOpen ? 180 : 0 }} transition={{ duration: 0.25 }}>
              <ChevronDown className="w-5 h-5" />
            </motion.div>
          </button>

          <AnimatePresence initial={false}>
            {refsOpen && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                className="overflow-hidden"
              >
                <div
                  className="px-5 sm:px-6 pb-5 pt-3 border-t"
                  style={{ borderColor: 'var(--border-ink)' }}
                >
                  <ol
                    className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-1.5 text-xs leading-relaxed list-decimal pl-5"
                    style={{ color: 'var(--ink-secondary)' }}
                  >
                    {references.map((refItem, idx) => (
                      <li key={idx} className="pl-1">
                        {refItem}
                      </li>
                    ))}
                  </ol>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </RevealBlock>

      {/* 页脚署名 Colophon */}
      <footer
        className="pt-5 pb-8 border-t flex flex-col sm:flex-row items-center justify-between gap-2 text-xs"
        style={{ borderColor: 'var(--border-strong)' }}
      >
        <div className="font-editorial font-black tracking-widest">
          {meta.journalName} · {meta.titleQuestion}
          {meta.titleMain}
        </div>
        <div className="font-semibold" style={{ color: 'var(--ink-secondary)' }}>
          {meta.affiliation} · {meta.groupLabel}：{meta.authors.join(' ｜ ')}
        </div>
        <div className="text-[11px]" style={{ color: 'var(--ink-muted)' }}>
          数据可视化与交互叙事特稿 · GitHub Pages
        </div>
      </footer>
    </div>
  );
}
