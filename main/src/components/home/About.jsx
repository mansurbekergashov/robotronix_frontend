import { useEffect, useState } from 'react'

// "Taqdirlash marosimi" video (vertical, 27 s). Set to null to hide the play button.
const ABOUT_VIDEO_SRC = '/assets/videos/taqdirlash-marosimi.mp4'
const ABOUT_VIDEO_POSTER = '/assets/videos/taqdirlash-marosimi.webp'

const VideoModal = ({ src, poster, onClose }) => {
    useEffect(() => {
        const onKey = (e) => e.key === 'Escape' && onClose()
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
    }, [onClose])

    return (
        <div className="video-modal" role="dialog" aria-modal="true" aria-label="Robotronix haqida video" onClick={onClose}>
            <div className="video-modal__box" onClick={(e) => e.stopPropagation()}>
                <button type="button" className="video-modal__close" onClick={onClose} aria-label="Yopish">
                    <i className="fas fa-times" aria-hidden="true"></i>
                </button>
                <video src={src} poster={poster} controls autoPlay playsInline />
            </div>
        </div>
    )
}

const About = () => {
    const [videoOpen, setVideoOpen] = useState(false)

    const achievements = [
        "Farg'ona viloyatida 10 dan ortiq hamkor maktablar",
        "Xalqaro tanlovlarda sovrinli o'rinlar (WRO, Technovation, FGC)",
        "Respublika Ta'lim Markazi bilan hamkorlik"
    ]

    const stats = [
        { number: '900+', label: "Tayyorlangan o'qituvchi" },
        { number: '2000+', label: "Muvaffaqiyatli o'quvchi" },
        { number: '15+', label: 'Xalqaro yutuq' }
    ]

    return (
        <section id="about" className="about">
            <div className="container">
                <div className="about-content">
                    <div className="about-text" data-aos="fade-right">
                        <h2 className="section-title">Robotronix haqida</h2>
                        <p className="about-description">
                            "Robotronix" — O'zbekistonda robototexnika ta'limini
                            yangi bosqichga olib chiqishni maqsad qilgan
                            innovatsion markazdir. Biz nafaqat bolalarga, balki
                            maktab o'qituvchilariga ham zamonaviy
                            texnologiyalarni o'rgatamiz.
                        </p>

                        <div className="achievements">
                            <div className="achievement-item">
                                <h4>Bizning yutuqlarimiz:</h4>
                                <ul>
                                    {achievements.map((achievement, index) => (
                                        <li key={index}>{achievement}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>

                        <div className="mission">
                            <h4>Missiyamiz:</h4>
                            <p>
                                Yoshlarni texnologiya iste'molchisidan
                                texnologiya ixtirochisiga aylantirish.
                            </p>
                        </div>
                    </div>

                    <div className="about-visual" data-aos="fade-left">
                        <div className="about-image">
                            <img
                                src="/assets/images/home/graduates.webp"
                                alt="Robotronix bitiruvchilari sertifikatlari bilan"
                                loading="lazy"
                                decoding="async"
                            />
                            {ABOUT_VIDEO_SRC && (
                                <button
                                    type="button"
                                    className="play-button"
                                    onClick={() => setVideoOpen(true)}
                                    aria-label="Videoni ko'rish"
                                >
                                    <i className="fas fa-play" aria-hidden="true"></i>
                                </button>
                            )}
                        </div>

                        <div className="floating-stats">
                            {stats.map((stat, index) => (
                                <div key={index} className="stat-card">
                                    <span className="stat-number">{stat.number}</span>
                                    <span className="stat-label">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
            {videoOpen && <VideoModal src={ABOUT_VIDEO_SRC} poster={ABOUT_VIDEO_POSTER} onClose={() => setVideoOpen(false)} />}
        </section>
    )
}

export default About
