/**
 * ============================================================================
 *  SERVICE REGISTRY — нуқтаи ягонаи гирифтани backend services
 * ============================================================================
 *
 *  Ҳама экранҳо ва компонентҳо бояд аз ин ҷой services-ро гиранд.
 *  Нигоштан: `import { api } from '@/services'` → `api.product.listApproved()`.
 *
 *  ⚠️ Ҳангоми муҳоҷират ба Supabase-и шахсӣ, танҳо ин файлро тағйир диҳед:
 *
 *      // Қабл:
 *      import { mockBackend } from './mock';
 *      export const api = mockBackend;
 *
 *      // Баъд:
 *      import { supabaseBackend } from './supabase';
 *      export const api = supabaseBackend;
 *
 *  Ягон экран/компонент тағйир нахоҳад ёфт, зеро ҳама танҳо ба `api`
 *  (мувофиқи interface BackendServices) такя мекунанд.
 * ============================================================================
 */
import { mockBackend } from './mock';
import type { BackendServices } from './types';

/**
 * `api` — нуқтаи ягона барои ҳама backend амалиётҳо.
 *
 * Default: mockBackend (дар phase-и frontend).
 * Баъди muҳоҷират: supabaseBackend.
 */
export const api: BackendServices = mockBackend;

// Re-export types барои роҳати
export type { BackendServices } from './types';
