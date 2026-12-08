import { useAppStore } from '@/stores/appStore';
import { isLunarSkin, type SkinDecorSlot } from '@/skins/types';
import { BbDubaiDecor } from './BbDubaiDecor';
import { DeepseekDecor } from './DeepseekDecor';
import { NaiwaDecor } from './NaiwaDecor';

export function BuiltinSkinDecor({ slot }: { slot: SkinDecorSlot }) {
  const skinId = useAppStore((state) => state.skinId);
  if (skinId === 'deepseek') return <DeepseekDecor slot={slot} />;
  if (skinId === 'naiwa') return <NaiwaDecor slot={slot} />;
  if (isLunarSkin(skinId)) return <BbDubaiDecor slot={slot} />;
  return null;
}
