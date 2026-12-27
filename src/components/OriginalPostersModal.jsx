import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';

export default function OriginalPostersModal({ isOpen, initialIndex = 0, posters, onClose }) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    setCurrentIndex(initialIndex);
    setZoomed(false);
  }, [initialIndex, isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setCurrentIndex((i) => (i + 1) % posters.length);
      if (e.key === 'ArrowLeft') setCurrentIndex((i) => (i - 1 + posters.length) % posters.length);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, posters.length, onClose]);

  if (!posters || posters.length === 0) return null;
  const active = posters[currentIndex] || posters[0];

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex flex-col items-center justify-between p-4 sm:p-6 overflow-y-auto"
        >
          {/* 顶部工具条 */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex items-center justify-between gap-3 text-white pb-3"
          >
            <div>
              <div className="text-xs uppercase tracking-widest text-amber-300 font-bold">
                小组原创手绘数据海报 · {currentIndex + 1} / {posters.length}
              </div>
              <h4 className="font-editorial text-lg sm:text-xl font-bold">
                {active.title}
              </h4>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setZoomed((z) => !z)}
                className="p-2 rounded-full bg-white/15 hover:bg-white/25 cursor-pointer transition"
                title={zoomed ? '适应屏幕' : '放大查看细节'}
              >
                {zoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
              </button>
              <button
                type="button"
                onClick={onClose}
                className="p-2 rounded-full bg-white/15 hover:bg-red-500/80 cursor-pointer transition"
                title="关闭 (Esc)"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* 海报主视图 */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex items-center justify-center my-auto w-full max-w-4xl"
          >
            <button
              type="button"
              onClick={() => {
                setZoomed(false);
                setCurrentIndex((i) => (i - 1 + posters.length) % posters.length);
              }}
              className="hidden sm:flex p-3 rounded-full bg-white/15 hover:bg-white/30 text-white mr-4 cursor-pointer transition"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <AnimatePresence mode="wait">
              <motion.img
                key={active.img}
                src={active.img}
                alt={active.title}
                onClick={() => setZoomed((z) => !z)}
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: zoomed ? 1.32 : 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                className={`rounded-xl shadow-2xl border border-white/20 cursor-zoom-in ${
                  zoomed ? 'max-h-none w-[760px]' : 'max-h-[72vh] w-auto object-contain'
                }`}
              />
            </AnimatePresence>

            <button
              type="button"
              onClick={() => {
                setZoomed(false);
                setCurrentIndex((i) => (i + 1) % posters.length);
              }}
              className="hidden sm:flex p-3 rounded-full bg-white/15 hover:bg-white/30 text-white ml-4 cursor-pointer transition"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>

          {/* 底部 4 张缩略切换胶囊 */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex flex-wrap items-center justify-center gap-2 pt-4"
          >
            {posters.map((p, idx) => (
              <button
                key={p.img}
                type="button"
                onClick={() => {
                  setZoomed(false);
                  setCurrentIndex(idx);
                }}
                className={`px-3 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${
                  idx === currentIndex
                    ? 'bg-amber-500 text-stone-950'
                    : 'bg-white/12 text-white/80 hover:bg-white/20'
                }`}
              >
                0{idx + 1} · {p.shortTitle}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
