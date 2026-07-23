import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  formData: {
    complaint_source: '',
    customer_name: '',
    product_name: '',
    product_strength: '',
    batch_number: '',
    mfd_date: '',
    expiry_date: '',
    quantity_affected: '',
    complaint_type: '',
    complaint_date: '',
    description: '',
    initial_severity: 'Low',
    priority: 'Medium',
    completeness_score: '0%',
    risk_classification: 'Not Evaluated',
  },
  status: 'Pending Triage',
  isExtracting: false,
  extractionProgress: 0,
  chatMessages: [
    {
      sender: 'ai',
      text: 'Upload a complaint document or paste text above. I will automatically extract the details and populate the form for you.',
    },
  ],
};

const complaintSlice = createSlice({
  name: 'complaint',
  initialState,
  reducers: {
    updateFormField: (state, action) => {
      const { field, value } = action.payload;
      state.formData[field] = value;
    },
    setExtractedData: (state, action) => {
      state.formData = { ...state.formData, ...action.payload };
    },
    setExtracting: (state, action) => {
      state.isExtracting = action.payload;
    },
    setExtractionProgress: (state, action) => {
      state.extractionProgress = action.payload;
    },
    addChatMessage: (state, action) => {
      state.chatMessages.push(action.payload);
    },
    resetForm: (state) => {
      state.formData = initialState.formData;
      state.extractionProgress = 0;
      state.status = 'Pending Triage';
    },
  },
});

export const {
  updateFormField,
  setExtractedData,
  setExtracting,
  setExtractionProgress,
  addChatMessage,
  resetForm,
} = complaintSlice.actions;

export default complaintSlice.reducer;