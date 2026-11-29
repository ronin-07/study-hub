import type { Resource } from './types';

export const desktopBuild = process.env.NEXT_PUBLIC_STUDY_HUB_DESKTOP_BUILD === '1';

export type DesktopSetup = { initialized: boolean; data_directory: string };
export type DesktopDestination = {
  courseId?: string; weekNumber?: number; kind?: Resource['kind']; examPaperId?: string;
};

async function desktopCommand<T>(command: string, args: Record<string, unknown> = {}) {
  const { invoke } = await import('@tauri-apps/api/core');
  try {
    return await invoke<T>(command, args);
  } catch (error) {
    throw new Error(typeof error === 'string' ? error : 'Study Hub could not complete this action.');
  }
}

export function pickDesktopPdfs(mode: 'link' | 'copy', destination: DesktopDestination, resourceId?: string) {
  return desktopCommand<{ added: number; skipped: number } | null>('desktop_pick_pdfs', {
    mode, courseId: destination.courseId ?? null, weekNumber: destination.weekNumber ?? null,
    kind: destination.kind ?? 'other', examPaperId: destination.examPaperId ?? null, resourceId: resourceId ?? null,
  });
}

export function openDesktopDataFolder() {
  return desktopCommand<void>('desktop_open_data_folder');
}
