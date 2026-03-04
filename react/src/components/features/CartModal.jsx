export function CartModal({ cart, isOpen, onClose, onUpdateQuantity, onRemove, onCheckout, loading }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  const cartTotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0)
  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0)

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto" aria-labelledby="cart-title" role="dialog">
      {/* Backdrop */}
      <div className="flex items-center justify-center min-h-screen px-4">
        {/* Modal Panel */}
        <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-gray-200">
            <div className="flex items-center gap-3">
              <h2 id="cart-title" className="text-2xl font-bold text-gray-900">
                <span className="text-yellow-500">e</span>
                <span className="text-blue-600">bay</span>
                <span className="text-yellow-500">-ish</span>
                <span className="text-gray-500"> Cart</span>
              </h2>
              <span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold">
                {cartCount} items
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors p-2"
              aria-label="Close cart"
            >
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0l3.293 3.293a1 1 0 001.414 0-3.293L7.707 18.293a1 1 0 011.414 0-3.293 5.293 9.293a1 1 0 000.586-1.414l-3.293-3.293a1 1 0 001.414 0-3.293L3.707 7.293a1 1 0 001.414 0-3.293z" clipRule="evenodd"/>
              </svg>
            </button>
          </div>

          {/* Cart Items */}
          <div className="flex-1 overflow-y-auto p-6">
            {cart.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" strokeWidth="1.5"/>
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M21 21l-6-6m2 0a2 2 0 012 2v12a2 2 0 01-2 2l-6-6M3 5a2 2 0 012 2v8a2 2 0 01-2 2l4 4M12 17l5 5 5 5 5 5 5m5-5v-2l-4-4"/>
                </svg>
                <p className="text-gray-600">Your cart is empty</p>
                <p className="text-gray-500 text-sm mt-1">Add some items to get started!</p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map(item => (
                  <div key={item.id} className="flex gap-4 p-4 bg-gray-50 rounded-lg">
                    {/* Product Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-20 h-20 object-cover rounded"
                    />

                    {/* Product Details */}
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900 line-clamp-2">{item.name}</h4>
                      <p className="text-sm text-gray-600">{formatPrice(item.price)}</p>

                      {/* Quantity Controls */}
                      <div className="flex items-center gap-2 mt-2">
                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                          className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
                          disabled={loading}
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M3 10a1 1 0 011-1h12a1 1 0 011-1H4a1 1 0 001 1v5a1 1 0 011-1H4a1 1 0 001-1z" clipRule="evenodd"/>
                          </svg>
                        </button>

                        <span className="font-semibold">{item.quantity}</span>

                        <button
                          onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                          className="w-8 h-8 rounded-full bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center transition-colors"
                          disabled={loading}
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 5a1 1 0 011-1h4a1 1 0 011-1H4v4a1 1 0 011-1h4a1 1 0 001-1H3zm0 6h6a1 1 0 001 1v2a1 1 0 011-1h4a1 1 0 001-1H3zm0 6h6a1 1 0 001 1v2a1 1 0 011-1h4a1 1 0 001-1H3zm0 6h6a1 1 0 001 1v2a1 1 0 011-1h4a1 1 0 001-1H3z" clipRule="evenodd"/>
                          </svg>
                        </button>

                        {/* Remove Button */}
                        <button
                          onClick={() => onRemove(item.id)}
                          className="w-8 h-8 rounded-full bg-red-100 hover:bg-red-200 text-red-600 flex items-center justify-center transition-colors"
                          disabled={loading}
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L9.414 1.707a1 1 0 001.414 0-3.293L15.707 7.293a1 1 0 00-2.828-3.172l-3.586-3.586a2 2 0 01-2.828 0-3.172l-3.586-3.586A2 2 2 0 00-2.828 2.29 0-01-2.828 0-3.172L9.414 1.707a1 1 0 001.414 0-3.293L4.293 4.293a1 1 0 011.414 0-3.293A1 1 0 011 1h-2.293a1 1 0 011-1h-2.293a1 1 0 001-1l-2.293a1 1 0 001-1h-2.293A2 2 0 011-1h-2.293z" clipRule="evenodd"/>
                          </svg>
                        </button>
                      </div>

                      {/* Item Total */}
                      <div className="text-right">
                        <span className="text-lg font-bold text-gray-900">
                          {formatPrice(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer with Total and Checkout */}
          {cart.length > 0 && (
            <div className="p-6 border-t border-gray-200 bg-gray-50 space-y-4">
              {/* Subtotal */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600">Subtotal ({cartCount} items)</span>
                <span className="text-xl font-bold text-gray-900">{formatPrice(cartTotal)}</span>
              </div>

              {/* Shipping Estimation */}
              <div className="text-sm text-gray-500 text-center">
                * Shipping and discounts will be calculated at checkout by Drools Pricing Engine
              </div>

              {/* Checkout Button */}
              <button
                onClick={onCheckout}
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-lg text-lg transition-colors flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018 8v4a8 8 0 018-8H4a8 8 0 018-8h-8a8 8 0 018-8h-8a8 8 0 00-16-16z"></path>
                    </svg>
                    <span>Processing with Drools...</span>
                  </>
                ) : (
                  <>
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 011.414 0L9.414 1.707a1 1 0 001.414 0-3.293L2.293 2.293a1 1 0 001.707 2.293 9.293a1 1 0 000 4.414l-3.293-3.293A2 2 0 011-1h-2.293l-4.293a1 1 0 011 1h-2.293a1 1 0 001-1l-2.293a1 1 0 001-1h-2.293A2 2 0 011-1h-2.293z" clipRule="evenodd"/>
                    </svg>
                    <span>Proceed to Checkout</span>
                  </>
                )}
              </button>
            </div>
          )}

          {/* Close Button */}
          <div className="p-4 border-t border-gray-200">
            <button
              onClick={onClose}
              className="w-full bg-gray-200 hover:bg-gray-300 text-gray-700 font-semibold py-3 px-6 rounded-lg transition-colors"
              disabled={loading}
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default CartModal
