import React, { useState, useEffect } from 'react';
import axios from 'axios';

const StudentList = () => {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({ 
    first_name: '', last_name: '', gender: 'Male', 
    date_of_birth: '', phone: '', email: '' 
  });
  const [editingId, setEditingId] = useState(null);

  const API = "http://localhost:5000/api/students";

  const refresh = async () => {
    try {
      const res = await axios.get(API);
      setStudents(res.data);
    } catch (err) { console.error("Fetch error", err); }
  };

  useEffect(() => { refresh(); }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await axios.put(`${API}/${editingId}`, form);
    } else {
      await axios.post(API, form);
    }
    setForm({ first_name: '', last_name: '', gender: 'Male', date_of_birth: '', phone: '', email: '' });
    setEditingId(null);
    refresh();
  };

  const handleDelete = async (id) => {
    if (confirm("Delete this student record?")) {
      await axios.delete(`${API}/${id}`);
      refresh();
    }
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Registration Form Card */}
      <div className="bg-white p-8 rounded-[30px] shadow-xl border border-slate-100">
        <h2 className="text-2xl font-black text-midnight mb-6 flex items-center gap-3">
          <div className="w-1.5 h-6 bg-emerald-accent rounded-full"></div>
          {editingId ? 'Update Student Record' : 'Student Registration'}
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <input className="bg-slate-50 p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-accent outline-none transition" 
            placeholder="First Name" value={form.first_name} onChange={e => setForm({...form, first_name: e.target.value})} required />
          
          <input className="bg-slate-50 p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-accent outline-none transition" 
            placeholder="Last Name" value={form.last_name} onChange={e => setForm({...form, last_name: e.target.value})} required />
          
          <select className="bg-slate-50 p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-accent outline-none transition"
            value={form.gender} onChange={e => setForm({...form, gender: e.target.value})}>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Other">Other</option>
          </select>

          <input className="bg-slate-50 p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-accent outline-none transition" 
            type="date" value={form.date_of_birth} onChange={e => setForm({...form, date_of_birth: e.target.value})} required />
          
          <input className="bg-slate-50 p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-accent outline-none transition" 
            placeholder="Phone Number" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} />
          
          <input className="bg-slate-50 p-4 rounded-2xl border-none ring-1 ring-slate-200 focus:ring-2 focus:ring-emerald-accent outline-none transition" 
            type="email" placeholder="Email Address" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required />
          
          <button className="md:col-span-3 bg-midnight text-white font-bold py-4 rounded-2xl hover:bg-emerald-accent transition-all duration-300 shadow-lg shadow-emerald-500/10">
            {editingId ? 'Update Information' : 'Register Student'}
          </button>
        </form>
      </div>

      {/* Database Table View */}
      <div className="bg-white rounded-[30px] shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 border-b border-slate-100">
                <th className="p-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">ID</th>
                <th className="p-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">First Name</th>
                <th className="p-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Last Name</th>
                <th className="p-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Gender</th>
                <th className="p-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">DOB</th>
                <th className="p-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Phone</th>
                <th className="p-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Email</th>
                <th className="p-5 text-[11px] font-black text-slate-400 uppercase tracking-widest">Reg Date</th>
                <th className="p-5 text-[11px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {students.map(s => (
                <tr key={s.student_id} className="hover:bg-slate-50/50 transition duration-200">
                  <td className="p-5 text-slate-400 font-mono text-xs">#{s.student_id}</td>
                  <td className="p-5 font-bold text-midnight">{s.first_name}</td>
                  <td className="p-5 font-bold text-midnight">{s.last_name}</td>
                  <td className="p-5 text-slate-600 text-sm">{s.gender}</td>
                  <td className="p-5 text-slate-600 text-sm">{s.date_of_birth ? new Date(s.date_of_birth).toLocaleDateString() : 'N/A'}</td>
                  <td className="p-5 text-slate-600 text-sm">{s.phone}</td>
                  <td className="p-5 text-slate-600 text-sm">{s.email}</td>
                  <td className="p-5 text-slate-400 text-xs italic">
                    {s.registration_date ? new Date(s.registration_date).toLocaleDateString() : 'New'}
                  </td>
                  <td className="p-5 text-right space-x-3">
                    <button onClick={() => {setForm(s); setEditingId(s.student_id);}} className="text-emerald-accent font-black text-[10px] uppercase hover:underline">Edit</button>
                    <button onClick={() => handleDelete(s.student_id)} className="text-rose-400 font-black text-[10px] uppercase hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default StudentList;