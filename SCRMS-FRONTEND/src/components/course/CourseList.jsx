import React, { useState, useEffect } from 'react';
import axios from 'axios';

const CourseList = () => {
  const [courses, setCourses] = useState([]);
  const [form, setForm] = useState({ 
    course_name: '', department: '', duration: '', fee: '', status: 'Active' 
  });
  const [editingId, setEditingId] = useState(null);

  const API = "http://localhost:5000/api/courses";

  const fetchCourses = async () => {
    try {
      const res = await axios.get(API);
      setCourses(res.data);
    } catch (err) { console.error("Error fetching courses", err); }
  };

  useEffect(() => { fetchCourses(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${API}/${editingId}`, form);
    } else {
      await axios.post(API, form);
    }
    setForm({ course_name: '', department: '', duration: '', fee: '', status: 'Active' });
    setEditingId(null);
    fetchCourses();
  };

  const handleEdit = (c) => {
    setForm(c);
    setEditingId(c.course_id);
  };

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this course module?")) {
      await axios.delete(`${API}/${id}`);
      fetchCourses();
    }
  };

  return (
    <div className="space-y-10 animate-in fade-in duration-500">
      {/* Course Entry Header */}
      <div className="bg-white p-8 rounded-[35px] shadow-xl border border-slate-100">
        <h2 className="text-2xl font-black text-midnight mb-6 flex items-center gap-3">
          <div className="w-1.5 h-6 bg-emerald-accent rounded-full"></div>
          {editingId ? 'Modify Academic Module' : 'Define New Course'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <input className="bg-slate-50 p-4 rounded-2xl ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-accent outline-none transition text-sm" 
            placeholder="Course Name" value={form.course_name} onChange={e => setForm({...form, course_name: e.target.value})} required />
          
          <input className="bg-slate-50 p-4 rounded-2xl ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-accent outline-none transition text-sm" 
            placeholder="Department" value={form.department} onChange={e => setForm({...form, department: e.target.value})} />
          
          <input className="bg-slate-50 p-4 rounded-2xl ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-accent outline-none transition text-sm" 
            placeholder="Duration (e.g. 3 Years)" value={form.duration} onChange={e => setForm({...form, duration: e.target.value})} />

          <input className="bg-slate-50 p-4 rounded-2xl ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-accent outline-none transition text-sm" 
            type="number" placeholder="Fee (RWF)" value={form.fee} onChange={e => setForm({...form, fee: e.target.value})} required />

          <button className="bg-midnight text-white font-black py-4 rounded-2xl hover:bg-emerald-accent transition-all duration-300 shadow-lg shadow-emerald-500/10 uppercase text-[10px] tracking-widest">
            {editingId ? 'Update Module' : 'Add Course'}
          </button>
        </form>
      </div>

      {/* Course Data Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(c => (
          <div key={c.course_id} className="bg-white p-7 rounded-[35px] border border-slate-100 shadow-sm hover:shadow-2xl transition-all duration-500 group relative overflow-hidden">
            {/* Subtle Top Accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-emerald-accent opacity-20 group-hover:opacity-100 transition-opacity" />
            
            <div className="flex justify-between items-start mb-6">
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400 bg-slate-50 px-3 py-1 rounded-lg">
                {c.department || 'General'}
              </span>
              <span className={`text-[9px] font-black px-2 py-0.5 rounded-md uppercase ${c.status === 'Active' ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                {c.status}
              </span>
            </div>

            <h3 className="text-xl font-black text-midnight mb-1 group-hover:text-emerald-accent transition-colors">{c.course_name}</h3>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-tighter mb-6 italic">Duration: {c.duration || 'N/A'}</p>

            <div className="flex justify-between items-center pt-5 border-t border-slate-50">
              <div>
                <p className="text-[9px] font-black text-slate-300 uppercase tracking-widest">Tuition Fee</p>
                <span className="text-2xl font-black text-midnight">{Number(c.fee).toLocaleString()} <small className="text-[10px] text-slate-400">RWF</small></span>
              </div>
              
              <div className="flex gap-2">
                <button onClick={() => handleEdit(c)} className="p-2 hover:bg-emerald-50 rounded-xl text-emerald-accent transition-colors">
                  <span className="text-[10px] font-black uppercase">Edit</span>
                </button>
                <button onClick={() => handleDelete(c.course_id)} className="p-2 hover:bg-rose-50 rounded-xl text-rose-400 transition-colors">
                  <span className="text-[10px] font-black uppercase">Del</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

     
      {courses.length === 0 && (
        <div className="text-center py-20 bg-white rounded-[40px] border border-dashed border-slate-200">
          <p className="text-slate-400 font-bold">No academic modules defined yet.</p>
        </div>
      )}
    </div>
  );
};

export default CourseList;