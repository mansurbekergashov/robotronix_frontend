const Partners = () => {
    // No image: shown as a text tile (Ideal School has no usable logo file yet)
    const partners = [
        { name: 'IT Park', image: '/assets/images/partners/it-park.png' },
        { name: 'Ideal Orzular', image: '/assets/images/partners/ideal-orzular.png' },
        { name: 'Ideal School' },
        { name: 'Parvoz', image: '/assets/images/partners/parvoz.png' },
        { name: 'Registon', image: '/assets/images/partners/registon.png' },
        { name: 'Beruniy', image: '/assets/images/partners/beruniy.png' },
        { name: 'Logos', image: '/assets/images/partners/logos.png' },
        { name: 'Saminov School', image: '/assets/images/partners/saminov.png' },
        { name: 'Ziyrak', image: '/assets/images/partners/ziyrak.png' },
        { name: 'Al Kamal', image: '/assets/images/partners/al-kamal.png' },
        { name: 'Edu Nova', image: '/assets/images/partners/edunova.png' },
        { name: 'iRobot', image: '/assets/images/partners/irobot.png' },
    ]


    return (
        <section className="partners" data-aos="fade-up">
            <div className="container">
                <div className="section-header">
                    <h2 className="section-title">Hamkorlarimiz</h2>
                    <p className="section-subtitle">
                        Bizga ishonuvchi tashkilotlar
                    </p>
                </div>

                <div className="partners-marquee">
                    <div className="partners-track">
                        {[...partners, ...partners].map((partner, index) => (
                            <div key={index} className="partner-logo">
                                {partner.image ? (
                                    <img src={partner.image} alt={partner.name} loading="lazy" decoding="async" />
                                ) : (
                                    <span className="partner-logo__text">{partner.name}</span>
                                )}
                                {partner.image && <span>{partner.name}</span>}
                            </div>
                        ))}
                    </div>
                </div>
            
            
            </div>
        </section>
    )
}


export default Partners

