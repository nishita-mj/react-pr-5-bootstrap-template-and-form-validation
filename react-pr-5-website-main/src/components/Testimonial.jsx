import React from 'react'

const testimonials = [
    {
        img: 'https://famous-souffle-7b597e.netlify.app/images/all-img/testimonial1.png',
        name: 'Marcel Gafam',
        handle: '@margafam',
        title: 'Very satisfied 😊',
        text: 'I started with the Fugu app and now I am planning on upgrading to higher value & $25 welcome bonus.',
    },
    {
        img: 'https://famous-souffle-7b597e.netlify.app/images/all-img/testimonial2.png',
        name: 'Patrick Perfetto',
        handle: '@patrickfetto',
        title: 'Really happy with the app 💰',
        text: 'My experience is great & the app is very well designed. Crypto marketing is very good.',
    },
    {
        img: 'https://famous-souffle-7b597e.netlify.app/images/all-img/testimonial3.png',
        name: 'Alex Zansir',
        handle: '@alexzan',
        title: 'I love it! ❤️',
        text: 'I have been using Fugu crypto app since December 2021. Everything is smooth and secure.',
    },
    {
        img: 'https://famous-souffle-7b597e.netlify.app/images/all-img/testimonial1.png',
        name: 'Sara Khan',
        handle: '@sarakhan',
        title: 'Best crypto app out there 🚀',
        text: 'Fugu has changed the way I invest. The interface is clean and the portfolio tracker is amazing.',
    },
    {
        img: 'https://famous-souffle-7b597e.netlify.app/images/all-img/testimonial2.png',
        name: 'James Forrest',
        handle: '@jamesf',
        title: 'Highly recommend 🌟',
        text: 'Seamless onboarding, great customer support, and incredible tools for managing my digital assets.',
    },
    {
        img: 'https://famous-souffle-7b597e.netlify.app/images/all-img/testimonial3.png',
        name: 'Lena Morel',
        handle: '@lenamorel',
        title: 'Simple & powerful 💎',
        text: 'Finally an app that makes crypto easy to understand and trade. The rewards program is a huge plus!',
    },
]

const slides = []
for (let i = 0; i < testimonials.length; i += 3) {
    slides.push(testimonials.slice(i, i + 3))
}

const Testimonial = () => {
    return (
        <section className="testimonial-section" id="testimonial">
            <div className="container">
                <div className="row mb-5">
                    <div className="col-12 text-center">
                        <h2 className="testimonial-title">
                            User gives feedback <br /> using our crypto app
                        </h2>
                        <p className="text-muted mt-3" style={{ fontSize: '16px' }}>
                            Join thousands of happy users worldwide
                        </p>
                    </div>
                </div>

                <div id="testimonialCarousel" className="carousel slide" data-bs-ride="carousel" data-bs-interval="4000">

                    <div className="carousel-indicators" style={{ bottom: '-50px' }}>
                        {slides.map((_, idx) => (
                            <button
                                key={idx}
                                type="button"
                                data-bs-target="#testimonialCarousel"
                                data-bs-slide-to={idx}
                                className={idx === 0 ? 'active' : ''}
                                aria-label={`Slide ${idx + 1}`}
                                style={{
                                    width: idx === 0 ? '32px' : '10px',
                                    height: '10px',
                                    borderRadius: '5px',
                                    background: '#0f0f1a',
                                    border: 'none',
                                    opacity: idx === 0 ? 1 : 0.3,
                                    transition: 'all 0.3s'
                                }}
                            ></button>
                        ))}
                    </div>

                    <div className="carousel-inner pb-5">
                        {slides.map((group, idx) => (
                            <div className={`carousel-item ${idx === 0 ? 'active' : ''}`} key={idx}>
                                <div className="row g-4">
                                    {group.map((t, i) => (
                                        <div className="col-md-4" key={i}>
                                            <div className="testimonial-card h-100">
                                                <div className="user-info">
                                                    <img src={t.img} alt={t.name} />
                                                    <div>
                                                        <h6>{t.name}</h6>
                                                        <span>{t.handle}</span>
                                                    </div>
                                                </div>
                                                <h5>{t.title}</h5>
                                                <p>{t.text}</p>
                                                <div className="mt-auto pt-3 d-flex gap-1">
                                                    {[1,2,3,4,5].map(s => (
                                                        <i key={s} className="bi bi-star-fill" style={{ color: '#ffc83e', fontSize: '14px' }}></i>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    <button
                        className="carousel-control-prev"
                        type="button"
                        data-bs-target="#testimonialCarousel"
                        data-bs-slide="prev"
                        style={{ width: '48px', height: '48px', background: '#0f0f1a', borderRadius: '50%', top: '50%', transform: 'translateY(-50%)', left: '-60px', opacity: 1 }}
                    >
                        <i className="bi bi-chevron-left text-white" style={{ fontSize: '18px' }}></i>
                    </button>
                    <button
                        className="carousel-control-next"
                        type="button"
                        data-bs-target="#testimonialCarousel"
                        data-bs-slide="next"
                        style={{ width: '48px', height: '48px', background: '#0f0f1a', borderRadius: '50%', top: '50%', transform: 'translateY(-50%)', right: '-60px', opacity: 1 }}
                    >
                        <i className="bi bi-chevron-right text-white" style={{ fontSize: '18px' }}></i>
                    </button>
                </div>
            </div>
        </section>
    )
}

export default Testimonial
