import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { HouseSketchDiagram } from './HouseSketchDiagram'

describe('HouseSketchDiagram', () => {
  it('names every item from the sketch', () => {
    render(<HouseSketchDiagram />)
    expect(screen.getByRole('img', { name: /rascunho/ })).toBeInTheDocument()
    for (const t of ['Painéis 5 kWp', 'A/C 12.000 BTU', 'Baterias 15 kWh', 'Inversor 5 kW', 'Luz do amanhecer', 'Refletor', 'Entrada', '4 câmeras']) {
      expect(screen.getByText(t)).toBeInTheDocument()
    }
    expect(screen.getAllByText('A/C 9.000 BTU')).toHaveLength(2)
  })

  it('groups by place instead of drawing rooms', () => {
    render(<HouseSketchDiagram />)
    for (const g of ['DENTRO DE CASA', 'PAREDE EXTERNA', 'ÁREA EXTERNA']) {
      expect(screen.getByText(g)).toBeInTheDocument()
    }
  })
})
