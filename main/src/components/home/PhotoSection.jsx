/**
 * Photo grid section: the first photo is large (2x2), the rest fill the grid.
 * Used for "Darslarimizdan lavhalar" and "Natijalarimiz" on the home page.
 */
const PhotoSection = ({ id, title, subtitle, photos, soft = false }) => (
    <section id={id} className={`photo-section${soft ? ' photo-section--soft' : ''}`} data-aos="fade-up">
        <div className="container">
            <div className="section-header">
                <h2 className="section-title">{title}</h2>
                <p className="section-subtitle">{subtitle}</p>
            </div>

            <div className="photo-grid">
                {photos.map((photo, index) => (
                    <img
                        key={photo.src}
                        className={index === 0 ? 'photo-grid__item photo-grid__item--large' : 'photo-grid__item'}
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        decoding="async"
                    />
                ))}
            </div>
        </div>
    </section>
)

export default PhotoSection
