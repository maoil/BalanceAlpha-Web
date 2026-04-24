export interface AccountRecord {
  id: number
  account_code: string
  account_name: string
  account_type: string
  status: string
  summary?: {
    market_value: number
    cost: number
    unrealized_pnl: number
    unrealized_pnl_pct: number
    position_count: number
  }
}

export interface InstrumentRecord {
  id: number
  symbol: string
  name: string
  instrument_type: string
  trade_mode: string
  status: string
  default_account_type: string
  is_dca_eligible: boolean
  dca_confirm_cycle: number
}

export interface PositionRecord {
  id: number
  account_id: number
  instrument_id: number
  account: AccountRecord
  instrument: InstrumentRecord
  quantity: number
  avg_cost: number
  market_price: number
  market_value: number
  unrealized_pnl: number
  unrealized_pnl_pct: number
  weight_in_account: number
  position_status: string
}

export interface TradeRecord {
  id: number
  trade_date: string
  trade_type: string
  side: string
  quantity: number
  price: number
  amount: number
  instrument: InstrumentRecord
}

export interface SignalRecord {
  id: number
  signal_date: string
  signal_type: string
  priority: number
  reason_code: string
  explanation: string
  status: string
  instrument: InstrumentRecord
}

export interface DashboardSnapshot {
  totals: {
    market_value: number
    cost: number
    unrealized_pnl: number
    unrealized_pnl_pct: number
    position_count: number
  }
  accounts: AccountRecord[]
  recent_trades: TradeRecord[]
  pending_signals: SignalRecord[]
  market_sentiment: Record<string, unknown>
}

