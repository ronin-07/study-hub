import type { Resource } from './types';

export const desktopBuild = process.env.NEXT_PUBLIC_STUDY_HUB_DESKTOP_BUILD === '1';
export const desktopLibraryId = 'desktop-library';

export type DesktopWorkspace = 'personal' | 'sample';
export type DesktopSetup = {
  initialized: boolean;
  personal_directory: string;
  beta: boolean;
  workspace: DesktopWorkspace;
};
export type DesktopDestination = {
  courseId?: string; weekNumber?: number; kind?: Resource['kind']; examPaperId?: string;
};
export type DesktopPdfMode = 'link' | 'copy';
export type DesktopPdfSelection = { id: number; names: string[] };
export type DesktopPdfDrop = { type: 'enter' | 'leave' } | { type: 'drop'; id: number };

async function desktopCommand<T>(command: string, args: Record<string, unknown> = {}) {
  const { invoke } = await import('@tauri-apps/api/core');
  try {
    return await invoke<T>(command, args);
  } catch (error) {
    throw new Error(typeof error === 'string' ? error : 'Study Hub could not complete this action.');
  }
}

export function selectDesktopPdfs(single: boolean) {
  return desktopCommand<DesktopPdfSelection | null>('desktop_select_pdfs', { single });
}

export async function listenDesktopPdfDrops(handle: (event: DesktopPdfDrop) => void) {
  const { listen } = await import('@tauri-apps/api/event');
  return listen<DesktopPdfDrop>('studyhub-pdf-drop', event => handle(event.payload));
}

export function takeDesktopPdfDrop(dropId: number, single: boolean) {
  return desktopCommand<DesktopPdfSelection>('desktop_take_pdf_drop', { dropId, single });
}

export function addDesktopPdfs(selectionId: number, fileIndices: number[], mode: DesktopPdfMode, destination: DesktopDestination) {
  return desktopCommand<{ added: number; skipped: number }>('desktop_add_pdfs', {
    selectionId, fileIndices, mode, destination: { kind: 'other', ...destination },
  });
}

export function relinkDesktopPdf(resourceId: string) {
  return desktopCommand<boolean>('desktop_relink_pdf', { resourceId });
}

export function switchDesktopWorkspace(workspace: DesktopWorkspace) {
  return desktopCommand<void>('desktop_switch_workspace', { workspace });
}

export function moveDesktopWorkspace() {
  return desktopCommand<boolean>('desktop_move_workspace');
}

export function applyDesktopTitleBar(dark: boolean) {
  return desktopCommand<void>('desktop_title_bar', { dark });
}
