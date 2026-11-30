
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Clock,
  ShieldCheck,
  Truck,
  Search,
  ChevronLeft,
  ChevronRight,
  Flame,
  Star
} from 'lucide-react'
import { useState, useEffect } from 'react'
import { getFoods } from '../services/api'
import FoodCard from '../components/FoodCard'
import SectionTitle from '../components/SectionTitle'

const categories = ['All', 'Burgers', 'Pizza', 'Chicken', 'Sides', 'Drinks']

const slides = [
  {
    tag: 'THE ULTIMATE CRAVING',
    title: 'Burgers that\nhit different.',
    description: 'Juicy, cheesy, messy in the best way. Your favourite burger, made fresh and delivered hot.',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=1400&q=90',
    label: 'Signature Burger',
    number: '01'
  },
  {
    tag: 'FRESH FROM OUR KITCHEN',
    title: 'Good food.\nGreat mood.',
    description: 'From crispy bites to irresistible flavours, find something worth getting excited about.',
    image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1400&q=90',
    label: 'Freshly prepared',
    number: '02'
  },
  {
    tag: 'MADE TO BE SHARED',
    title: 'A little spice.\nA lot of love.',
    description: 'Treat yourself to a delicious spread of comfort food. Because every meal deserves a little extra.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1400&q=90',
    label: 'Food & friends',
    number: '03'
  }
]

export default function Home() {
  const [category, setCategory] = useState('All')
  const [search, setSearch] = useState('')
  const [slide, setSlide] = useState(0)

  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  // Fetch foods from MongoDB through backend API
  useEffect(() => {
    const fetchFoods = async () => {
      try {
        setLoading(true)
        const data = await getFoods()
        setFoods(data)
        setError('')
      } catch (err) {
        setError('Unable to load foods. Please try again.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchFoods()
  }, [])

  useEffect(() => {
    const timer = setInterval(() => {
      setSlide(current => (current + 1) % slides.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [])

  const nextSlide = () => {
    setSlide(current => (current + 1) % slides.length)
  }

  const prevSlide = () => {
    setSlide(current => (current - 1 + slides.length) % slides.length)
  }

  const list = foods.filter(
    f =>
      f.isAvailable !== false &&
      (category === 'All' || f.category === category) &&
      f.name.toLowerCase().includes(search.toLowerCase())
  )

  const currentSlide = slides[slide]

  return (
    <>
      {/* HERO SLIDER */}

      <section className="modern-hero container">
        <div className="modern-hero-copy" key={`copy-${slide}`}>
          <div className="hero-tag">
            <span className="hero-tag-dot"></span>
            {currentSlide.tag}
          </div>

          <h1>
            {currentSlide.title.split('\n').map((line, index) => (
              <span key={index} className="hero-title-line">
                {line}
                {index === 0 && slide === 0 && (
                  <span className="hero-title-accent">.</span>
                )}
              </span>
            ))}
          </h1>

          <p>{currentSlide.description}</p>

          <div className="modern-hero-actions">
            <Link to="/menu" className="primary-btn hero-order-btn">
              Order now <ArrowRight size={18} />
            </Link>

            <Link to="/menu" className="hero-discover-link">
              Discover menu <ArrowRight size={16} />
            </Link>
          </div>

          <div className="hero-mini-stats">
            <div className="hero-rating">
              <div className="hero-rating-stars">
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
                <Star size={15} fill="currentColor" />
              </div>
              <strong>Delicious every time</strong>
              <span>Made for your cravings</span>
            </div>

            <div className="hero-stat-divider"></div>

            <div className="hero-delivery-stat">
              <span className="hero-stat-icon">
                <Clock size={18} />
              </span>
              <div>
                <strong>Fresh & hot</strong>
                <span>Right to your door</span>
              </div>
            </div>
          </div>
        </div>

        {/* SLIDER VISUAL */}

        <div className="modern-hero-visual">
          <div className="hero-image-stage">
            <div className="hero-image-backdrop"></div>

            <img
              key={currentSlide.image}
              src={currentSlide.image}
              alt={currentSlide.label}
              className="modern-hero-image"
            />

            <div className="hero-image-shine"></div>

            <div className="hero-floating-label">
              <span className="floating-label-icon">
                <Flame size={19} />
              </span>
              <div>
                <strong>{currentSlide.label}</strong>
                <span>Prepared with love</span>
              </div>
            </div>

            <div className="hero-round-badge">
              <span>MADE</span>
              <strong>FRESH</strong>
              <span>DAILY</span>
            </div>

            <div className="hero-slide-number">
              <span>{currentSlide.number}</span>
              <span className="slide-number-line"></span>
              <span>03</span>
            </div>
          </div>

          <div className="hero-slider-controls">
            <div className="hero-slider-dots">
              {slides.map((item, index) => (
                <button
                  key={item.number}
                  onClick={() => setSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                  className={`hero-dot ${slide === index ? 'hero-dot-active' : ''}`}
                />
              ))}
            </div>

            <div className="hero-slider-arrows">
              <button onClick={prevSlide} aria-label="Previous slide">
                <ChevronLeft size={20} />
              </button>

              <button onClick={nextSlide} aria-label="Next slide">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* BENEFITS */}

      <section className="benefits container modern-benefits">
        <div>
          <Truck />
          <strong>Fast Delivery</strong>
          <span>Meals delivered with care</span>
        </div>

        <div>
          <ShieldCheck />
          <strong>Fresh Ingredients</strong>
          <span>Quality in every bite</span>
        </div>

        <div>
          <Clock />
          <strong>Easy Ordering</strong>
          <span>Order in just a few clicks</span>
        </div>
      </section>

      {/* POPULAR FOOD */}

      <section className="menu-section container modern-popular">
        <SectionTitle
          eyebrow="A LITTLE BIT OF EVERYTHING"
          title="Cravings worth sharing."
          description="Handpicked favourites. Freshly made. Seriously delicious."
        />

        <div className="menu-tools">
          <div className="search-box">
            <Search size={18} />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search for a dish..."
            />
          </div>

          <Link to="/menu" className="text-link">
            View full menu <ArrowRight size={16} />
          </Link>
        </div>

        <div className="category-pills">
          {categories.map(c => (
            <button
              key={c}
              className={category === c ? 'pill-active' : 'category-pill'}
              onClick={() => setCategory(c)}
            >
              {c}
            </button>
          ))}
        </div>

        {loading && (
          <div className="empty-state">
            <p>Loading delicious food...</p>
          </div>
        )}

        {!loading && error && (
          <div className="empty-state">
            <h2>Something went wrong</h2>
            <p>{error}</p>
          </div>
        )}

        {!loading && !error && (
          <>
            <div className="food-grid">
              {list.slice(0, 6).map(f => (
                <FoodCard key={f._id} food={{ ...f, id: f._id }} />
              ))}
            </div>

            {list.length === 0 && (
              <div className="empty-state">
                <h2>No dishes found</h2>
                <p>Try searching for something else.</p>
              </div>
            )}
          </>
        )}

        <div className="center-btn">
          <Link to="/menu" className="secondary-btn">
            Explore all dishes <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* FINAL CTA */}

      <section className="modern-cta container">
        <div className="modern-cta-copy">
          <span className="eyebrow">GOOD FOOD IS ALWAYS A GOOD IDEA</span>

          <h2>
            Your next
            <span> favourite meal</span>
            is waiting.
          </h2>

          <p>
            Take a break from the ordinary. Explore our menu
            and let the good food do the talking.
          </p>

          <Link to="/menu" className="primary-btn">
            Let's order <ArrowRight size={18} />
          </Link>
        </div>

        <div className="modern-cta-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=85"
            alt="A delicious food spread"
            className="modern-cta-image"
          />

          <div className="cta-image-label">
            <Flame size={18} />
            <span>Good things are cooking</span>
          </div>
        </div>
      </section>
    </>
  )
}
