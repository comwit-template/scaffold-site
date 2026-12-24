import type { Building } from './build'

/** 고르던 건물과 종류를 이 탭에만 남긴다. 저장을 막은 브라우저나 미리보기 창에서도 고르기는 되게 오류를 삼킨다. */
const KEY = 'site:build'
export type KeptBuild = { building: Building | null; kind: string | null }

export function keepBuild(build: KeptBuild) {
  try {
    if (build.building || build.kind) sessionStorage.setItem(KEY, JSON.stringify(build))
    else sessionStorage.removeItem(KEY)
  } catch {
    // 새로고침하면 다시 골라야 할 뿐이다.
  }
}

/** 저장된 모양은 부르는 쪽에서 확인한다. */
export function keptBuild(): unknown {
  try {
    return JSON.parse(sessionStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}
