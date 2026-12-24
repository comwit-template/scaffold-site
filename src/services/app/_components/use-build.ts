'use client'

import { useSyncExternalStore } from 'react'
import { measure, within, type Building } from '@/lib/site'
import { useBuildState } from '@/services/app/state/build'
import { useContent } from './use-content'

const never = () => () => {}

/** 손님이 정한 건물과 어림 면적. 아직 손대지 않았으면 첫 화면의 견본 건물이다. */
export function useBuild() {
  const { scaffold, services } = useContent()
  const state = useBuildState((s) => ({ building: s.building, kind: s.kind, actions: s.actions }))
  // 화면 조각마다 서버가 그린 모습과 맞춘 뒤에 이 탭에 남은 값을 보여 준다.
  const hydrated = useSyncExternalStore(never, () => true, () => false)
  // 관리자가 한도를 줄이거나 종류를 지웠으면 남아 있던 값은 쓰지 않는다.
  const chosen =
    hydrated && state.building && within(state.building, scaffold.limit) ? state.building : null
  const kind =
    hydrated && services.some(({ title }) => title === state.kind) ? state.kind : null
  const building: Building = chosen ?? scaffold.start
  return {
    /** 손님이 직접 정한 건물. */
    chosen,
    building,
    kind,
    ...measure(building, scaffold),
    actions: state.actions,
  }
}
