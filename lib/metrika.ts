
import { metrikaAllowed } from '@/lib/consent'

export const YANDEX_METRIKA_ID =
  Number(process.env.NEXT_PUBLIC_YANDEX_METRIKA_ID ?? 114883879) || 0

export type MetrikaGoal =
  | 'lead_measurement'
  | 'lead_project'
  | 'lead_wardrobe'
  | 'click_phone'
  | 'click_max'

const GOAL_MAP: Record<MetrikaGoal, string | null> = {
  lead_measurement: 'request-form-submit',
  lead_project: 'request-form-submit',
  lead_wardrobe: 'request-form-submit',
  click_phone: 'make-call',
  click_max: null,
}

export function reachGoal(goal: MetrikaGoal): void {
  if (
    typeof window === 'undefined' ||
    !YANDEX_METRIKA_ID ||
    !metrikaAllowed()
  ) return

  const target = GOAL_MAP[goal]
  if (!target) return

  try {
    const ym = (
      window as Window & {
        ym?: (id: number, method: string, goal: string) => void
      }
    ).ym

    ym?.(YANDEX_METRIKA_ID, 'reachGoal', target)
  } catch {
    // Ошибка аналитики не должна мешать работе сайта
  }
}
