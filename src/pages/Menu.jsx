
import { useState, useEffect } from 'react'
import { Search } from 'lucide-react'
import { getFoods } from '../services/api'
import FoodCard from '../components/FoodCard'
import SectionTitle from '../components/SectionTitle'

const categories = ['All', 'Burgers', 'Pizza', 'Chicken', 'Sides', 'Drinks']

export default function Menu() {
  const [cat, setCat] = useState('All')
  const [search, setSearch] = useState('')
  const [foods, setFoods] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const fetchFoods = async () => {
      try {
        const data = await getFoods()
        setFoods(data)
      } catch (err) {
        setError('Unable to load menu. Please try again.')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    fetchFoods()
  }, [])

  const list = foods.filter(
    f =>
      f.isAvailable !== false &&
      (cat === 'All' || f.category === cat) &&
      f.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <main className="container page-space">

      <SectionTitle
        eyebrow="MADE FRESH TO ORDER"
        title="Our Menu"
        description="Explore our delicious selection and find your next favourite."
      />

      <div className="menu-tools">
        <div className="search-box">
          <Search size={18} />
          <input
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Search food..."
          />
        </div>
      </div>

      <div className="category-pills">
        {categories.map(c => (
          <button
            key={c}
            className={cat === c ? 'pill-active' : 'category-pill'}
            onClick={() => setCat(c)}
          >
            {c}
          </button>
        ))}
      </div>

      {loading && (
        <div className="empty-state">
          Loading menu...
        </div>
      )}

      {!loading && error && (
        <div className="empty-state">
          {error}
        </div>
      )}

      {!loading && !error && (
        <>
          {list.length > 0 ? (
            <div className="food-grid">
              {list.map(f => (
                <FoodCard
                  key={f._id}
                  food={{ ...f, id: f._id }}
                />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              No items found. Try another search.
            </div>
          )}
        </>
      )}

    </main>
  )
}
