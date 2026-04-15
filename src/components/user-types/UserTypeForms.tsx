import React, { useState } from 'react';
import UserTypeActionButton from './UserTypeActionButton';

interface FormFieldProps {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  error?: string;
  multiline?: boolean;
  options?: { label: string; value: string }[];
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  name,
  type = 'text',
  placeholder,
  required = false,
  value,
  onChange,
  error,
  multiline = false,
  options,
}) => {
  return (
    <div className="mb-4">
      <label htmlFor={name} className="block text-sm font-semibold text-gray-700 mb-1">
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
      {multiline ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
          }`}
          rows={4}
        />
      ) : options ? (
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
          }`}
        >
          <option value="">Select {label.toLowerCase()}</option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className={`w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 ${
            error ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 focus:ring-blue-500'
          }`}
        />
      )}
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
};

interface BuyerSignupFormProps {
  onSubmit: (data: any) => void;
  isLoading?: boolean;
}

export const BuyerSignupForm: React.FC<BuyerSignupFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    budget: '',
    preferredArea: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(formData);
      }}
    >
      <FormField
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        required
      />
      <FormField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
      <FormField label="Phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
      <FormField
        label="Budget (KES)"
        name="budget"
        type="number"
        value={formData.budget}
        onChange={handleChange}
        required
      />
      <FormField
        label="Preferred Area"
        name="preferredArea"
        value={formData.preferredArea}
        onChange={handleChange}
        options={[
          { label: 'Westlands', value: 'westlands' },
          { label: 'Karen', value: 'karen' },
          { label: 'Runda', value: 'runda' },
          { label: 'Kilimani', value: 'kilimani' },
          { label: 'Nairobi Central', value: 'central' },
        ]}
      />
      <UserTypeActionButton
        userType="buyer"
        label="Continue to Offers"
        onClick={() => {}}
        variant="primary"
        fullWidth
        loading={isLoading}
      />
    </form>
  );
};

interface RenterSignupFormProps {
  onSubmit: (data: any) => void;
  isLoading?: boolean;
}

export const RenterSignupForm: React.FC<RenterSignupFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    monthlyBudget: '',
    preferredArea: '',
    moveInDate: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(formData);
      }}
    >
      <FormField
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        required
      />
      <FormField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
      <FormField label="Phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
      <FormField
        label="Monthly Budget (KES)"
        name="monthlyBudget"
        type="number"
        value={formData.monthlyBudget}
        onChange={handleChange}
        required
      />
      <FormField
        label="Preferred Area"
        name="preferredArea"
        value={formData.preferredArea}
        onChange={handleChange}
        options={[
          { label: 'Westlands', value: 'westlands' },
          { label: 'Karen', value: 'karen' },
          { label: 'Kilimani', value: 'kilimani' },
          { label: 'Nairobi Central', value: 'central' },
        ]}
      />
      <FormField label="Move-in Date" name="moveInDate" type="date" value={formData.moveInDate} onChange={handleChange} />
      <UserTypeActionButton
        userType="renter"
        label="Find Rentals"
        onClick={() => {}}
        variant="primary"
        fullWidth
        loading={isLoading}
      />
    </form>
  );
};

interface LandlordSignupFormProps {
  onSubmit: (data: any) => void;
  isLoading?: boolean;
}

export const LandlordSignupForm: React.FC<LandlordSignupFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    companyName: '',
    fullName: '',
    email: '',
    phone: '',
    totalProperties: '',
    businessType: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(formData);
      }}
    >
      <FormField
        label="Company Name"
        name="companyName"
        value={formData.companyName}
        onChange={handleChange}
        required
      />
      <FormField
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        required
      />
      <FormField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
      <FormField label="Phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
      <FormField
        label="Total Properties"
        name="totalProperties"
        type="number"
        value={formData.totalProperties}
        onChange={handleChange}
        required
      />
      <FormField
        label="Business Type"
        name="businessType"
        value={formData.businessType}
        onChange={handleChange}
        options={[
          { label: 'Individual Landlord', value: 'individual' },
          { label: 'Property Management', value: 'management' },
          { label: 'Real Estate Company', value: 'company' },
        ]}
      />
      <UserTypeActionButton
        userType="landlord"
        label="Setup Dashboard"
        onClick={() => {}}
        variant="primary"
        fullWidth
        loading={isLoading}
      />
    </form>
  );
};

interface AgentSignupFormProps {
  onSubmit: (data: any) => void;
  isLoading?: boolean;
}

export const AgentSignupForm: React.FC<AgentSignupFormProps> = ({ onSubmit, isLoading }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    companyName: '',
    licenseNumber: '',
    yearsExperience: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSubmit(formData);
      }}
    >
      <FormField
        label="Full Name"
        name="fullName"
        value={formData.fullName}
        onChange={handleChange}
        required
      />
      <FormField label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
      <FormField label="Phone" name="phone" type="tel" value={formData.phone} onChange={handleChange} required />
      <FormField
        label="Company Name"
        name="companyName"
        value={formData.companyName}
        onChange={handleChange}
        required
      />
      <FormField
        label="License Number"
        name="licenseNumber"
        value={formData.licenseNumber}
        onChange={handleChange}
        placeholder="Real estate license number"
        required
      />
      <FormField
        label="Years of Experience"
        name="yearsExperience"
        type="number"
        value={formData.yearsExperience}
        onChange={handleChange}
        required
      />
      <UserTypeActionButton
        userType="agent"
        label="Create Agent Portal"
        onClick={() => {}}
        variant="primary"
        fullWidth
        loading={isLoading}
      />
    </form>
  );
};
