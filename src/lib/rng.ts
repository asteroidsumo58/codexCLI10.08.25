export class RNG {
  private seed: number

  constructor(seed: number) {
    this.seed = seed >>> 0
  }

  next(): number {
    this.seed = (1664525 * this.seed + 1013904223) >>> 0
    return this.seed / 2 ** 32
  }

  int(maxExclusive: number): number {
    return Math.floor(this.next() * maxExclusive)
  }

  range(min: number, maxExclusive: number): number {
    return min + this.int(maxExclusive - min)
  }

  bool(chance = 0.5): boolean {
    return this.next() < chance
  }

  shuffle<T>(array: T[]): T[] {
    const copy = [...array]
    for (let i = copy.length - 1; i > 0; i--) {
      const j = this.int(i + 1)
      ;[copy[i], copy[j]] = [copy[j], copy[i]]
    }
    return copy
  }

  pick<T>(array: T[]): T {
    return array[this.int(array.length)]
  }
}

