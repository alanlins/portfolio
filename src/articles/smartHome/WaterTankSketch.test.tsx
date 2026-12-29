import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { WaterTankSketch } from './WaterTankSketch'

describe('WaterTankSketch', () => {
  it('shows the example level and says it is only a sketch', () => {
    render(<WaterTankSketch />)
    expect(screen.getByRole('img', { name: /63% de água/ })).toBeInTheDocument()
    expect(screen.getByText('cerca de 630 litros')).toBeInTheDocument()
    expect(screen.getByText(/números de exemplo/)).toBeInTheDocument()
  })
})
