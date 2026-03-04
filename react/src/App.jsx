import { useState } from 'react'
import { api } from './services/api'
import './App.css'

function App() {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)

  const [formData, setFormData] = useState({
    orderId: '',
    customerId: '',
    customerName: 'Guest Customer',
    customerTier: 'STANDARD',
    blacklisted: false,
    orderCount: 1,
    totalAmount: 100,
    shippingCost: 0,
    products: []
  })

  const addProduct = () => {
    setFormData(prev => ({
      ...prev,
      products: [
        ...prev.products,
        {
          id: Date.now(),
          name: '',
          category: 'general',
          price: 0,
          quantity: 1
        }
      ]
    }))
  }

  const removeProduct = (index) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.filter((_, i) => i !== index)
    }))
  }

  const updateProduct = (index, field, value) => {
    setFormData(prev => ({
      ...prev,
      products: prev.products.map((p, i) =>
        i === index ? { ...p, [field]: value } : p
      )
    }))
  }

  const presets = [
    {
      name: '20% Discount',
      description: 'Order over $1000 triggers 20% discount',
      values: { totalAmount: 1200, orderCount: 10, customerTier: 'STANDARD', blacklisted: false, shippingCost: 15 }
    },
    {
      name: 'VIP Discount',
      description: 'VIP customers get 10% discount',
      values: { totalAmount: 500, orderCount: 15, customerTier: 'VIP', blacklisted: false, shippingCost: 5 }
    },
    {
      name: 'Free Shipping',
      description: 'Orders over $50 get free shipping',
      values: { totalAmount: 100, orderCount: 5, customerTier: 'STANDARD', blacklisted: false, shippingCost: 0 }
    },
    {
      name: 'Collectibles Discount',
      description: '15% off collectibles/antiques items',
      values: { totalAmount: 800, orderCount: 8, customerTier: 'STANDARD', blacklisted: false, shippingCost: 15 },
      products: [{ id: Date.now(), name: 'Vintage Watch', category: 'collectibles', price: 800, quantity: 1 }]
    },
    {
      name: 'Order Rejection',
      description: 'Blacklisted customers get rejected',
      values: { totalAmount: 100, orderCount: 1, customerTier: 'STANDARD', blacklisted: true, shippingCost: 10 }
    },
    {
      name: 'Suspicious Order',
      description: 'High value ($5000+) from new customer gets flagged',
      values: { totalAmount: 6000, orderCount: 2, customerTier: 'PREMIUM', blacklisted: false, shippingCost: 50 }
    },
    {
      name: 'No Rules',
      description: 'Small order from standard customer',
      values: { totalAmount: 25, orderCount: 20, customerTier: 'STANDARD', blacklisted: false, shippingCost: 5 }
    },
    {
      name: 'Combined Discounts',
      description: 'VIP + High value = both discounts',
      values: { totalAmount: 2000, orderCount: 3, customerTier: 'VIP', blacklisted: false, shippingCost: 0 }
    }
  ]

  const applyPreset = (preset) => {
    setFormData(prev => ({
      ...prev,
      ...preset.values,
      orderId: '',
      customerId: '',
      products: preset.products || []
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setResult(null)

    try {
      const orderData = {
        orderId: formData.orderId || `ORD-${Date.now()}`,
        customerId: formData.customerId || `CUST-${Math.floor(Math.random() * 1000)}`,
        customerName: formData.customerName,
        customerTier: formData.customerTier,
        blacklisted: formData.blacklisted,
        orderCount: formData.orderCount,
        totalAmount: parseFloat(formData.totalAmount),
        shippingCost: parseFloat(formData.shippingCost),
        products: formData.products.length > 0 ? formData.products : [{
          id: 1,
          name: 'Sample Product',
          category: 'general',
          orderId: formData.orderId || `ORD-${Date.now()}`,
          price: parseFloat(formData.totalAmount),
          quantity: 1
        }]
      }

      const response = await api.createOrder(orderData)
      setResult(response.data)
    } catch (err) {
      setError(err.response?.data?.message || err.message || 'Failed to process order')
      console.error('Error:', err)
    } finally {
      setLoading(false)
    }
  }

  const resetForm = () => {
    setResult(null)
    setError(null)
  }

  const getStatusStyle = (status) => {
    const styles = {
      'PENDING': { background: 'var(--bg-tertiary)', color: 'var(--text-muted)', border: 'none' },
      'DISCOUNT_20': { background: 'var(--accent-green-dark)', color: 'white' },
      'DISCOUNT_10_VIP': { background: 'var(--accent-blue-dark)', color: 'white' },
      'DISCOUNT_30_VIP_HIGH': { background: 'var(--accent-purple)', color: 'white' },
      'COLLECTIBLES_DISCOUNT': { background: 'var(--accent-yellow)', color: 'white' },
      'SEASONAL_DISCOUNT': { background: 'var(--accent-purple)', color: 'white' },
      'FREE_SHIPPING': { background: 'var(--accent-cyan)', color: 'white' },
      'REJECTED': { background: 'var(--accent-red-dark)', color: 'white' },
      'FLAGGED_FOR_REVIEW': { background: 'var(--accent-orange)', color: 'white' }
    }
    return styles[status] || styles['PENDING']
  }

  const getStatusIcon = (status) => {
    const icons = {
      'DISCOUNT_20': '✨',
      'DISCOUNT_10_VIP': '👑',
      'DISCOUNT_30_VIP_HIGH': '💎',
      'COLLECTIBLES_DISCOUNT': '🏺',
      'SEASONAL_DISCOUNT': '❄️',
      'FREE_SHIPPING': '🚚',
      'REJECTED': '❌',
      'FLAGGED_FOR_REVIEW': '⚠️'
    }
    return icons[status] || '📋'
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg-primary)' }}>
      <div className="max-w-7xl mx-auto py-8 px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 style={{
            fontSize: '2.5rem',
            fontWeight: 'bold',
            marginBottom: '0.5rem',
            background: 'linear-gradient(135deg, var(--accent-blue) 0%, var(--accent-purple) 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            color: 'transparent'
          }}>
            Drools Pricing Engine
          </h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem' }}>
            Test business rules with different order scenarios
          </p>
        </div>

        {/* Preset Buttons */}
        <div style={{ marginBottom: '1.5rem' }}>
          <h2 style={{
            fontSize: '1.125rem',
            fontWeight: 'bold',
            marginBottom: '1rem',
            color: 'var(--text-primary)'
          }}>
            Quick Presets
          </h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem' }}>
            {presets.map((preset, index) => (
              <button
                key={index}
                type="button"
                onClick={() => applyPreset(preset)}
                style={{
                  padding: '1rem 1.5rem',
                  background: preset.values.blacklisted
                    ? 'var(--accent-red-dark)'
                    : 'var(--bg-tertiary)',
                  border: '2px solid var(--border-color)',
                  borderRadius: '8px',
                  color: preset.values.blacklisted ? 'white' : 'var(--text-primary)',
                  fontSize: '1rem',
                  fontWeight: '500',
                  transition: 'all 0.2s ease',
                  cursor: 'pointer',
                  boxShadow: '0 2px 8px var(--shadow-color)'
                }}
                onMouseEnter={(e) => {
                  e.target.style.background = preset.values.blacklisted
                    ? 'var(--accent-red)'
                    : 'var(--bg-hover)'
                }}
                onMouseLeave={(e) => {
                  e.target.style.background = preset.values.blacklisted
                    ? 'var(--accent-red-dark)'
                    : 'var(--bg-tertiary)'
                }}
              >
                <div style={{ fontWeight: '600', marginBottom: '0.25rem' }}>{preset.name}</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{preset.description}</div>
              </button>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '2rem' }}>
          {/* Form Section */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {/* Customer Information */}
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '1.5rem'
            }}>
              <h2 style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <svg style={{ width: '20px', height: '20px', color: 'var(--accent-blue)' }} fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 9a3 3 0 100-6 3 3 0 006 0zm-7 9a7 7 0 1114 0 7 7 0 01-14 0zm-1.5 0a8.5 8.5 0 100-17 8.5 8.5 0 0017 0z" clipRule="evenodd"/>
                </svg>
                Customer Information
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                    color: 'var(--text-secondary)'
                  }}>
                    Customer Name
                  </label>
                  <input
                    type="text"
                    value={formData.customerName}
                    onChange={(e) => setFormData(prev => ({ ...prev, customerName: e.target.value }))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', fontSize: '0.875rem' }}
                    placeholder="Enter customer name"
                  />
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                    color: 'var(--text-secondary)'
                  }}>
                    Customer Tier
                  </label>
                  <select
                    value={formData.customerTier}
                    onChange={(e) => setFormData(prev => ({ ...prev, customerTier: e.target.value }))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', fontSize: '0.875rem' }}
                  >
                    <option value="STANDARD">STANDARD</option>
                    <option value="VIP">VIP</option>
                    <option value="PREMIUM">PREMIUM</option>
                  </select>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                    color: 'var(--text-secondary)'
                  }}>
                    Order Count
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={formData.orderCount}
                    onChange={(e) => setFormData(prev => ({ ...prev, orderCount: parseInt(e.target.value) || 1 }))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', fontSize: '0.875rem' }}
                  />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Orders &lt; 5 flagged as new customer
                  </p>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', paddingTop: '0.5rem' }}>
                  <label style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    cursor: 'pointer',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    color: 'var(--text-secondary)'
                  }}>
                    <input
                      type="checkbox"
                      checked={formData.blacklisted}
                      onChange={(e) => setFormData(prev => ({ ...prev, blacklisted: e.target.checked }))}
                      style={{ width: '20px', height: '20px', accentColor: 'var(--accent-red)' }}
                    />
                    <span>Blacklisted Customer</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Order Details */}
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '1.5rem'
            }}>
              <h2 style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                marginBottom: '1rem',
                color: 'var(--text-primary)',
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem'
              }}>
                <svg style={{ width: '20px', height: '20px', color: 'var(--accent-green)' }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                </svg>
                Order Details
              </h2>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                    color: 'var(--text-secondary)'
                  }}>
                    Order ID (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.orderId}
                    onChange={(e) => setFormData(prev => ({ ...prev, orderId: e.target.value }))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', fontSize: '0.875rem' }}
                    placeholder="Auto-generated if empty"
                  />
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                    color: 'var(--text-secondary)'
                  }}>
                    Customer ID (optional)
                  </label>
                  <input
                    type="text"
                    value={formData.customerId}
                    onChange={(e) => setFormData(prev => ({ ...prev, customerId: e.target.value }))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', fontSize: '0.875rem' }}
                    placeholder="Auto-generated if empty"
                  />
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                    color: 'var(--text-secondary)'
                  }}>
                    Total Amount ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.totalAmount}
                    onChange={(e) => setFormData(prev => ({ ...prev, totalAmount: e.target.value }))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', fontSize: '0.875rem' }}
                    required
                  />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Orders &gt; $1000 get 20% discount
                  </p>
                </div>

                <div>
                  <label style={{
                    display: 'block',
                    fontSize: '0.875rem',
                    fontWeight: '500',
                    marginBottom: '0.5rem',
                    color: 'var(--text-secondary)'
                  }}>
                    Shipping Cost ($)
                  </label>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={formData.shippingCost}
                    onChange={(e) => setFormData(prev => ({ ...prev, shippingCost: e.target.value }))}
                    style={{ width: '100%', padding: '0.5rem', borderRadius: '6px', fontSize: '0.875rem' }}
                  />
                  <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>
                    Orders &gt; $50 get free shipping
                  </p>
                </div>
              </div>
            </div>

            {/* Products */}
            <div style={{
              background: 'var(--bg-secondary)',
              border: '1px solid var(--border-color)',
              borderRadius: '12px',
              padding: '1.5rem'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
                <h2 style={{
                  fontSize: '1.25rem',
                  fontWeight: 'bold',
                  color: 'var(--text-primary)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.5rem'
                }}>
                  <svg style={{ width: '20px', height: '20px', color: 'var(--accent-purple)' }} fill="currentColor" viewBox="0 0 20 20">
                    <path d="M3 1a1 1 0 000 2h1.22l.305 1.222a.997.997 0 00.01.042l1.358 5.43-.893.892C3.74 11.846 4.632 14 6.414 14H15a1 1 0 000-2H6.414l1-1H14a1 1 0 00.894-.553l3-6A1 1 0 0017 3H6.28l-.31-1.243A1 1 0 005 1H3zM16 16.5a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z"/>
                  </svg>
                  Products ({formData.products.length})
                </h2>
                <button
                  type="button"
                  onClick={addProduct}
                  style={{
                    padding: '0.5rem 1rem',
                    background: 'var(--accent-blue)',
                    color: 'white',
                    borderRadius: '6px',
                    fontSize: '0.875rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    border: 'none',
                    fontWeight: '500'
                  }}
                >
                  <svg style={{ width: '16px', height: '16px' }} fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3a1 1 0 11-2 0V6a1 1 0 012-2V5a1 1 0 012-2zm4 0a1 1 0 011 1v3a1 1 0 11-2 0V6a1 1 0 012-2zM6 8a1 1 0 00-1 1v4a1 1 0 001 1V9a1 1 0 011-1zm8 0a1 1 0 00-1 1v4a1 1 0 001 1V9a1 1 0 011-1z" clipRule="evenodd"/>
                  </svg>
                  Add Product
                </button>
              </div>

              {formData.products.length === 0 && (
                <p style={{
                  fontSize: '0.875rem',
                  color: 'var(--text-muted)',
                  textAlign: 'center',
                  padding: '1rem',
                  fontStyle: 'italic'
                }}>
                  No products added. Default product will be created from total amount.
                </p>
              )}

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', maxHeight: '200px', overflowY: 'auto' }}>
                {formData.products.map((product, index) => (
                  <div key={product.id} style={{
                    position: 'relative',
                    background: 'var(--bg-tertiary)',
                    border: '1px solid var(--border-color)',
                    borderRadius: '8px',
                    padding: '1rem'
                  }}>
                    <button
                      type="button"
                      onClick={() => removeProduct(index)}
                      style={{
                        position: 'absolute',
                        top: '0.5rem',
                        right: '0.5rem',
                        color: 'var(--accent-red)',
                        background: 'transparent',
                        border: 'none',
                        padding: 0,
                        cursor: 'pointer'
                      }}
                    >
                      <svg style={{ width: '16px', height: '16px' }} fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586 4.293a1 1 0 011.414 0-3.293L8.586 10 4.293a1 1 0 001.414 0-3.293L15.707 7.293a1 1 0 00-1.414 0-3.293L10 1.586 4.293a1 1 0 001.414 0-3.293L4.293 4.293a1 1 0 011.414 0z" clipRule="evenodd"/>
                      </svg>
                    </button>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
                      <div>
                        <label style={{
                          display: 'block',
                          fontSize: '0.75rem',
                          fontWeight: '500',
                          marginBottom: '0.25rem',
                          color: 'var(--text-secondary)'
                        }}>
                          Product Name
                        </label>
                        <input
                          type="text"
                          value={product.name}
                          onChange={(e) => updateProduct(index, 'name', e.target.value)}
                          style={{ width: '100%', padding: '0.375rem', borderRadius: '4px', fontSize: '0.875rem' }}
                          placeholder="Product name"
                        />
                      </div>

                      <div>
                        <label style={{
                          display: 'block',
                          fontSize: '0.75rem',
                          fontWeight: '500',
                          marginBottom: '0.25rem',
                          color: 'var(--text-secondary)'
                        }}>
                          Category
                        </label>
                        <select
                          value={product.category}
                          onChange={(e) => updateProduct(index, 'category', e.target.value)}
                          style={{ width: '100%', padding: '0.375rem', borderRadius: '4px', fontSize: '0.875rem' }}
                        >
                          <option value="electronics">Electronics</option>
                          <option value="clothing">Clothing</option>
                          <option value="books">Books</option>
                          <option value="general">General</option>
                          <option value="collectibles">Collectibles</option>
                        </select>
                      </div>

                      <div>
                        <label style={{
                          display: 'block',
                          fontSize: '0.75rem',
                          fontWeight: '500',
                          marginBottom: '0.25rem',
                          color: 'var(--text-secondary)'
                        }}>
                          Price ($)
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="0.01"
                          value={product.price}
                          onChange={(e) => updateProduct(index, 'price', e.target.value)}
                          style={{ width: '100%', padding: '0.375rem', borderRadius: '4px', fontSize: '0.875rem' }}
                        />
                      </div>

                      <div>
                        <label style={{
                          display: 'block',
                          fontSize: '0.75rem',
                          fontWeight: '500',
                          marginBottom: '0.25rem',
                          color: 'var(--text-secondary)'
                        }}>
                          Quantity
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={product.quantity}
                          onChange={(e) => updateProduct(index, 'quantity', parseInt(e.target.value) || 1)}
                          style={{ width: '100%', padding: '0.375rem', borderRadius: '4px', fontSize: '0.875rem' }}
                        />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div>
              <button
                type="submit"
                disabled={loading}
                style={{
                  width: '100%',
                  background: 'var(--accent-green)',
                  color: 'white',
                  fontSize: '1rem',
                  fontWeight: 'bold',
                  padding: '0.75rem 1.5rem',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  border: 'none',
                  boxShadow: '0 4px 6px rgba(34, 197, 94, 0.2)'
                }}
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0H0v12h20V4H4z"></path>
                    </svg>
                    Processing...
                  </>
                ) : (
                  <>
                    <svg style={{ width: '20px', height: '20px' }} fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 016 0zm-3.5-9a1.5 1.5 0 00-1.5 1.5H3v2.5a1 1 0 001 1V8.5a1 1 0 00-1 1h2v3a1 1 0 001 1V10.5a1 1 0 00-1 1h-2v-1h11a1 1 0 001 1v3a1 1 0 001-1V10.5a1 1 0 00-1-1h-2V8.5a1 1 0 00-1-1H4a1.5 1.5 0 00-1.5-1.5zm2.5 9a1.5 1.5 0 013 0 1.5 1.5 0 013 0z" clipRule="evenodd"/>
                    </svg>
                    Process Order
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Results Section - Always Visible */}
          <div style={{
            background: 'var(--bg-secondary)',
            border: '1px solid var(--border-color)',
            borderRadius: '12px',
            overflow: 'hidden',
            display: 'flex',
            flexDirection: 'column'
          }}>
            {/* Results Header */}
            <div style={{
              background: 'var(--bg-tertiary)',
              padding: '1rem',
              borderBottom: '1px solid var(--border-color)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <h2 style={{
                fontSize: '1.25rem',
                fontWeight: 'bold',
                color: 'var(--text-primary)'
              }}>
                Drools Rules Result
              </h2>
              {result && (
                <button
                  onClick={resetForm}
                  style={{
                    padding: '0.375rem 0.75rem',
                    background: 'var(--bg-hover)',
                    color: 'var(--text-primary)',
                    borderRadius: '6px',
                    fontSize: '0.875rem',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer'
                  }}
                >
                  Clear Results
                </button>
              )}
            </div>

            {/* Error Display */}
            {error && (
              <div style={{
                margin: '1rem',
                background: 'var(--accent-red-dark)',
                borderLeft: '4px solid var(--accent-red)',
                color: '#fff',
                padding: '1rem',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.5rem'
              }}>
                <svg style={{ width: '20px', height: '20px', flexShrink: 0 }} fill="#fff" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 016 0zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 9H7a1 1 0 100-2h1v3a1 1 0 001 1v-3a1 1 0 001-1v3h1.586l3.707 3.707a1 1 0 001.414-1.414z" clipRule="evenodd"/>
                </svg>
                <span style={{ fontSize: '0.875rem' }}>{error}</span>
              </div>
            )}

            {result ? (
              <>
                {/* Order Status */}
                <div style={{
                  padding: '1.5rem',
                  borderBottom: '1px solid var(--border-color)',
                  ...getStatusStyle(result.order.status)
                }}>
                  <h3 style={{
                    fontSize: '1.125rem',
                    fontWeight: 'bold',
                    marginBottom: '1rem',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem'
                  }}>
                    <span style={{ fontSize: '2rem', marginRight: '0.5rem' }}>{getStatusIcon(result.order.status)}</span>
                    Order Status: <span style={{ textDecoration: 'underline' }}>{result.order.status}</span>
                  </h3>
                  {result.order.status === 'REJECTED' && result.order.rejectionReason && (
                    <p style={{ marginTop: '1rem', fontWeight: '600' }}>{result.order.rejectionReason}</p>
                  )}
                  {result.order.suspicious && (
                    <p style={{ marginTop: '1rem', fontWeight: '600' }}>⚠️ Flagged for manual review (high value order)</p>
                  )}
                </div>

                {/* Pricing Details */}
                <div style={{ padding: '1.5rem', borderBottom: '1px solid var(--border-color)' }}>
                  <h4 style={{
                    fontWeight: 'bold',
                    marginBottom: '1rem',
                    color: 'var(--text-primary)'
                  }}>
                    Pricing Details
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
                    <div>Original Amount: <span style={{ fontWeight: 'bold', marginLeft: '0.5rem' }}>${result.order.totalAmount.toFixed(2)}</span></div>
                    {result.order.discount && parseFloat(result.order.discount) > 0 && (
                      <div>Discount: <span style={{ color: 'var(--accent-green)', fontWeight: 'bold', marginLeft: '0.5rem' }}>-${result.order.discount.toFixed(2)}</span></div>
                    )}
                    {result.order.discountApplied && (
                      <div>Discount Applied: <span style={{ color: 'var(--accent-blue)', fontWeight: 'bold', marginLeft: '0.5rem' }}>✓</span></div>
                    )}
                    <div>Shipping: <span style={{ fontWeight: 'bold', marginLeft: '0.5rem' }}>${result.order.shippingCost.toFixed(2)}</span></div>
                    {result.order.freeShipping && (
                      <div>Free Shipping: <span style={{ color: 'var(--accent-green)', fontWeight: 'bold', marginLeft: '0.5rem' }}>✓</span></div>
                    )}
                    {result.order.tax && parseFloat(result.order.tax) > 0 && (
                      <>
                        <div>Tax (8%): <span style={{ fontWeight: 'bold', marginLeft: '0.5rem' }}>${result.order.tax.toFixed(2)}</span></div>
                        {result.order.taxCalculated && (
                          <div>Tax Calculated: <span style={{ color: 'var(--accent-blue)', fontWeight: 'bold', marginLeft: '0.5rem' }}>✓</span></div>
                        )}
                      </>
                    )}
                    <div style={{
                      fontSize: '1.125rem',
                      fontWeight: '600',
                      marginTop: '1rem'
                    }}>
                      Final Amount: <span style={{ color: 'var(--accent-green)', marginLeft: '0.5rem' }}>${result.order.finalAmount ? result.order.finalAmount.toFixed(2) : 'N/A'}</span>
                    </div>
                  </div>
                </div>

                {/* Applied Rules */}
                <div style={{
                  padding: '1.5rem',
                  background: 'linear-gradient(135deg, var(--accent-blue) 0%, var(--accent-cyan) 100%)'
                }}>
                  <h4 style={{
                    fontWeight: 'bold',
                    marginBottom: '1rem',
                    color: 'var(--text-primary)'
                  }}>
                    Applied Rules ({result.appliedRules.length} fired, {result.rulesFired} total)
                  </h4>
                  <ul style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: 0,
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.5rem'
                  }}>
                    {result.appliedRules.map((rule, index) => (
                      <li key={index} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.75rem',
                        fontSize: '0.875rem',
                        padding: '0.75rem',
                        background: 'rgba(15, 23, 42, 0.5)',
                        borderRadius: '6px',
                        border: '1px solid rgba(59, 130, 246, 0.3)'
                      }}>
                        <span style={{
                          background: 'var(--accent-blue)',
                          color: 'white',
                          width: '24px',
                          height: '24px',
                          borderRadius: '50%',
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          fontSize: '0.875rem',
                          fontWeight: 'bold',
                          flexShrink: 0
                        }}>
                          {index + 1}
                        </span>
                        <span style={{ flex: 1 }}>{rule}</span>
                      </li>
                    ))}
                    {result.appliedRules.length === 0 && (
                      <li style={{
                        fontSize: '0.875rem',
                        color: 'var(--text-muted)',
                        padding: '0.75rem',
                        textAlign: 'center',
                        fontStyle: 'italic'
                      }}>
                        No rules were triggered for this order
                      </li>
                    )}
                  </ul>
                </div>

                {/* Order Summary */}
                <div style={{
                  padding: '1.5rem',
                  background: 'var(--bg-tertiary)'
                }}>
                  <h4 style={{
                    fontWeight: 'bold',
                    marginBottom: '1rem',
                    color: 'var(--text-primary)'
                  }}>
                    Order Summary
                  </h4>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.875rem' }}>
                    <div>Order ID: <span style={{ fontFamily: 'monospace', fontWeight: '600', marginLeft: '0.5rem' }}>{result.order.id}</span></div>
                    <div>Customer ID: <span style={{ fontFamily: 'monospace', fontWeight: '600', marginLeft: '0.5rem' }}>{result.order.customerId}</span></div>
                    <div>Order Date: <span style={{ marginLeft: '0.5rem' }}>{new Date().toLocaleString()}</span></div>
                  </div>
                </div>
              </>
            ) : (
              <div style={{
                padding: '2rem',
                textAlign: 'center',
                color: 'var(--text-muted)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: '1rem'
              }}>
                <svg style={{ width: '64px', height: '64px', opacity: 0.3 }} fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10 18a8 8 0 100-16 8 8 0 016 0zm-1.5-9a1.5 1.5 0 00-1.5 1.5H3v2.5a1 1 0 001 1V8.5a1 1 0 00-1 1h2v3a1 1 0 001 1V10.5a1 1 0 00-1 1h-2v-1h11a1 1 0 001 1v3a1 1 0 001-1V10.5a1 1 0 00-1-1h-2V8.5a1 1 0 00-1-1H4a1.5 1.5 0 00-1.5-1.5zm2.5 9a1.5 1.5 0 013 0 1.5 1.5 0 013 0z"/>
                </svg>
                <p style={{ fontSize: '1.125rem', marginBottom: '0.5rem' }}>No results yet</p>
                <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                  Fill out the form and click "Process Order" to see the Drools rules in action.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
