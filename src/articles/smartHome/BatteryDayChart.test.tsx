import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { BatteryDayChart } from './BatteryDayChart'

describe('BatteryDayChart', () => {
  it('renders the title, the two highlighted periods and one table row per hour', () => {
    render(<BatteryDayChart />)
    expect(screen.getByText(/Carga da bateria ao longo do dia/)).toBeInTheDocument()
    expect(screen.getByText('sobra sol')).toBeInTheDocument()
    expect(screen.getByText('a rede entra')).toBeInTheDocument()
    expect(screen.getAllByRole('row')).toHaveLength(25)
  })

  it('shows the value of an hour on focus', () => {
    render(<BatteryDayChart />)
    expect(screen.queryByRole('status')).toBeNull()
    fireEvent.focus(screen.getByLabelText('14h: 97%'))
    expect(screen.getByRole('status')).toHaveTextContent('14h: 97%')
  })
})
