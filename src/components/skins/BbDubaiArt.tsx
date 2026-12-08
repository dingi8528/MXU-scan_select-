import { useAppStore } from '@/stores/appStore';
import bbDubaiPortrait from '@/assets/skins/bb-dubai-portrait.webp';
import bbDubaiTrialPortrait from '@/assets/skins/bb-dubai-trial-portrait.webp';
import bbDubaiIdleClip from '@/assets/skins/bb-dubai-idle.webm';
import { useSkinMotion } from './useSkinMotion';

/**
 * BB 立绘：蓝金款是静态立绘，紫金款在允许动效时循环播放无声 webm。
 * 装饰槽与工具栏头像共用，动效偏好与系统“减少动态效果”都生效。
 */
export function BbDubaiArt({
  animated,
  className,
}: {
  animated: boolean;
  className?: string;
}) {
  const skinId = useAppStore((state) => state.skinId);
  const motionPreferred = useAppStore(
    (state) => state.skinBbDubaiAnimated && !state.skinReducedMotion,
  );
  const { systemReduced, pageVisible } = useSkinMotion();
  const purple = skinId === 'bb-dubai-purple';
  const motion = animated && purple && motionPreferred && !systemReduced && pageVisible;
  const poster = purple ? bbDubaiTrialPortrait : bbDubaiPortrait;

  return (
    <span className={className ? `bb-dubai-art ${className}` : 'bb-dubai-art'}>
      <img src={poster} alt="" draggable={false} />
      {motion && (
        <video
          src={bbDubaiIdleClip}
          poster={poster}
          muted
          loop
          autoPlay
          playsInline
          preload="auto"
          aria-hidden="true"
        />
      )}
    </span>
  );
}
