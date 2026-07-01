import React, { useState } from 'react';
import TextField from './components/TextField';
import MovieSelector from './components/MovieSelector';
import Button from './components/Button';
import { validateForm } from './utils/validation';
import { movies } from './constants/movies';

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  movie: '',
  comments: ''
};

function App() {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [errors, setErrors] = useState({});
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error for this field when user types
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: undefined
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validateForm(formData);
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
    } else {
      setErrors({});
      setIsSubmitted(true);
    }
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
  };

  const handleStartNew = () => {
    setFormData(INITIAL_FORM_DATA);
    setErrors({});
    setIsSubmitted(false);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8 flex justify-center bg-slate-50 font-sans text-slate-900">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl shadow-slate-200/60 overflow-hidden border border-slate-100">
        
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-10 text-center">
          <h1 className="text-3xl font-bold text-white mb-2 tracking-tight">Movie Preferences</h1>
          <p className="text-indigo-100 text-sm">Tell us about your favorite films</p>
        </div>

        <div className="p-8">
          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <div className="space-y-4">
                <TextField 
                  label="ชื่อ - นามสกุล" 
                  name="name" 
                  value={formData.name} 
                  onChange={handleChange} 
                  error={errors.name}
                  placeholder="กรอกชื่อของคุณ"
                />
                
                <TextField 
                  label="อีเมล" 
                  name="email" 
                  type="email"
                  value={formData.email} 
                  onChange={handleChange} 
                  error={errors.email}
                  placeholder="example@email.com"
                />
                
                <div className="pt-2">
                  <MovieSelector 
                    movies={movies}
                    selectedMovie={formData.movie}
                    onChange={handleChange}
                    error={errors.movie}
                  />
                </div>
                
                <div className="pt-2">
                  <TextField 
                    label="ความคิดเห็นเพิ่มเติม (ถ้ามี)" 
                    name="comments" 
                    value={formData.comments} 
                    onChange={handleChange} 
                    error={errors.comments}
                    placeholder="แบ่งปันความคิดเห็นเกี่ยวกับหนังที่คุณชอบ..."
                    isTextArea={true}
                  />
                </div>
              </div>

              <div className="pt-4 flex gap-3 w-full">
                <Button type="button" variant="secondary" onClick={handleReset} className="flex-1">
                  ล้างข้อมูล
                </Button>
                <Button type="submit" variant="primary" className="flex-[2]">
                  ส่งแบบสำรวจ
                </Button>
              </div>
            </form>
          ) : (
            <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              
              <h2 className="text-2xl font-bold text-center text-slate-800 mb-8">ขอบคุณสำหรับข้อมูล!</h2>
              
              <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 space-y-4 mb-8 shadow-inner shadow-slate-100">
                <div className="grid grid-cols-3 gap-4 border-b border-slate-200 pb-4">
                  <span className="text-slate-500 font-medium text-sm col-span-1">ชื่อ</span>
                  <span className="text-slate-900 font-medium col-span-2">{formData.name}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 border-b border-slate-200 pb-4">
                  <span className="text-slate-500 font-medium text-sm col-span-1">อีเมล</span>
                  <span className="text-slate-900 font-medium col-span-2">{formData.email}</span>
                </div>
                <div className="grid grid-cols-3 gap-4 border-b border-slate-200 pb-4">
                  <span className="text-slate-500 font-medium text-sm col-span-1">ภาพยนตร์ที่เลือก</span>
                  <span className="text-slate-900 font-medium col-span-2">{formData.movie}</span>
                </div>
                {formData.comments && (
                  <div className="grid grid-cols-3 gap-4 pt-1">
                    <span className="text-slate-500 font-medium text-sm col-span-1">ความคิดเห็น</span>
                    <span className="text-slate-900 font-medium col-span-2 text-sm leading-relaxed whitespace-pre-wrap">{formData.comments}</span>
                  </div>
                )}
              </div>
              
              <Button type="button" variant="primary" onClick={handleStartNew} className="w-full">
                เริ่มทำแบบสำรวจใหม่
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
