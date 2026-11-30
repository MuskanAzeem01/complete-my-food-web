
import { Plus, Star } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function FoodCard({ food }) {
  const { add } = useCart()

  return (
    <article className="food-card">

      <div className="food-image-wrap">
        <img
          className="food-image"
          src={food.image}
          alt={food.name}
          loading="lazy"
        />

        {food.badge && (
          <span className="food-badge">{food.badge}</span>
        )}
      </div>

      <div className="food-card-body">

        <div className="food-title-row">
          <h3>{food.name}</h3>

          <span className="rating">
            <Star size={14} fill="currentColor" /> 4.8
          </span>
        </div>

        <p>{food.description}</p>

        <div className="food-bottom">
          <strong>
            Rs. {Number(food.price).toLocaleString()}
          </strong>

          <button
            className="add-btn"
            onClick={() => add(food)}
            aria-label={`Add ${food.name} to cart`}
          >
            <Plus size={18} /> Add
          </button>
        </div>

      </div>
    </article>
  )
}
