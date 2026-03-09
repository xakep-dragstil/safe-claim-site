import React from 'react'

const stats = [
  { label: 'Campaign Allocation', value: '$12.4M' },
  { label: 'Eligible Wallets', value: '48,231' },
  { label: 'Networks', value: 'Ethereum / Base / Arbitrum' }
]

const steps = [
  'Connect wallet',
  'Check eligibility',
  'Review claim details',
  'Confirm action in wallet'
]

const faqs = [
  {
    q: 'Нужно ли что-то подписывать сразу после подключения?',
    a: 'Нет. Подключение кошелька в этом шаблоне не выполняет скрытых действий и ничего не отправляет автоматически.'
  },
  {
    q: 'Можно ли подключить реальную onchain-логику?',
    a: 'Да, но только для прозрачных и явно подтверждаемых пользователем действий.'
  },
  {
    q: 'Подходит ли это для Cloudflare Pages?',
    a: 'Да. Проект уже подготовлен под сборку через Vite и деплой в Cloudflare Pages.'
  }
]

export function App() {
  const onConnect = () => {
    window.alert('UI-заглушка: сюда можно безопасно подключить wallet connect flow.')
  }

  const onCheck = () => {
    window.alert('UI-заглушка: здесь можно показать eligibility, balances и прозрачное подтверждение действия.')
  }

  return (
    <div className="page-shell">
      <div className="bg-orb orb-1" />
      <div className="bg-orb orb-2" />
      <header className="topbar">
        <div className="brand">
          <div className="brand-mark">S</div>
          <div>
            <div className="brand-name">Safe Claim</div>
            <div className="brand-sub">Secure distribution portal</div>
          </div>
        </div>
        <nav className="nav">
          <a href="#overview">Overview</a>
          <a href="#how">How it works</a>
          <a href="#faq">FAQ</a>
        </nav>
      </header>

      <main className="hero-layout">
        <section className="hero-copy">
          <div className="badge">SEASON 1 DISTRIBUTION</div>
          <h1>Check your eligibility and connect your wallet safely.</h1>
          <p>
            Премиальный лендинг в crypto-стиле: тёмная тема, мягкие градиенты, стеклянные
            карточки и безопасные заглушки для wallet flow.
          </p>
          <div className="cta-row">
            <button className="btn btn-primary" onClick={onConnect}>Connect Wallet</button>
            <button className="btn btn-secondary" onClick={onCheck}>Check Eligibility</button>
          </div>
          <div className="stats-grid" id="overview">
            {stats.map((item) => (
              <div className="glass-card stat-card" key={item.label}>
                <div className="stat-label">{item.label}</div>
                <div className="stat-value">{item.value}</div>
              </div>
            ))}
          </div>
        </section>

        <aside className="claim-panel glass-card">
          <div className="panel-glow" />
          <div className="mini-badge">LIVE</div>
          <h2>Claim Preview</h2>
          <div className="token-row">
            <div>
              <div className="token-label">Token</div>
              <div className="token-value">SAFE</div>
            </div>
            <div className="amount-block">
              <div className="token-label">Estimated Amount</div>
              <div className="token-amount">12,480.00</div>
            </div>
          </div>
          <div className="divider" />
          <ol className="steps" id="how">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
          <button className="btn btn-primary full">Open Safe Flow</button>
          <p className="panel-note">
            Никаких скрытых действий. Все onchain-операции должны быть явно показаны пользователю.
          </p>
        </aside>
      </main>

      <section className="faq-section" id="faq">
        <h3>FAQ</h3>
        <div className="faq-grid">
          {faqs.map((item) => (
            <article className="glass-card faq-card" key={item.q}>
              <h4>{item.q}</h4>
              <p>{item.a}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  )
}
