import React, { useState, useEffect } from 'react';
import { addressService } from '../services/api';
import { AddressForm } from '../components/AddressForm';
import { AddressCard } from '../components/AddressCard';
import { LoadingSpinner } from '../components/LoadingSpinner';

export const AddressesPage = () => {
  const [addresses, setAddresses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showForm, setShowForm] = useState(false);
  const [editingAddress, setEditingAddress] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const loadAddresses = async () => {
    setLoading(true);
    try {
      const res = await addressService.getAddresses();
      setAddresses(res.data);
    } catch (err) {
      console.error("Failed to load addresses", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAddresses();
  }, []);

  const handleOpenAdd = () => {
    setEditingAddress(null);
    setShowForm(true);
  };

  const handleOpenEdit = (addr) => {
    setEditingAddress(addr);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this address?")) {
      try {
        await addressService.deleteAddress(id);
        loadAddresses();
      } catch (err) {
        alert("Failed to delete address");
      }
    }
  };

  const handleSetDefault = async (id) => {
    try {
      await addressService.setDefaultAddress(id);
      loadAddresses();
    } catch (err) {
      alert("Failed to set default address");
    }
  };

  const handleFormSubmit = async (formData) => {
    setSubmitting(true);
    try {
      if (editingAddress) {
        await addressService.updateAddress(editingAddress.id, formData);
      } else {
        await addressService.addAddress(formData);
      }
      setShowForm(false);
      loadAddresses();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to save address");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) return <LoadingSpinner text="Fetching saved addresses..." />;

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '1.85rem', fontWeight: '800' }}>My Addresses</h1>
        {!showForm && (
          <button onClick={handleOpenAdd} className="btn btn-primary">
            + Add New Address
          </button>
        )}
      </div>

      {showForm ? (
        <AddressForm
          initialData={editingAddress}
          onSubmit={handleFormSubmit}
          onCancel={() => setShowForm(false)}
          submitting={submitting}
        />
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.5rem' }}>
          {addresses.map((addr) => (
            <AddressCard
              key={addr.id}
              address={addr}
              onEdit={handleOpenEdit}
              onDelete={handleDelete}
              onSetDefault={handleSetDefault}
            />
          ))}
        </div>
      )}
    </div>
  );
};
