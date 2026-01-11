import React from 'react';

const BookingForm = ({ data, onChange }) => {
    const handleChange = (e) => {
        const { name, value } = e.target;
        onChange(name, value);
    };

    return (
        <div className="form-container">
            <h2>Enter Booking Details</h2>
            <div className="form-grid">
                <FormInput label="Guest Name" name="guestName" value={data.guestName} onChange={handleChange} />
                <FormInput label="Phone Number" name="phoneNumber" value={data.phoneNumber} onChange={handleChange} />
                <FormInput label="Address" name="address" value={data.address} onChange={handleChange} />
                <FormInput label="Property Name" name="propertyName" value={data.propertyName} onChange={handleChange} />

                <div className="form-row">
                    <FormInput label="Number of Pax" name="pax" type="number" value={data.pax} onChange={handleChange} />
                    <FormInput label="Plan Type" name="planType" value={data.planType} onChange={handleChange} />
                </div>

                <div className="form-row">
                    <FormInput label="Check-in Date & Time" name="checkIn" type="datetime-local" value={data.checkIn} onChange={handleChange} />
                    <FormInput label="Check-out Date & Time" name="checkOut" type="datetime-local" value={data.checkOut} onChange={handleChange} />
                </div>

                <FormInput label="Total Amount" name="totalAmount" type="number" value={data.totalAmount} onChange={handleChange} />
                <FormInput label="Advance Amount" name="advanceAmount" type="number" value={data.advanceAmount} onChange={handleChange} />
                <FormInput label="Balance Amount" name="balanceAmount" type="number" value={data.balanceAmount} onChange={handleChange} disabled />
            </div>
        </div>
    );
};

const FormInput = ({ label, name, value, onChange, type = "text", disabled = false }) => (
    <div className="input-group">
        <label htmlFor={name}>{label}</label>
        <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            disabled={disabled}
            className={disabled ? 'disabled' : ''}
        />
    </div>
);

export default BookingForm;
