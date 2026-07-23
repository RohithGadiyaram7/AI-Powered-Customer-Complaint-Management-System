import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { updateFormField, resetForm } from '../redux/complaintSlice';
import axios from 'axios';

export default function FormSection() {
  const dispatch = useDispatch();
  const { formData, status } = useSelector((state) => state.complaint);

  const handleChange = (e) => {
    dispatch(updateFormField({ field: e.target.name, value: e.target.value }));
  };

  const handleSave = async () => {
    try {
      const response = await axios.post('http://127.0.0.1:8000/api/save-complaint', formData);
      alert(`Success: Complaint #${response.data.id} saved to PostgreSQL!`);
    } catch (err) {
      alert('Failed to save complaint. Make sure backend server is running.');
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center border-b border-slate-100 pb-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Log Customer Complaint</h1>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
            API & FDF Quality Assurance Module
          </p>
        </div>
        <span className="px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-medium">
          {status}
        </span>
      </div>

      {/* Section 1 */}
      <div>
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          1. ORIGIN & CUSTOMER DETAILS
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Complaint Source</label>
            <input
              type="text"
              name="complaint_source"
              value={formData.complaint_source}
              onChange={handleChange}
              placeholder="Awaiting AI extraction..."
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Customer Name</label>
            <input
              type="text"
              name="customer_name"
              value={formData.customer_name}
              onChange={handleChange}
              placeholder="Awaiting AI extraction..."
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Section 2 */}
      <div>
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          2. PRODUCT & BATCH IDENTIFICATION
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Product Name</label>
            <input
              type="text"
              name="product_name"
              value={formData.product_name}
              onChange={handleChange}
              placeholder="Awaiting AI extraction..."
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Product Strength/Grade</label>
            <input
              type="text"
              name="product_strength"
              value={formData.product_strength}
              onChange={handleChange}
              placeholder="Awaiting AI extraction..."
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Batch/Lot Number</label>
            <input
              type="text"
              name="batch_number"
              value={formData.batch_number}
              onChange={handleChange}
              placeholder="Awaiting AI extraction..."
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Manufacturing Date</label>
            <input
              type="text"
              name="mfd_date"
              value={formData.mfd_date}
              onChange={handleChange}
              placeholder="Awaiting AI extraction..."
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Expiry Date</label>
            <input
              type="text"
              name="expiry_date"
              value={formData.expiry_date}
              onChange={handleChange}
              placeholder="Awaiting AI extraction..."
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Quantity Affected</label>
            <input
              type="text"
              name="quantity_affected"
              value={formData.quantity_affected}
              onChange={handleChange}
              placeholder="Awaiting AI extraction..."
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
            />
          </div>
        </div>
      </div>

      {/* Section 3 */}
      <div>
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          3. COMPLAINT DETAILS
        </h2>
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Complaint Type</label>
            <input
              type="text"
              name="complaint_type"
              value={formData.complaint_type}
              onChange={handleChange}
              placeholder="Awaiting AI extraction..."
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Complaint Date</label>
            <input
              type="text"
              name="complaint_date"
              value={formData.complaint_date}
              onChange={handleChange}
              placeholder="Awaiting AI extraction..."
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold text-slate-700 mb-1">Detailed Complaint Description</label>
          <textarea
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            placeholder="Awaiting AI extraction..."
            className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50 focus:bg-white focus:outline-blue-500"
          />
        </div>
      </div>

      {/* Section 4 */}
      <div>
        <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">
          4. INITIAL ASSESSMENT & PRIORITY
        </h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Initial Severity</label>
            <select
              name="initial_severity"
              value={formData.initial_severity}
              onChange={handleChange}
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">Priority</label>
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="w-full text-sm p-2.5 border border-slate-200 rounded-lg bg-slate-50/50"
            >
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex justify-between items-center pt-4 border-t border-slate-100">
        <button
          onClick={() => dispatch(resetForm())}
          className="px-4 py-2 text-sm border border-slate-200 rounded-lg font-medium text-slate-600 hover:bg-slate-50"
        >
          Reset Form
        </button>
        <button
          onClick={handleSave}
          className="px-6 py-2.5 text-sm bg-blue-600 text-white rounded-lg font-medium shadow-sm hover:bg-blue-700"
        >
          Save Complaint
        </button>
      </div>
    </div>
  );
}