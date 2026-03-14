import React from 'react'

const Navbar = () => {

    const scrollToSection = (id) => {
        const el = document.getElementById(id)
        if (el) {
            const offcanvasEl = document.getElementById('navOffcanvas')
            if (offcanvasEl) {
                const bsOffcanvas = window.bootstrap?.Offcanvas?.getInstance(offcanvasEl)
                if (bsOffcanvas) {
                    bsOffcanvas.hide()
                }
            }
            setTimeout(() => {
                el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }, 350)
        }
    }

    const navLinks = [
        { label: 'Home', id: 'hero', icon: 'bi-house' },
        { label: 'Features', id: 'features', icon: 'bi-stars' },
        { label: 'Portfolio', id: 'portfolio', icon: 'bi-pie-chart' },
        { label: 'Buy & Sell', id: 'sell', icon: 'bi-arrow-left-right' },
        { label: 'Account', id: 'account', icon: 'bi-person-circle' },
        { label: 'Testimonials', id: 'testimonial', icon: 'bi-chat-quote' },
        { label: 'FAQ', id: 'faq', icon: 'bi-question-circle' },
        { label: 'Download', id: 'download', icon: 'bi-download' },
    ]

    return (
        <>
            <nav className="navbar navbar-light bg-white shadow-sm fixed-top py-3" style={{ zIndex: 1040 }}>
                <div className="container">
                    <div className="d-flex align-items-center justify-content-between w-100">

                        <a
                            href="#hero"
                            className="navbar-brand mb-0"
                            onClick={(e) => { e.preventDefault(); scrollToSection('hero') }}
                        >
                            <img
                                src="https://famous-souffle-7b597e.netlify.app/images/logo/logo-black.svg"
                                alt="Fugu Logo"
                                height="30"
                            />
                        </a>

                        <ul className="nav d-none d-lg-flex align-items-center gap-0 mb-0">
                            {navLinks.map(link => (
                                <li className="nav-item" key={link.id}>
                                    <button
                                        onClick={() => scrollToSection(link.id)}
                                        className="nav-link btn btn-link border-0 text-dark px-3 py-2"
                                        style={{ fontWeight: 500, fontSize: '15px', textDecoration: 'none', boxShadow: 'none' }}
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>

                        <div className="d-flex align-items-center gap-2">
                            <button
                                className="btn btn-dark px-4 py-2 rounded-3 fw-semibold d-none d-lg-inline-block"
                                onClick={() => scrollToSection('download')}
                                style={{ fontSize: '14px' }}
                            >
                                Get Started
                            </button>

                            <button
                                type="button"
                                className="btn d-flex align-items-center justify-content-center"
                                data-bs-toggle="offcanvas"
                                data-bs-target="#navOffcanvas"
                                aria-controls="navOffcanvas"
                                style={{
                                    width: '42px',
                                    height: '42px',
                                    background: '#0f0f1a',
                                    borderRadius: '10px',
                                    border: 'none',
                                    flexShrink: 0
                                }}
                            >
                                <i className="bi bi-list text-white" style={{ fontSize: '22px', lineHeight: 1 }}></i>
                            </button>
                        </div>

                    </div>
                </div>
            </nav>
            <div
                className="offcanvas offcanvas-end"
                tabIndex="-1"
                id="navOffcanvas"
                aria-labelledby="navOffcanvasLabel"
                style={{ width: '300px', zIndex: 1055 }}
            >
                <div className="offcanvas-header px-4 py-3" style={{ borderBottom: '1px solid #f0f0f0' }}>
                    <img
                        src="https://famous-souffle-7b597e.netlify.app/images/logo/logo-black.svg"
                        alt="Fugu"
                        height="26"
                        id="navOffcanvasLabel"
                    />
                    <button
                        type="button"
                        className="btn-close"
                        data-bs-dismiss="offcanvas"
                        aria-label="Close"
                    ></button>
                </div>

                <div className="offcanvas-body d-flex flex-column p-0">

                    <div className="px-4 pt-4 pb-2">
                        <span
                            className="text-muted fw-bold"
                            style={{ fontSize: '11px', letterSpacing: '0.1em', textTransform: 'uppercase' }}
                        >
                            Navigate to Section
                        </span>
                    </div>

                    <ul className="list-unstyled px-3 mb-0" style={{ flex: 1 }}>
                        {navLinks.map((link, i) => (
                            <li key={link.id}>
                                <button
                                    className="btn w-100 text-start d-flex align-items-center gap-3 px-3 py-3 rounded-3 border-0"
                                    onClick={() => scrollToSection(link.id)}
                                    style={{
                                        color: '#0f0f1a',
                                        fontWeight: 500,
                                        fontSize: '15px',
                                        background: 'transparent',
                                        transition: 'background 0.15s',
                                        boxShadow: 'none'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#f6f6f6'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                                >
                                    <span
                                        className="fw-bold text-white d-flex align-items-center justify-content-center rounded-2"
                                        style={{
                                            width: '32px', height: '32px',
                                            background: '#0f0f1a',
                                            fontSize: '12px',
                                            flexShrink: 0
                                        }}
                                    >
                                        {String(i + 1).padStart(2, '0')}
                                    </span>

                                    <span className="d-flex align-items-center gap-2">
                                        <i className={`bi ${link.icon}`} style={{ fontSize: '15px', color: '#888' }}></i>
                                        {link.label}
                                    </span>

                                    <i className="bi bi-arrow-right ms-auto" style={{ fontSize: '13px', color: '#bbb' }}></i>
                                </button>
                            </li>
                        ))}
                    </ul>

                    <div className="p-4" style={{ borderTop: '1px solid #f0f0f0' }}>
                        <button
                            className="btn btn-dark w-100 py-3 rounded-3 fw-semibold"
                            style={{ fontSize: '15px' }}
                            onClick={() => scrollToSection('download')}
                        >
                            <i className="bi bi-rocket-takeoff me-2"></i>
                            Get Started
                        </button>
                        <p className="text-center text-muted mt-3 mb-0" style={{ fontSize: '12px' }}>
                            Available on iOS &amp; Android
                        </p>
                    </div>

                </div>
            </div>
        </>
    )
}

export default Navbar
