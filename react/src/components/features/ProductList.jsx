import { ProductCard } from './ProductCard'

export function ProductList({ products, onAddToCart }) {
  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Shop Now</h1>
        <p className="text-gray-600 text-lg">Buy or Bid - Fast Shipping with Smart Pricing!</p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {products.map(product => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={onAddToCart}
          />
        ))}
      </div>

      {/* Empty State */}
      {products.length === 0 && (
        <div className="col-span-full text-center py-20">
          <div className="inline-block p-8 bg-yellow-100 rounded-lg">
            <svg className="w-16 h-16 mx-auto mb-4 text-yellow-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" strokeWidth="1.5"/>
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2 0a2 2 0 012 2v12a2 2 0 01-2 2l-6-6M3 5a2 2 0 012 2v8a2 2 0 01-2 2l4 4M12 17l5 5 5 5 5 5 5 5 5m5-5v-2l-4-4"/>
            </svg>
            <p className="text-gray-800 font-semibold">No products available</p>
            <p className="text-gray-600 text-sm mt-2">Check back soon!</p>
          </div>
        </div>
      )}
    </div>
  )
}

export default ProductList
