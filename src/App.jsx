import { useState } from 'react'
import { Footer } from './components/Footer.jsx'
import { Header } from './components/Header.jsx'
import { Hero } from './components/Hero.jsx'
import { Menu } from './components/Menu.jsx'
import { Order } from './components/Order.jsx'
import { OrderBar } from './components/OrderBar.jsx'
import { Story } from './components/Story.jsx'
import { Visit } from './components/Visit.jsx'
import { useOrder } from './hooks/useOrder.js'
import { useLanguage } from './i18n/context.js'

export default function App() {
  const { t } = useLanguage()
  const order = useOrder()
  const [receipt, setReceipt] = useState(null)

  // Adding something after a finished order starts a new one.
  const change = (id, step) => {
    setReceipt(null)
    order.change(id, step)
  }

  const place = (minutes) => {
    setReceipt({ minutes, total: order.total })
    order.clear()
  }

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-accent focus:px-4 focus:py-2 focus:text-accent-ink">
        {t.skip}
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Hero />
        <section id="menu" className="wrap py-16 lg:py-24" aria-labelledby="menu-heading">
          <div className="grid items-start gap-12 lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-16">
            <Menu lines={order.lines} max={order.max} onChange={change} />
            <Order order={order} receipt={receipt} onChange={change} onPlace={place} onReset={() => setReceipt(null)} />
          </div>
        </section>
        <Story />
        <Visit />
      </main>
      <Footer />
      <OrderBar count={order.count} total={order.total} />
    </>
  )
}
