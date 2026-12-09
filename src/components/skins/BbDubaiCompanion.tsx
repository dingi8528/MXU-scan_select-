import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';
import { useAppStore } from '@/stores/appStore';
import { isLunarSkin, lunarSkinNames, type LunarSkinId } from '@/skins/types';
import { BbDubaiArt } from './BbDubaiArt';
import { BbDubaiBubble, useBbDubaiDialogue, useMainBbDubaiDialogue } from './BbDubaiDialogue';
import { getSkinTaskState } from './state';
import { useSkinMotion } from './useSkinMotion';
import './bb-dubai.css';

/**
 * BB 在工具栏提供头像入口，台词显示在主界面顶栏。
 * 设置页预览则是一张带立绘的卡片。旧场景布局已由上游删除。
 */
export function BbDubaiCompanion({ skinId, preview }: { skinId?: LunarSkinId; preview: boolean }) {
  const { t } = useTranslation();
  const currentSkinId = useAppStore((state) => state.skinId);
  const { running, status, reduced } = useAppStore(
    useShallow((state) => ({
      running: !!state.instances.find((instance) => instance.id === state.activeInstanceId)
        ?.isRunning,
      status: state.activeInstanceId ? state.instanceTaskStatus[state.activeInstanceId] : null,
      reduced: state.skinReducedMotion,
    })),
  );
  const { pageVisible, systemReduced } = useSkinMotion();
  const resolvedSkinId = skinId && isLunarSkin(skinId) ? skinId : currentSkinId;
  const lunarSkinId = isLunarSkin(resolvedSkinId) ? resolvedSkinId : 'bb-dubai-purple';
  const taskState = preview ? 'idle' : getSkinTaskState(running, status);
  const motionReduced = reduced || systemReduced;
  const { line, talk } = useBbDubaiDialogue(pageVisible, preview);
  const dialogue = useMainBbDubaiDialogue();
  const label = t(lunarSkinNames[lunarSkinId]);

  if (!preview) {
    return (
      <div className="bb-dubai-companion" data-skin-slot="companion">
        <button
          type="button"
          className="builtin-skin__avatar bb-dubai-avatar"
          aria-label={t('skin.bbDubaiDialogue.trigger')}
          title={t('skin.bbDubaiDialogue.trigger')}
          data-builtin-skin={lunarSkinId}
          data-task-state={taskState}
          data-reduced-motion={motionReduced}
          onClick={dialogue?.talk}
        >
          <BbDubaiArt animated={false} className="bb-dubai-avatar__art" />
        </button>
      </div>
    );
  }

  return (
    <section
      className={`builtin-skin--preview builtin-skin--bb-dubai builtin-skin--${lunarSkinId}`}
      aria-label={t('skin.regionLabel')}
      data-builtin-skin={lunarSkinId}
      data-task-state={taskState}
      data-reduced-motion={motionReduced}
    >
      <div className="builtin-skin__copy">
        <div className="builtin-skin__eyebrow">{t('skin.regionLabel')}</div>
        <h2>{label}</h2>
        <span>{t(`skin.state.${taskState}`)}</span>
        {motionReduced && <small>{t('skin.reducedMotion')}</small>}
      </div>
      <div className="builtin-skin__stage">
        <span className="builtin-skin__plinth" aria-hidden="true" />
        <BbDubaiArt animated />
        {line && <BbDubaiBubble line={line} />}
      </div>
      <button type="button" className="builtin-skin__interact" onClick={talk}>
        {t('skin.bbDubaiDialogue.trigger')}
      </button>
    </section>
  );
}
