import '@testing-library/jest-dom/vitest'
import { afterEach, vi } from 'vitest'
import { cleanup } from '@testing-library/react'

afterEach(() => {
  cleanup()
})

// jsdom n'implémente ni ResizeObserver ni matchMedia : on fournit des
// implémentations minimales réutilisables par tous les tests, que chaque
// test peut surcharger via vi.spyOn si besoin d'un comportement précis.
class MockResizeObserver {
  observe = vi.fn()
  unobserve = vi.fn()
  disconnect = vi.fn()
}
vi.stubGlobal('ResizeObserver', MockResizeObserver)

if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
}

if (!('randomUUID' in crypto)) {
  Object.defineProperty(crypto, 'randomUUID', {
    value: () => '00000000-0000-4000-8000-000000000000',
  })
}

// jsdom part d'un <head> vide : index.html n'est pas chargé en test, donc on
// reproduit la balise que App.tsx met à jour selon le thème actif.
if (!document.querySelector('meta[name="theme-color"]')) {
  const meta = document.createElement('meta')
  meta.name = 'theme-color'
  meta.content = '#ffffff'
  document.head.appendChild(meta)
}

// jsdom (depuis 31.3) planifie ses images d'animation avec le setTimeout
// global : une image demandée pendant qu'un test a de faux minuteurs reste
// attachée à un faux minuteur jamais déclenché une fois les vrais rétablis,
// et plus aucun requestAnimationFrame ne s'exécute dans le fichier (les
// animations de sortie de framer-motion ne se terminent plus). On planifie
// donc les images avec le vrai setTimeout, capturé avant tout test ; un test
// qui fait aussi semblant pour requestAnimationFrame le remplace le temps
// de ses faux minuteurs.
const realSetTimeout = globalThis.setTimeout
const realClearTimeout = globalThis.clearTimeout
window.requestAnimationFrame = (callback) =>
  Number(realSetTimeout(() => callback(performance.now()), 1000 / 60))
window.cancelAnimationFrame = (handle) => realClearTimeout(handle)
