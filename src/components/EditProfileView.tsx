import React, { useState } from 'react';
import { Camera, ChevronLeft, UploadCloud } from 'lucide-react';
import { BusinessProfile } from '../types';

interface EditProfileViewProps {
  profile: BusinessProfile;
  onUpdateProfile: (profile: Partial<BusinessProfile>) => Promise<boolean>;
  onBack: () => void;
}

export default function EditProfileView({ profile, onUpdateProfile, onBack }: EditProfileViewProps) {
  const [formData, setFormData] = useState<BusinessProfile>(profile);
  const [isSaving, setIsSaving] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    await onUpdateProfile(formData);
    setIsSaving(false);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden min-h-full">
      {/* Header */}
      <div className="flex items-center gap-3 px-6 py-4 border-b border-slate-100">
        <button onClick={onBack} className="p-1 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="text-lg font-bold text-slate-800">Edit Profile</h2>
      </div>

      <div className="p-6 md:p-8">
        <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-10">
          
          {/* Logo Section */}
          <div className="flex flex-col items-start gap-2">
            <div className="relative">
              <div className="w-32 h-32 rounded-full border-2 border-dashed border-slate-300 bg-slate-50 flex flex-col items-center justify-center text-slate-400 group hover:bg-slate-100 transition-colors cursor-pointer">
                <Camera className="w-6 h-6 mb-1 text-slate-300 group-hover:text-teal-500 transition-colors" />
                <span className="text-xs font-semibold text-slate-500">Add Logo</span>
              </div>
              <button type="button" className="absolute bottom-0 right-0 p-2 bg-white rounded-full border border-slate-200 shadow-sm text-slate-600 hover:text-teal-600">
                <UploadCloud className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {/* Left Column: Business Details */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-slate-800 mb-4">Business Details</h3>
              
              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-600">Business Name<span className="text-red-500">*</span></label>
                <input
                  type="text"
                  name="businessName"
                  required
                  value={formData.businessName}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm transition-colors"
                  placeholder="Enter Business Name"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-600">Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm transition-colors"
                  placeholder="Enter Phone Number"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-600">GSTIN <span className="text-slate-400 font-normal">ⓘ</span></label>
                <input
                  type="text"
                  name="gstin"
                  value={formData.gstin}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm transition-colors uppercase"
                  placeholder="Enter GSTIN"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-600">Email ID</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm transition-colors"
                  placeholder="Enter Email ID"
                />
              </div>
            </div>

            {/* Right Column: More Details */}
            <div className="space-y-6">
              <h3 className="text-sm font-bold text-slate-800 mb-4">More Details</h3>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-600">Business Type</label>
                <select
                  name="businessType"
                  value={formData.businessType}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm transition-colors text-slate-700"
                >
                  <option value="">Select Business Type</option>
                  <option value="Retail">Retail</option>
                  <option value="Wholesale">Wholesale</option>
                  <option value="Distribution">Distribution</option>
                  <option value="Manufacturing">Manufacturing</option>
                  <option value="Services">Services</option>
                </select>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-600">Business Category</label>
                <select
                  name="businessCategory"
                  value={formData.businessCategory}
                  onChange={handleChange}
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm transition-colors text-slate-700"
                >
                  <option value="">Select Business Category</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Clothing">Clothing</option>
                  <option value="Jewellery">Jewellery</option>
                  <option value="Food & Beverage">Food & Beverage</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-600">State</label>
                  <select
                    name="state"
                    value={formData.state}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm transition-colors text-slate-700"
                  >
                    <option value="">Select State</option>
                    <option value="CA">California</option>
                    <option value="NY">New York</option>
                    <option value="TX">Texas</option>
                    <option value="WA">Washington</option>
                  </select>
                </div>
                <div className="space-y-1.5">
                  <label className="text-xs font-medium text-slate-600">Pincode</label>
                  <input
                    type="text"
                    name="pincode"
                    value={formData.pincode}
                    onChange={handleChange}
                    className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm transition-colors"
                    placeholder="Enter Pincode"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-medium text-slate-600">Business Address</label>
                <textarea
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-3 py-2.5 bg-white border border-slate-300 focus:border-teal-500 focus:ring-1 focus:ring-teal-500 rounded-lg text-sm transition-colors resize-none"
                  placeholder="Enter Business Address"
                />
              </div>

              <div className="space-y-1.5 pt-2">
                <label className="text-xs font-medium text-slate-600">Add Signature</label>
                <div className="h-28 border-2 border-dashed border-slate-300 rounded-lg bg-slate-50 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-100 transition-colors group">
                  <UploadCloud className="w-5 h-5 text-slate-400 group-hover:text-teal-500 mb-2 transition-colors" />
                  <span className="text-xs text-slate-500 font-medium">Upload Signature</span>
                </div>
              </div>

            </div>
          </div>

          <div className="flex justify-end gap-3 pt-6 border-t border-slate-100">
            <button
              type="button"
              onClick={onBack}
              className="px-6 py-2.5 bg-slate-50 text-slate-700 text-sm font-semibold rounded-lg border border-slate-200 hover:bg-slate-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 bg-red-600 text-white text-sm font-semibold rounded-lg shadow-sm hover:bg-red-700 transition-colors disabled:opacity-70 disabled:cursor-not-allowed flex items-center gap-2"
            >
              {isSaving ? 'Saving...' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
