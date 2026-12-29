import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ArchitectureDiagram } from './ArchitectureDiagram'

describe('ArchitectureDiagram', () => {
  it('shows the three columns and the server services', () => {
    render(<ArchitectureDiagram />)
    expect(screen.getByText('Na casa')).toBeInTheDocument()
    expect(screen.getByText('Quem usa')).toBeInTheDocument()
    for (const s of ['Home Assistant', 'Portal próprio', 'Frigate', 'AdGuard Home', 'Tailscale']) {
      expect(screen.getByText(s)).toBeInTheDocument()
    }
  })
})
