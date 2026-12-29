import { describe, it, expect } from 'vitest'
import { fireEvent, render, screen } from '@testing-library/react'
import { GridChart } from './GridChart'

describe('GridChart', () => {
  it('renders the title, both period averages and a table view', () => {
    render(<GridChart />)
    expect(screen.getByText(/Energia comprada da concessionária por dia/)).toBeInTheDocument()
    expect(screen.getByText('média 5,4')).toBeInTheDocument()
    expect(screen.getByText('média 2,0')).toBeInTheDocument()
    expect(screen.getByRole('table')).toBeInTheDocument()
    expect(screen.getAllByRole('row')).toHaveLength(18)
  })

  it('shows the value of a day on hover or focus', () => {
    render(<GridChart />)
    expect(screen.queryByRole('status')).toBeNull()
    fireEvent.focus(screen.getByLabelText('08/12: 1,0 kWh'))
    expect(screen.getByRole('status')).toHaveTextContent('08/12: 1,0 kWh')
  })
})
