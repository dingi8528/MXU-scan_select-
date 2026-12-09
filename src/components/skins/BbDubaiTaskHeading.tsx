import { ListTodo } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { useAppStore } from '@/stores/appStore';

export function BbDubaiTaskHeading() {
  const { t } = useTranslation();
  const enabled = useAppStore(
    (state) =>
      state.instances
        .find((instance) => instance.id === state.activeInstanceId)
        ?.selectedTasks.filter((task) => task.enabled || task.runOnce).length ?? 0,
  );

  return (
    <div className="bb-task-heading" data-skin-slot="skin-task-heading">
      <ListTodo aria-hidden="true" />
      <h2>{t('taskList.title')}</h2>
      <span>{t('skin.taskCount', { count: enabled })}</span>
    </div>
  );
}
