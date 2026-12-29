import { describe, it, expect } from 'vitest'
import { LATEST_AVG, batteryByHour, formatLiters, tankLevel, tankLiters, afterAvg, beforeAvg, formatBRL, formatBRLApprox, formatBRLHundreds, formatKwh, gridDaily, purchases, purchasesTotal, CHANGE_DAY } from './data'

describe('smart home article data', () => {
  it('splits the days at the change and averages each period', () => {
    expect(gridDaily.filter((d) => d.day < CHANGE_DAY)).toHaveLength(6)
    expect(beforeAvg).toBeCloseTo(32.3 / 6, 5)
    expect(afterAvg).toBeCloseTo(22 / 11, 5)
    expect(formatKwh(beforeAvg)).toBe('5,4')
    expect(formatKwh(afterAvg)).toBe('2,0')
    expect(formatKwh(LATEST_AVG)).toBe('2,8')
  })

  it('adds up the purchases', () => {
    expect(purchases.every((p) => p.brl > 0)).toBe(true)
    expect(purchasesTotal).toBeCloseTo(3603.3, 2)
    expect(formatBRL(purchasesTotal).replace(/\s/g, ' ')).toBe('R$ 3.603,30')
    expect(formatBRLHundreds(purchasesTotal).replace(/\s/g, ' ')).toBe('R$ 3.600')
  })

  it('has one battery reading per hour', () => {
    expect(batteryByHour).toHaveLength(24)
    expect(batteryByHour.every((v) => v >= 0 && v <= 100)).toBe(true)
  })

  it('turns the water height into approximate liters and never leaves 0 to 100%', () => {
    const tank = { capacity: 1000, fullCm: 80 }
    expect(tankLiters({ ...tank, nowCm: 50 })).toBe(630)
    expect(tankLevel({ ...tank, nowCm: 90 })).toBe(1)
    expect(tankLevel({ ...tank, nowCm: -2 })).toBe(0)
    expect(formatLiters(1000)).toBe('1.000 litros')
  })

  it('rounds the estimates to tens of reais', () => {
    expect(formatBRLApprox(102.33).replace(/\s/g, ' ')).toBe('R$ 100')
    expect(formatBRLApprox(108).replace(/\s/g, ' ')).toBe('R$ 110')
  })
})
