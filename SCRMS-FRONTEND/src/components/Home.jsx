import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      {/* Hero Section */}
      <div className="text-center space-y-4 py-10">
        <h1 className="text-6xl font-black text-midnight tracking-tighter">
          KTTI <span className="text-emerald-accent">SCRMS</span>
        </h1>
        <p className="text-slate-500 text-lg max-w-xl mx-auto font-medium">
          The unified emerald-standard portal for student registration, 
          curriculum management, and financial records.
        </p>
      </div>

      {/* Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Student Directory", desc: "Manage academic profiles and registration.", path: "/students" },
          { title: "Course Catalog", desc: "Define curriculum and department modules.", path: "/courses" },
          { title: "Enrollment Ledger", desc: "Track registrations and payment statuses.", path: "/enrollments" }
        ].map((box, i) => (
          <Link 
            key={i} 
            to={box.path} 
            className="group relative bg-white p-10 rounded-[40px] border border-slate-100 shadow-sm hover:shadow-2xl hover:border-emerald-accent/50 transition-all duration-500 overflow-hidden"
          >
            {/* Subtle Design Element: Vertical Emerald Bar on Hover */}
            <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-emerald-accent transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300" />
            
            <h3 className="text-2xl font-black text-midnight group-hover:text-emerald-accent transition-colors duration-300">
              {box.title}
            </h3>
            <p className="text-slate-400 text-sm mt-3 leading-relaxed">
              {box.desc}
            </p>
            
            <div className="mt-8 flex items-center text-xs font-black uppercase tracking-widest text-emerald-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              Open Module →
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;