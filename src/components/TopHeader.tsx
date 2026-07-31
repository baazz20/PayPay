import { Menu, Zap, Clock3, WalletCards, CircleUserRound } from 'lucide-react'
import './TopHeader.css'

interface Props {
  onMenuToggle: () => void
}

export function TopHeader({ onMenuToggle }: Props) {
  return (
    <header className="th">
      <div className="th-left">
        <button
          type="button"
          className="th-icon-btn"
          onClick={onMenuToggle}
          aria-label="Menu"
        >
          <Menu size={20} />
        </button>

        <a href="/" className="th-logo">
          <Zap size={18} />
          <span>PayPay</span>
        </a>
      </div>

      <nav className="th-right">
        <button type="button" className="th-nav-link">
          <Clock3 size={18} />
          <span>Historique</span>
        </button>

        <button type="button" className="th-nav-link">
          <WalletCards size={18} />
          <span>Mes paiements</span>
        </button>

        <button type="button" className="th-profile" aria-label="Mon profil">
          <CircleUserRound size={22} />
        </button>
      </nav>
    </header>
  )
}
