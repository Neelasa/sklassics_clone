import { CATEGORIES } from '../data/homeData'
import { CategoryCard } from './CategoryCard'
import './CategoryGrid.css'

export function CategoryGrid() {
  return (
    <section id="categories" className="categories" aria-label="Service categories">
      <div className="container">
        <div className="categories__grid">
          {CATEGORIES.map((item) => (
            <CategoryCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}
