type HrTime = () => [number, number]

const proc = (globalThis as { process?: { hrtime?: HrTime } }).process
const hrtime = proc?.hrtime?.bind(proc)
const perf = globalThis.performance as Performance | undefined

/** Returns the current time in microseconds, from the most precise clock that is available. */
export const nowMicro: () => number = hrtime
  ? () => {
      const [sec, nsec] = hrtime()
      return sec * 1000000 + nsec / 1000
    }
  : // see https://developer.mozilla.org/en-US/docs/Web/API/Performance/now
    perf?.now
    ? () => perf.now() * 1000
    : () => Date.now() * 1000

/** Measures the elapsed time in microseconds since construction or the last `reset()`. */
export default class Timer {
  private _start: number = nowMicro()

  get µs(): number {
    return nowMicro() - this._start
  }

  get µsec(): number {
    return Math.round(this.µs)
  }

  public reset(): void {
    this._start = nowMicro()
  }
}
