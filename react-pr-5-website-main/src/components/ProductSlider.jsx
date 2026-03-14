import React from 'react'

const coins = [
    {
        id: 'BTC',
        name: 'Bitcoin',
        symbol: 'BTC',
        price: '$43,250.00',
        change: '+3.24%',
        up: true,
        cap: '$842B',
        img: 'https://cryptologos.cc/logos/bitcoin-btc-logo.png',
        bg: '#FFF8EE',
        accent: '#F7931A',
        chart: 'M0,40 C20,38 35,20 50,22 C65,24 75,10 100,8 C120,6 140,18 160,15 C175,13 185,5 200,3',
    },
    {
        id: 'ETH',
        name: 'Ethereum',
        symbol: 'ETH',
        price: '$2,640.50',
        change: '+1.87%',
        up: true,
        cap: '$318B',
        img: 'https://cryptologos.cc/logos/ethereum-eth-logo.png',
        bg: '#F0F0FF',
        accent: '#627EEA',
        chart: 'M0,35 C25,30 40,45 60,38 C80,30 90,15 110,12 C130,9 150,20 170,14 C185,10 195,5 200,2',
    },
    {
        id: 'BNB',
        name: 'BNB',
        symbol: 'BNB',
        price: '$312.80',
        change: '-0.95%',
        up: false,
        cap: '$47B',
        img: 'https://cryptologos.cc/logos/bnb-bnb-logo.png',
        bg: '#FFFBEE',
        accent: '#F3BA2F',
        chart: 'M0,10 C20,12 40,8 60,15 C80,22 100,30 120,35 C140,40 165,38 200,42',
    },
    {
        id: 'SOL',
        name: 'Solana',
        symbol: 'SOL',
        price: '$98.20',
        change: '+5.61%',
        up: true,
        cap: '$42B',
        img: 'https://cryptologos.cc/logos/solana-sol-logo.png',
        bg: '#F0FDF9',
        accent: '#9945FF',
        chart: 'M0,38 C30,35 50,25 70,20 C90,15 110,8 130,5 C150,3 170,10 190,6 C195,5 198,3 200,2',
    },
    {
        id: 'ADA',
        name: 'Cardano',
        symbol: 'ADA',
        price: '$0.5840',
        change: '+2.10%',
        up: true,
        cap: '$20B',
        img: 'https://cryptologos.cc/logos/cardano-ada-logo.png',
        bg: '#EFF6FF',
        accent: '#0033AD',
        chart: 'M0,30 C20,28 40,20 65,18 C90,16 110,10 135,8 C155,6 175,12 200,9',
    },
    {
        id: 'XRP',
        name: 'XRP',
        symbol: 'XRP',
        price: '$0.6120',
        change: '-1.30%',
        up: false,
        cap: '$33B',
        img: 'https://cryptologos.cc/logos/xrp-xrp-logo.png',
        bg: '#F9FAFB',
        accent: '#346AA9',
        chart: 'M0,5 C20,8 45,12 65,18 C85,25 105,32 130,36 C155,40 175,38 200,42',
    },
    {
        id: 'DOT',
        name: 'Polkadot',
        symbol: 'DOT',
        price: '$7.340',
        change: '+4.05%',
        up: true,
        cap: '$9B',
        img: 'https://cryptologos.cc/logos/polkadot-new-dot-logo.png',
        bg: '#FFF0F5',
        accent: '#E6007A',
        chart: 'M0,40 C25,36 45,28 70,20 C90,14 115,10 140,7 C160,5 180,8 200,5',
    },
    {
        id: 'DOGE',
        name: 'Dogecoin',
        symbol: 'DOGE',
        price: '$0.0850',
        change: '+8.42%',
        up: true,
        cap: '$12B',
        img: 'https://cryptologos.cc/logos/dogecoin-doge-logo.png',
        bg: '#FFFBF0',
        accent: '#C2A633',
        chart: 'M0,35 C20,32 35,22 55,15 C75,8 100,5 120,4 C145,3 170,8 200,5',
    },
]

const ProductSlider = () => {
    return (
        <section id="product-slider" style={{ background: '#0c0b16', padding: '80px 0 90px' }}>
            <div className="container">
                <div className="d-flex align-items-end justify-content-between mb-5 flex-wrap gap-3">
                    <div>
                        <span
                            className="d-inline-block px-3 py-1 rounded-pill mb-3 fw-semibold"
                            style={{ background: 'rgba(255,200,62,0.15)', color: '#ffc83e', fontSize: '13px', letterSpacing: '0.05em' }}
                        >
                            LIVE MARKET
                        </span>
                        <h2 className="text-white fw-bold mb-1" style={{ fontSize: '40px', lineHeight: 1.2 }}>
                            Top Crypto Assets
                        </h2>
                        <p className="mb-0" style={{ color: '#9d9db8', fontSize: '15px' }}>
                            Real-time prices & trends across leading cryptocurrencies
                        </p>
                    </div>
                    <div className="d-flex align-items-center gap-2">
                        <button
                            className="btn d-flex align-items-center justify-content-center rounded-circle"
                            id="sliderPrev"
                            data-bs-target="#productCarousel"
                            data-bs-slide="prev"
                            style={{ width: '44px', height: '44px', background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)', color: '#fff' }}
                        >
                            <i className="bi bi-chevron-left" style={{ fontSize: '16px' }}></i>
                        </button>
                        <button
                            className="btn d-flex align-items-center justify-content-center rounded-circle"
                            id="sliderNext"
                            data-bs-target="#productCarousel"
                            data-bs-slide="next"
                            style={{ width: '44px', height: '44px', background: '#ffc83e', border: 'none', color: '#0f0f1a' }}
                        >
                            <i className="bi bi-chevron-right" style={{ fontSize: '16px' }}></i>
                        </button>
                    </div>
                </div>

                <div
                    id="productCarousel"
                    className="carousel slide"
                    data-bs-ride="carousel"
                    data-bs-interval="3500"
                >
                    <div className="carousel-inner">
                        <div className="carousel-item active">
                            <div className="row g-4">
                                {coins.slice(0, 4).map(coin => (
                                    <CoinCard key={coin.id} coin={coin} />
                                ))}
                            </div>
                        </div>
                        <div className="carousel-item">
                            <div className="row g-4">
                                {coins.slice(4, 8).map(coin => (
                                    <CoinCard key={coin.id} coin={coin} />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="d-flex justify-content-center gap-2 mt-4">
                        <button
                            className="border-0 rounded-pill"
                            data-bs-target="#productCarousel"
                            data-bs-slide-to="0"
                            style={{ width: '32px', height: '6px', background: '#ffc83e', padding: 0 }}
                        ></button>
                        <button
                            className="border-0 rounded-pill"
                            data-bs-target="#productCarousel"
                            data-bs-slide-to="1"
                            style={{ width: '12px', height: '6px', background: 'rgba(255,255,255,0.2)', padding: 0 }}
                        ></button>
                    </div>
                </div>

                <div
                    className="row g-0 mt-5 rounded-3 overflow-hidden"
                    style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                >
                    {[
                        { label: 'Total Market Cap', value: '$1.72T', icon: 'bi-graph-up-arrow', color: '#4ade80' },
                        { label: '24h Volume', value: '$84.3B', icon: 'bi-bar-chart-fill', color: '#60a5fa' },
                        { label: 'BTC Dominance', value: '48.9%', icon: 'bi-bitcoin', color: '#fbbf24' },
                        { label: 'Active Coins', value: '23,400+', icon: 'bi-coin', color: '#f472b6' },
                    ].map((stat, i) => (
                        <div
                            key={i}
                            className="col-6 col-md-3 p-4 d-flex align-items-center gap-3"
                            style={{ borderRight: i < 3 ? '1px solid rgba(255,255,255,0.08)' : 'none' }}
                        >
                            <div
                                className="d-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                                style={{ width: '44px', height: '44px', background: `${stat.color}20` }}
                            >
                                <i className={`bi ${stat.icon}`} style={{ color: stat.color, fontSize: '20px' }}></i>
                            </div>
                            <div>
                                <div className="text-white fw-bold" style={{ fontSize: '18px', lineHeight: 1.2 }}>{stat.value}</div>
                                <div style={{ color: '#9d9db8', fontSize: '13px' }}>{stat.label}</div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    )
}

const CoinCard = ({ coin }) => (
    <div className="col-6 col-md-3">
        <div
            className="rounded-4 p-4 h-100 d-flex flex-column"
            style={{
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid rgba(255,255,255,0.09)',
                transition: 'transform 0.2s, box-shadow 0.2s',
                cursor: 'pointer'
            }}
            onMouseEnter={e => {
                e.currentTarget.style.transform = 'translateY(-4px)'
                e.currentTarget.style.boxShadow = `0 16px 40px rgba(0,0,0,0.3)`
                e.currentTarget.style.border = `1px solid ${coin.accent}55`
            }}
            onMouseLeave={e => {
                e.currentTarget.style.transform = 'translateY(0)'
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.border = '1px solid rgba(255,255,255,0.09)'
            }}
        >
            <div className="d-flex align-items-center justify-content-between mb-3">
                <div className="d-flex align-items-center gap-2">
                    <div
                        className="rounded-circle d-flex align-items-center justify-content-center overflow-hidden"
                        style={{ width: '40px', height: '40px', background: coin.bg, flexShrink: 0 }}
                    >
                        <img src={coin.img} alt={coin.name} width="26" height="26" style={{ objectFit: 'contain' }} />
                    </div>
                    <div>
                        <div className="text-white fw-bold" style={{ fontSize: '14px', lineHeight: 1.2 }}>{coin.name}</div>
                        <div style={{ color: '#9d9db8', fontSize: '12px' }}>{coin.symbol}</div>
                    </div>
                </div>
                <span
                    className="px-2 py-1 rounded-2 fw-semibold"
                    style={{
                        background: coin.up ? 'rgba(74,222,128,0.12)' : 'rgba(248,113,113,0.12)',
                        color: coin.up ? '#4ade80' : '#f87171',
                        fontSize: '12px'
                    }}
                >
                    {coin.change}
                </span>
            </div>
            <div className="my-2" style={{ height: '50px' }}>
                <svg viewBox="0 0 200 50" width="100%" height="50" preserveAspectRatio="none">
                    <defs>
                        <linearGradient id={`grad-${coin.id}`} x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor={coin.accent} stopOpacity="0.3" />
                            <stop offset="100%" stopColor={coin.accent} stopOpacity="0" />
                        </linearGradient>
                    </defs>
                    <path
                        d={coin.chart + ` L200,50 L0,50 Z`}
                        fill={`url(#grad-${coin.id})`}
                    />
                    <path
                        d={coin.chart}
                        fill="none"
                        stroke={coin.accent}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            <div className="mt-auto pt-2">
                <div className="text-white fw-bold" style={{ fontSize: '20px' }}>{coin.price}</div>
                <div className="d-flex align-items-center justify-content-between mt-1">
                    <span style={{ color: '#9d9db8', fontSize: '12px' }}>Market Cap</span>
                    <span style={{ color: '#fff', fontSize: '13px', fontWeight: 600 }}>{coin.cap}</span>
                </div>
            </div>

            <button
                className="btn w-100 mt-3 fw-semibold rounded-3"
                style={{ background: coin.accent + '22', color: coin.accent, border: `1px solid ${coin.accent}44`, fontSize: '13px', padding: '8px' }}
            >
                Trade {coin.symbol}
            </button>
        </div>
    </div>
)

export default ProductSlider
