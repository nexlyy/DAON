import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { I18nProvider } from '@/i18n/I18nProvider'
import { PromoProvider } from '@/promo/PromoProvider'
import { App } from './App'

export { dishes } from '@/data/menu/dishes'
export { restaurant, hoursFor, weekOrder } from '@/data/restaurant'

// Where the site is served from, baked in at build time. The prerender prepends
// it to every route so the location matches the router's basename below.
export const basePath = import.meta.env.BASE_URL

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url} basename={import.meta.env.BASE_URL}>
        <I18nProvider>
          <PromoProvider>
            <App />
          </PromoProvider>
        </I18nProvider>
      </StaticRouter>
    </StrictMode>,
  )
}
