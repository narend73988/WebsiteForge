
import { useState, useEffect } from 'react';

import './BusinessProfile.css';

import {
  saveBusinessData,
  getBusinessData
} from '../services/businessStorage.js';

function BusinessProfile() {

  // Business information states
  const [shopName, setShopName] = useState('');
  const [city, setCity] = useState('');
  const [service, setService] = useState('');
  const [phone, setPhone] = useState('');

  // Validation errors
  const [errors, setErrors] = useState({});

  // Submission status
  const [submitted, setSubmitted] = useState(false);

  // Storage status
  const [storageError, setStorageError] = useState('');

  // Load saved information when component opens
  useEffect(() => {

    const savedData = getBusinessData();

    if (savedData) {

      setShopName(savedData.shopName || '');
      setCity(savedData.city || '');
      setService(savedData.service || '');
      setPhone(savedData.phone || '');

      setSubmitted(true);

      console.log('Saved business data loaded:', savedData);

    }

  }, []);

  // Handle form submission
  function handleSubmit(event) {

    event.preventDefault();

    const newErrors = {};

    // Validate shop name
    if (!shopName.trim()) {
      newErrors.shopName = 'Shop name is required';
    }

    // Validate city
    if (!city.trim()) {
      newErrors.city = 'City is required';
    }

    // Validate service
    if (!service.trim()) {
      newErrors.service = 'Main service is required';
    }

    // Validate phone number
    if (!/^[6-9][0-9]{9}$/.test(phone.trim())) {
      newErrors.phone = 'Enter a valid 10-digit Indian mobile number';
    }

    setErrors(newErrors);

    // Stop if validation fails
    if (Object.keys(newErrors).length > 0) {

      setSubmitted(false);

      return;

    }

    // Create business information object
    const businessData = {
      shopName: shopName.trim(),
      city: city.trim(),
      service: service.trim(),
      phone: phone.trim()
    };

    // Save information in LocalStorage
    const saved = saveBusinessData(businessData);

    if (!saved) {

      setStorageError('Unable to save information. Please try again.');

      setSubmitted(false);

      return;

    }

    setStorageError('');

    setSubmitted(true);

    console.log('Business information saved:', businessData);

  }

  return (

    <div className="business-profile">

      <h2>Business Registration</h2>

      <p>Enter your basic business information.</p>

      <form onSubmit={handleSubmit} noValidate>

        {/* Shop Name */}
        <div>
          <label>Shop Name *</label>

          <input
            type="text"
            value={shopName}
            onChange={(event) => {
              setShopName(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter your shop name"
          />

          {errors.shopName && (
            <p className="error">{errors.shopName}</p>
          )}
        </div>

        {/* City */}
        <div>
          <label>City *</label>

          <input
            type="text"
            value={city}
            onChange={(event) => {
              setCity(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter your city"
          />

          {errors.city && (
            <p className="error">{errors.city}</p>
          )}
        </div>

        {/* Main Service */}
        <div>
          <label>Main Service *</label>

          <input
            type="text"
            value={service}
            onChange={(event) => {
              setService(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter your main service"
          />

          {errors.service && (
            <p className="error">{errors.service}</p>
          )}
        </div>

        {/* Phone Number */}
        <div>
          <label>Phone Number *</label>

          <input
            type="tel"
            value={phone}
            maxLength={10}
            onChange={(event) => {
              setPhone(event.target.value);
              setSubmitted(false);
            }}
            placeholder="Enter 10-digit mobile number"
          />

          {errors.phone && (
            <p className="error">{errors.phone}</p>
          )}
        </div>

        <button type="submit" className="submit-button">
          Save Business Details
        </button>

      </form>

      {/* Storage error */}
      {storageError && (
        <p className="error">{storageError}</p>
      )}

      {/* Successful save message */}
      {submitted && (

        <div className="success-message">

          <h3>Business Information Saved!</h3>

          <p>Your business information is stored successfully.</p>

          <p>Shop: {shopName}</p>

          <p>City: {city}</p>

          <p>Service: {service}</p>

          <p>Phone: {phone}</p>

        </div>

      )}

    </div>

  );

}

export default BusinessProfile;
