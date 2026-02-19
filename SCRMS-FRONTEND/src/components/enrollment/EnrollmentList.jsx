import React, { useState, useEffect } from 'react';
import axios from 'axios';

const EnrollmentList = () => {
  const [data, setData] = useState({ enrollments: [], students: [], courses: [] });
  const [form, setForm] = useState({ 
    student_id: '', 
    course_id: '', 
    enrollment_date: '', 
    payment_status: 'Pending' 
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const API = "http://localhost:5000/api/enrollments";

  const loadData = async () => {
    try {
      const [en, st, co] = await Promise.all([
        axios.get(API),
        axios.get("http://localhost:5000/api/students"),
        axios.get("http://localhost:5000/api/courses")
      ]);
      setData({ enrollments: en.data, students: st.data, courses: co.data });
    } catch (err) {
      console.error("Ledger sync error:", err);
    }
  };

  useEffect(() => { loadData(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await axios.post(API, form);
      setForm({ student_id: '', course_id: '', enrollment_date: '', payment_status: 'Pending' });
      loadData();
    } catch (err) {
      alert("Error processing enrollment. Check if student/course exists.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const togglePayment = async (id, current) => {
    const nextStatus = current === 'Paid' ? 'Pending' : 'Paid';
    await axios.put(`${API}/${id}`, { payment_status: nextStatus });
    loadData();
  };

  const handleDelete = async (id) => {
    if (window.confirm("Permanently remove this enrollment record?")) {
      await axios.delete(`${API}/${id}`);
      loadData();
    }
  };

  // Reusable Theme Styles
  const selectStyle = "bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-emerald-accent outline-none text-midnight select-custom w-full transition-all duration-300 appearance-none cursor-pointer";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 animate-in fade-in duration-700">
      
      {/* SECTION: ENROLLMENT FORM (Sidebar) */}
      <div className="lg:col-span-4">
        <div className="bg-midnight p-10 rounded-[40px] text-white shadow-2xl sticky top-28 border border-white/5">
          <div className="mb-8">
            <h2 className="text-2xl font-black tracking-tight">Ledger Entry</h2>
            <p className="text-slate-400 text-xs mt-1 font-bold uppercase tracking-widest">Enrollment Portal</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Student ID/Name</label>
              <select 
                className={selectStyle}
                value={form.student_id} 
                onChange={e => setForm({...form, student_id: e.target.value})} 
                required
              >
                <option value="">Select Reference</option>
                {data.students.map(s => (
                  <option key={s.student_id} value={s.student_id}>
                    #{s.student_id} - {s.first_name} {s.last_name}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Academic Course</label>
              <select 
                className={selectStyle}
                value={form.course_id} 
                onChange={e => setForm({...form, course_id: e.target.value})} 
                required
              >
                <option value="">Select Module</option>
                {data.courses.map(c => (
                  <option key={c.course_id} value={c.course_id}>{c.course_name}</option>
                ))}
              </select>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] ml-2">Enrollment Date</label>
              <input 
                type="date" 
                className="bg-slate-50 border border-slate-200 p-4 rounded-2xl focus:ring-2 focus:ring-emerald-accent outline-none text-midnight w-full transition-all"
                value={form.enrollment_date} 
                onChange={e => setForm({...form, enrollment_date: e.target.value})} 
                required 
              />
            </div>

            <button 
              disabled={isSubmitting}
              className="w-full bg-emerald-accent hover:bg-white text-midnight font-black py-5 rounded-2xl transition-all duration-500 shadow-lg shadow-emerald-500/20 uppercase text-xs tracking-[0.3em] disabled:opacity-50 mt-4"
            >
              {isSubmitting ? 'Syncing...' : 'Commit Record'}
            </button>
          </form>
        </div>
      </div>

      {/* SECTION: DATA VIEW (Main Table) */}
      <div className="lg:col-span-8">
        <div className="bg-white rounded-[40px] shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex justify-between items-center bg-slate-50/30">
            <h3 className="font-black text-midnight text-xl tracking-tighter uppercase">Registry Ledger</h3>
            <span className="text-[10px] font-black bg-emerald-accent text-white px-4 py-1.5 rounded-full">
              {data.enrollments.length} RECORDS FOUND
            </span>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] border-b border-slate-50">
                  <th className="p-8">ID</th>
                  <th className="p-8">Student / Course</th>
                  <th className="p-8">Date</th>
                  <th className="p-8">Payment</th>
                  <th className="p-8 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {data.enrollments.map(en => (
                  <tr key={en.enrollment_id} className="group hover:bg-slate-50/50 transition duration-300">
                    <td className="p-8 text-xs font-mono text-slate-300">#{en.enrollment_id}</td>
                    <td className="p-8">
                      <div className="font-black text-midnight text-base leading-none">
                        {en.first_name} {en.last_name}
                      </div>
                      <div className="text-[10px] text-emerald-accent font-bold mt-2 uppercase tracking-widest">
                        {en.course_name || 'Generic Module'}
                      </div>
                    </td>
                    <td className="p-8 text-xs font-bold text-slate-500">
                      {new Date(en.enrollment_date).toLocaleDateString('en-GB')}
                    </td>
                    <td className="p-8">
                      <button 
                        onClick={() => togglePayment(en.enrollment_id, en.payment_status)}
                        className={`px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest transition-all ${
                          en.payment_status === 'Paid' 
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                          : 'bg-rose-50 text-rose-600 border border-rose-100'
                        }`}
                      >
                        {en.payment_status}
                      </button>
                    </td>
                    <td className="p-8 text-right">
                      <button 
                        onClick={() => handleDelete(en.enrollment_id)}
                        className="opacity-0 group-hover:opacity-100 transition-opacity text-slate-300 hover:text-rose-500 font-black text-[10px] uppercase tracking-tighter"
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnrollmentList;