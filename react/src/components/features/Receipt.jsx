export function Receipt({ orderResult, onReturnToShop }) {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(price)
  }

  if (!orderResult) return null

  const { order, appliedRules } = orderResult

  // Determine status color and icon
  const getStatusColor = (status) => {
    const colors = {
      'PENDING': 'bg-yellow-100 text-yellow-800',
      'DISCOUNT_20': 'bg-green-100 text-green-800',
      'DISCOUNT_10_VIP': 'bg-blue-100 text-blue-800',
      'SEASONAL_DISCOUNT': 'bg-purple-100 text-purple-800',
      'FREE_SHIPPING': 'bg-cyan-100 text-cyan-800',
      'REJECTED': 'bg-red-100 text-red-800',
      'FLAGGED_FOR_REVIEW': 'bg-orange-100 text-orange-800',
      'TAX_CALCULATED': 'bg-gray-100 text-gray-800'
    }
    return colors[status] || 'bg-gray-100 text-gray-800'
  }

  const getStatusIcon = (status) => {
    const icons = {
      'DISCOUNT_20': '✨',
      'DISCOUNT_10_VIP': '👑',
      'SEASONAL_DISCOUNT': '❄️',
      'FREE_SHIPPING': '🚚',
      'REJECTED': '❌',
      'FLAGGED_FOR_REVIEW': '⚠️',
      'TAX_CALCULATED': '💰'
    }
    return icons[status] || '📋'
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden">
          <div className="bg-green-600 p-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-white">
                  <span className="text-yellow-300">e</span>
                  <span className="text-white">bay</span>
                  <span className="text-yellow-300">-ish</span>
                  <span className="text-white"> Receipt</span>
                </h1>
                <p className="text-green-100">
                  Powered by Drools Pricing Engine
                </p>
              </div>
              <button
                onClick={onReturnToShop}
                className="text-white hover:bg-green-700 transition-colors px-4 py-2 rounded"
              >
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L9.414 1.707a1 1 0 001.414 0-3.293L2.293 2.293a1 1 0 001.707 2.293 9.293a1 1 0 00-2.828 2.29 0-01-2.828 0-3.172l-3.586-3.586A2 2 0 011-1h-2.293l-4.293a1 1 0 011 1h-2.293a1 1 0 001-1h-2.293A2 2 0 011-1h-2.293z" clipRule="evenodd"/>
                </svg>
              </button>
            </div>
          </div>

          {/* Order Details */}
          <div className="p-8 space-y-6">
            {/* Order Status */}
            <div className={`${getStatusColor(order.status)} rounded-lg p-4`}>
              <div className="flex items-center gap-3">
                <span className="text-2xl mr-2">{getStatusIcon(order.status)}</span>
                <div>
                  <p className="text-xs uppercase tracking-wide mb-1">Order Status</p>
                  <p className="font-bold text-lg">{order.status.replace(/_/g, ' ')}</p>
                </div>
              </div>
            </div>

            {/* Order Summary */}
            <div className="border border-gray-200 rounded-lg p-6 space-y-4">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Order Summary</h3>

              {/* Order ID */}
              <div className="flex justify-between">
                <span className="text-gray-600">Order ID</span>
                <span className="font-mono text-gray-900">{order.id}</span>
              </div>

              {/* Subtotal */}
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="font-bold text-gray-900">{formatPrice(order.totalAmount)}</span>
              </div>

              {/* Discount */}
              {order.discount && parseFloat(order.discount) > 0 && (
                <div className="flex justify-between text-green-600">
                  <span className="flex items-center gap-2">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 011.414 0L9.414 1.707a1 1 0 001.414 0-3.293L2.293 2.293a1 1 0 001.707 2.293 9.293a1 1 0 00-2.828 2.29 0-01-2.828 0-3.172l-3.586-3.586A2 2 0 011-1h-2.293l-4.293a1 1 0 011 1h-2.293a1 1 0 001-1h-2.293A2 2 0 011-1h-2.293z" clipRule="evenodd"/>
                    </svg>
                    Discount Applied
                  </span>
                  <span className="font-bold">-{formatPrice(order.discount)}</span>
                </div>
              )}

              {/* Shipping */}
              <div className="flex justify-between">
                <span className="text-gray-600">Shipping</span>
                {order.freeShipping ? (
                  <span className="font-bold text-green-600">FREE 🚚</span>
                ) : (
                  <span className="font-bold text-gray-900">{formatPrice(order.shippingCost)}</span>
                )}
              </div>

              {/* Tax */}
              {order.tax && parseFloat(order.tax) > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax (8%)</span>
                  <span className="font-bold text-gray-900">{formatPrice(order.tax)}</span>
                </div>
              )}

              {/* Total */}
              <div className="flex justify-between pt-4 border-t border-gray-200">
                <span className="text-xl font-bold text-gray-900">Total</span>
                <span className="text-2xl font-bold text-green-600">{formatPrice(order.finalAmount)}</span>
              </div>
            </div>

            {/* Applied Rules Breakdown */}
            <div className="bg-blue-50 rounded-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Drools Rules Applied
              </h3>

              <div className="space-y-3">
                {appliedRules && appliedRules.map((rule, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <span className="text-2xl">{index + 1}.</span>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{rule}</p>
                      <p className="text-sm text-gray-600 mt-1">This rule was evaluated and applied to your order.</p>
                    </div>
                  </div>
                ))}

                {appliedRules && appliedRules.length === 0 && (
                  <div className="text-center py-4">
                    <svg className="w-12 h-12 mx-auto mb-2 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 008 0l4 4a8 8 0 008 0l4 4a8 8 0 004.414l-4.414a8 8 0 008 008-8l-8a8 8 0 00-8-8l-8a8 8 0 000-4.414L5.707 7.293a1 1 0 011-1h-2.293a1 1 0 001-1h-2.293A2 2 0 011-1h-2.293z" clipRule="evenodd"/>
                    </svg>
                    <p className="text-gray-600">No rules were applied</p>
                  </div>
                )}
              </div>
            </div>

            {/* Rejection Reason */}
            {order.status === 'REJECTED' && order.rejectionReason && (
              <div className="bg-red-100 text-red-800 rounded-lg p-6 text-center">
                <svg className="w-12 h-12 mx-auto mb-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 008 0l4 4a8 8 0 008 0l4 4a8 8 0 004.414l-4.414a8 8 0 008 008-8l-8a8 8 0 000-4.414L5.707 7.293a1 1 0 011-1h-2.293a1 1 0 001-1h-2.293A2 2 0 011-1h-2.293z" clipRule="evenodd"/>
                </svg>
                <p className="font-bold text-lg mb-2">{order.rejectionReason}</p>
                <p className="text-sm">Please contact support for assistance.</p>
              </div>
            )}

            {/* Suspicious Order Warning */}
            {order.suspicious && (
              <div className="bg-orange-100 text-orange-800 rounded-lg p-6 text-center">
                <svg className="w-12 h-12 mx-auto mb-3" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M12 9a2 2 0 003.586-.893 3.586l-3.586 3.586a2 2 0 003.586-.893 3.586 5.293a2 2 0 01.414 0-3.293L15.707 7.293a1 1 0 001.414 0-3.293a2 2 0 004.414l-4.414a8 8 0 008 0l-8a8 8 0 008 008-8l-8a8 8 0 008 8l-8a8 8 0 008 0l-8a8 8 0 00-8l-8a8 8 0 000-4.414L5.707 7.293a1 1 0 011-1h-2.293a1 1 0 001-1h-2.293A2 2 0 011-1h-2.293z" clipRule="evenodd"/>
                </svg>
                <p className="font-bold text-lg mb-2">⚠️ Order Flagged for Review</p>
                <p className="text-sm">This high-value order has been flagged for manual review.</p>
              </div>
            )}

            {/* Return to Shop Button */}
            <button
              onClick={onReturnToShop}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-6 rounded-lg text-lg transition-colors flex items-center justify-center gap-2"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L9.414 1.707a1 1 0 001.414 0-3.293L2.293 2.293a1 1 0 001.707 2.293 9.293a1 1 0 00-2.828 2.29 0-01-2.828 0-3.172l-3.586-3.586A2 2 0 011-1h-2.293l-4.293a1 1 0 011 1h-2.293a1 1 0 001-1h-2.293A2 2 0 011-1h-2.293z" clipRule="evenodd"/>
              </svg>
              <span>Continue Shopping</span>
            </button>
          </div>

          {/* Footer */}
          <div className="bg-gray-100 px-8 py-4 text-center text-sm text-gray-600">
            <p>Thank you for shopping with Drools Pricing Demo!</p>
            <p className="mt-1">All prices and calculations are handled by the business rules engine.</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Receipt
