import { MoonStar } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useShallow } from 'zustand/react/shallow';
import { useAppStore } from '@/stores/appStore';
import { isLunarSkin, lunarSkinNames } from '@/skins/types';
import { isTauri } from '@/utils/paths';
import { BbDubaiArt } from './BbDubaiArt';
import { BbDubaiBubble, useMainBbDubaiDialogue } from './BbDubaiDialogue';
import { BbDubaiEditorShortcut } from './BbDubaiEditorShortcut';
import { getSkinTaskState } from './state';
import { useHasBattleEditor } from './useBattleEditor';
import './bb-dubai.css';

/**
 * BB迪拜 的顶部区域：实例名、皮肤名、任务状态和立绘。
 * 旧 scene 布局删除后，这是“顶部皮肤”的新挂载点（grid 的第一行，第二列）。
 */
export function BbDubaiMasthead({ mobile }: { mobile: boolean }) {
  const { t } = useTranslation();
  const { skinId, instanceName, running, status } = useAppStore(
    useShallow((state) => {
      const instance = state.instances.find((entry) => entry.id === state.activeInstanceId);
      return {
        skinId: state.skinId,
        instanceName: instance?.name ?? '',
        running: !!instance?.isRunning,
        status: state.activeInstanceId ? state.instanceTaskStatus[state.activeInstanceId] : null,
      };
    }),
  );
  const hasBattleEditor = useHasBattleEditor();
  const dialogue = useMainBbDubaiDialogue();

  if (!isLunarSkin(skinId)) return null;

  const taskState = getSkinTaskState(running, status);
  // 两套 BB 皮肤都提供编队编辑器入口（蓝金静态款此前漏了）
  const showEditor = !mobile && hasBattleEditor && isTauri();

  return (
    <header
      className={mobile ? 'bb-masthead bb-masthead--mobile' : 'bb-masthead'}
      data-skin-slot="skin-masthead"
      data-task-state={taskState}
    >
      <div className="bb-masthead__copy">
        <div className="bb-masthead__kicker">
          <MoonStar aria-hidden="true" />
          <span title={instanceName}>{instanceName}</span>
        </div>
        <h1>{t(lunarSkinNames[skinId])}</h1>
        <div className="bb-masthead__actions">
          <div className="bb-masthead__status" role="status" aria-live="polite">
            <span aria-hidden="true" />
            {t(`skin.state.${taskState}`)}
          </div>
          {showEditor && <BbDubaiEditorShortcut />}
        </div>
      </div>
      <span className="bb-masthead__ring" aria-hidden="true" />
      <span className="bb-masthead__tag" aria-hidden="true">
        {t('skin.bbDubaiCharacterTitle')}
      </span>
      <button
        type="button"
        className="bb-masthead__art"
        data-bb-dialogue-trigger
        aria-label={t('skin.bbDubaiDialogue.trigger')}
        onClick={dialogue?.talk}
      >
        <BbDubaiArt animated />
      </button>
      <BbDubaiBubble line={dialogue?.line ?? null} />
    </header>
  );
}
