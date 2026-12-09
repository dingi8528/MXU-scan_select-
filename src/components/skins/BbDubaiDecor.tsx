import { useAppStore } from '@/stores/appStore';
import { isLunarSkin, type SkinDecorSlot } from '@/skins/types';
import { BbDubaiArt } from './BbDubaiArt';
import './bb-dubai.css';

/**
 * BB 的装饰槽：任务区右侧留白里的立绘、截图空态的月亮、日志页签的月轨。
 * 装饰层按上游约定是 pointer-events:none，不能放交互按钮。
 */
export function BbDubaiDecor({ slot }: { slot: SkinDecorSlot }) {
  const skinId = useAppStore((state) => state.skinId);
  if (!isLunarSkin(skinId)) return null;
  const purple = skinId === 'bb-dubai-purple';

  if (slot === 'tasks') {
    return (
      <div
        className="skin-decor--tasks bb-dubai-stand"
        data-builtin-skin={skinId}
        aria-hidden="true"
      >
        <span className="bb-dubai-stand__orbit" />
        <BbDubaiArt animated className="bb-dubai-stand__art" />
        <span className="bb-dubai-stand__caption">{purple ? 'BB' : 'CHALDEA'}</span>
      </div>
    );
  }
  if (slot === 'screenshot') {
    return (
      <span
        className="skin-decor--screenshot bb-dubai-moon"
        data-builtin-skin={skinId}
        aria-hidden="true"
      >
        <span />
      </span>
    );
  }
  return (
    <span
      className="skin-decor--logs bb-dubai-log-mark"
      data-builtin-skin={skinId}
      aria-hidden="true"
    >
      <svg viewBox="0 0 32 24" fill="none">
        <path d="M2 22c4-9 10-13 18-15 5-1 8-3 10-5" stroke="currentColor" strokeWidth="1.6" />
        <circle cx="9" cy="9" r="2.6" fill="currentColor" opacity="0.55" />
      </svg>
    </span>
  );
}
