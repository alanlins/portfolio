import { describe, it, expect } from 'vitest'
import userEvent from '@testing-library/user-event'
import { renderWithProviders, screen } from '../../test/test-utils'
import { SmartHomeArticle } from './SmartHomeArticle'

describe('SmartHomeArticle', () => {
  it('renders the title, the table of contents and the sections it links to', () => {
    const { container } = renderWithProviders(<SmartHomeArticle />)
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Minha casa num painel só')
    const toc = screen.getByRole('navigation', { name: 'Neste artigo' })
    const links = toc.querySelectorAll('a')
    expect(links.length).toBeGreaterThan(10)
    for (const a of links) {
      const id = a.getAttribute('href')!.slice(1)
      expect(container.querySelector(`#${id}`)).not.toBeNull()
    }
  })

  it('lists the costs with the total', () => {
    renderWithProviders(<SmartHomeArticle />)
    const total = screen.getByText('Total, em média').closest('tr')!
    expect(total.textContent!.replace(/\s/g, ' ')).toContain('R$ 3.600')
  })

  it('gives every photo a description and keeps the text free of dashes', () => {
    const { container } = renderWithProviders(<SmartHomeArticle />)
    const imgs = container.querySelectorAll('img')
    expect(imgs.length).toBe(17)
    imgs.forEach((img) => expect(img.getAttribute('alt')).toBeTruthy())
    expect(container.textContent).not.toMatch(/[—–→…“”]/)
  })

  it('opens each portal screen in full size and says the data is an example', () => {
    const { container } = renderWithProviders(<SmartHomeArticle />)
    const links = container.querySelectorAll('figure a')
    expect(links.length).toBe(5)
    links.forEach((a) => {
      expect(a.getAttribute('href')).toBe(a.querySelector('img')!.getAttribute('src'))
      expect(a.getAttribute('href')).toMatch(/portal-[a-z-]+\.webp$/)
    })
    expect(container.textContent).toContain('os números são de exemplo')
  })

  it('toggles the theme', async () => {
    renderWithProviders(<SmartHomeArticle />)
    const before = document.documentElement.classList.contains('dark')
    await userEvent.click(screen.getByRole('button', { name: /Mudar para tema/ }))
    expect(document.documentElement.classList.contains('dark')).toBe(!before)
  })
})
