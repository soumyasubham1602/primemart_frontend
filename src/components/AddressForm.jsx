import React, { useState } from 'react';

export const AddressForm = ({ initialData, onSubmit, onCancel, submitting }) => {
  const [formData, setFormData] = useState({
    fullName: initialData?.fullName || '',
    phone: initialData?.phone || '',
    houseFlatBuilding: initialData?.houseFlatBuilding || '',
    street: initialData?.street || '',
    area: initialData?.area || '',
    addressLine: initialData?.addressLine || '',
    city: initialData?.city || '',
    state: initialData?.state || '',
    pincode: initialData?.pincode || '',
    landmark: initialData?.landmark || '',
    latitude: initialData?.latitude || null,
    longitude: initialData?.longitude || null,
    addressType: initialData?.addressType || 'HOME',
    isDefault: initialData?.isDefault || false
  });

  const [locating, setLocating] = useState(false);
  const [locMsg, setLocMsg] = useState('');

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setLocating(true);
    setLocMsg('Fetching GPS coordinates...');

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const lat = position.coords.latitude;
        const lng = position.coords.longitude;

        setFormData(prev => ({
          ...prev,
          latitude: lat,
          longitude: lng
        }));

        setLocMsg(`Coordinates obtained: Lat ${lat.toFixed(4)}, Lng ${lng.toFixed(4)}`);

        // Reverse geocoding attempt using OpenStreetMap Nominatim
        try {
          const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}`);
          const data = await res.json();
          if (data && data.address) {
            setFormData(prev => ({
              ...prev,
              city: data.address.city || data.address.town || data.address.district || prev.city,
              state: data.address.state || prev.state,
              pincode: data.address.postcode || prev.pincode,
              area: data.address.suburb || data.address.neighbourhood || prev.area,
              addressLine: data.display_name || prev.addressLine
            }));
            setLocMsg('Address populated from current GPS location!');
          }
        } catch (err) {
          console.warn("Reverse geocoding warning", err);
        } finally {
          setLocating(false);
        }
      },
      (error) => {
        console.error("Geolocation error", error);
        alert("Failed to get current location. Please check browser permissions.");
        setLocating(false);
        setLocMsg('');
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Build fallback addressLine if missing
    let fullLine = formData.addressLine;
    if (!fullLine) {
      fullLine = [formData.houseFlatBuilding, formData.street, formData.area, formData.city].filter(Boolean).join(', ');
    }
    onSubmit({ ...formData, addressLine: fullLine });
  };

  return (
    <form onSubmit={handleSubmit} style={{ backgroundColor: 'var(--surface-color)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', paddingBottom: '0.75rem', borderBottom: '1px solid var(--border-color)' }}>
        <h3 style={{ fontSize: '1.15rem', fontWeight: '700' }}>
          {initialData ? 'Edit Address' : 'Add New Address'}
        </h3>
        
        {/* Geolocation Button */}
        <button
          type="button"
          onClick={handleGetCurrentLocation}
          disabled={locating}
          className="btn btn-sm btn-outline"
          style={{ borderColor: 'var(--primary-color)', color: 'var(--primary-color)', fontSize: '0.8rem' }}
        >
          📍 {locating ? 'Locating...' : 'Use My Current Location'}
        </button>
      </div>

      {locMsg && (
        <div style={{ fontSize: '0.85rem', color: 'var(--primary-color)', marginBottom: '1rem', backgroundColor: 'var(--primary-light)', padding: '0.5rem 0.75rem', borderRadius: 'var(--radius-sm)' }}>
          {locMsg}
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label">Full Name *</label>
          <input type="text" name="fullName" className="form-control" value={formData.fullName} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label">Phone Number *</label>
          <input type="tel" name="phone" className="form-control" value={formData.phone} onChange={handleChange} required />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label">Flat / House / Building</label>
          <input type="text" name="houseFlatBuilding" className="form-control" placeholder="Flat 402, Sunshine Apts" value={formData.houseFlatBuilding} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label">Street / Road</label>
          <input type="text" name="street" className="form-control" placeholder="MG Road" value={formData.street} onChange={handleChange} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label">Area / Locality</label>
          <input type="text" name="area" className="form-control" placeholder="Indiranagar" value={formData.area} onChange={handleChange} />
        </div>

        <div className="form-group">
          <label className="form-label">Landmark</label>
          <input type="text" name="landmark" className="form-control" placeholder="Near Metro Station" value={formData.landmark} onChange={handleChange} />
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
        <div className="form-group">
          <label className="form-label">City *</label>
          <input type="text" name="city" className="form-control" value={formData.city} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label">State *</label>
          <input type="text" name="state" className="form-control" value={formData.state} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label className="form-label">Pincode *</label>
          <input type="text" name="pincode" className="form-control" value={formData.pincode} onChange={handleChange} required />
        </div>
      </div>

      <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center', margin: '1rem 0' }}>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <label style={{ fontSize: '0.9rem', fontWeight: '600' }}>Address Type:</label>
          {['HOME', 'OFFICE', 'OTHER'].map(type => (
            <label key={type} style={{ fontSize: '0.85rem', cursor: 'pointer' }}>
              <input
                type="radio"
                name="addressType"
                value={type}
                checked={formData.addressType === type}
                onChange={handleChange}
                style={{ marginRight: '0.3rem' }}
              />
              {type}
            </label>
          ))}
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontSize: '0.85rem', cursor: 'pointer', marginLeft: 'auto' }}>
          <input
            type="checkbox"
            name="isDefault"
            checked={formData.isDefault}
            onChange={handleChange}
          />
          Set as Default Address
        </label>
      </div>

      <div style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end', marginTop: '1.5rem' }}>
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn btn-outline">
            Cancel
          </button>
        )}
        <button type="submit" disabled={submitting} className="btn btn-primary">
          {submitting ? 'Saving Address...' : (initialData ? 'Update Address' : 'Save Address')}
        </button>
      </div>
    </form>
  );
};
