"use client";
import { useState } from "react";
import { Plus, ChevronRight, X, Mail, Phone, Calendar, CreditCard } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import Swal from "sweetalert2";

export default function PersonnelRegistry() {
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [activeFilter, setActiveFilter] = useState("All");

  const staffMembers = [
    { id: 1, name: "SARAH JENKINS", role: "CHIEF TECHNOLOGY OFFICER", dept: "ENGINEERING", salary: 9200, specialty: "Cloud Architecture", email: "s.jenkins@devstone.io", phone: "+1 415-555-0192", date: "2023-05-15", avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop" },
    { id: 2, name: "MARCUS CHEN", role: "HEAD OF GROWTH", dept: "MARKETING", salary: 7400, specialty: "Performance Marketing", email: "m.chen@devstone.io", phone: "+1 415-555-0381", date: "2024-02-01", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop" },
    { id: 3, name: "ELENA ROSTOVA", role: "LEAD DESIGNER", dept: "PRODUCT", salary: 6800, specialty: "UI/UX & Design Systems", email: "e.rostova@devstone.io", phone: "+1 415-555-0244", date: "2023-11-10", avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=150&auto=format&fit=crop" },
    { id: 4, name: "DAVID KIM", role: "SENIOR DEVELOPER", dept: "ENGINEERING", salary: 6500, specialty: "Next.js & Security", email: "d.kim@devstone.io", phone: "+1 415-555-0103", date: "2022-08-20", avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop" },
    { id: 5, name: "AISHA BEGUM", role: "DATA ANALYST", dept: "MARKETING", salary: 5100, specialty: "Market Intelligence", email: "a.begum@devstone.io", phone: "+1 415-555-0922", date: "2024-01-05", avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=150&auto=format&fit=crop" },
    { id: 6, name: "LIAM O'CONNOR", role: "OPERATIONS MANAGER", dept: "PRODUCT", salary: 5800, specialty: "Workflow Automation", email: "l.oconnor@devstone.io", phone: "+1 415-555-0741", date: "2023-09-01", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150&auto=format&fit=crop" },
  ];

  const filters = ["All", "Engineering", "Marketing", "Product"];
  
  // Custom styled dark SweetAlert mixin
  const darkSwal = Swal.mixin({
    background: "#0D0D0E",
    color: "#FFFFFF",
    customClass: {
      popup: "border border-gray-900 rounded-[24px] font-sans",
      confirmButton: "bg-white text-black text-xs font-black uppercase tracking-wider py-3 px-6 rounded-xl hover:bg-gray-200 transition-colors focus:ring-0 focus:outline-none",
      cancelButton: "bg-transparent text-gray-500 text-xs font-extrabold uppercase tracking-wider py-3 px-6 rounded-xl hover:text-white transition-colors focus:ring-0 focus:outline-none",
    },
    buttonsStyling: false,
  });

  const handleAddMember = () => {
    darkSwal.fire({
      title: "INITIALIZING ACCESS",
      text: "Open administrative channels to create a new personnel file?",
      icon: "info",
      showCancelButton: true,
      confirmButtonText: "PROCEED",
      cancelButtonText: "ABORT",
      iconColor: "#A855F7",
    }).then((result) => {
      if (result.isConfirmed) {
        darkSwal.fire({
          title: "SUCCESS",
          text: "Protocol initiated. Form granted.",
          icon: "success",
          iconColor: "#10B981",
        });
      }
    });
  };

  const handleExecutePayment = (name) => {
    darkSwal.fire({
      title: "EXECUTE PAYMENT",
      text: `Are you sure you want to process remuneration for ${name}?`,
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "EXECUTE",
      cancelButtonText: "CANCEL",
      iconColor: "#F59E0B",
    }).then((result) => {
      if (result.isConfirmed) {
        darkSwal.fire({
          title: "TRANSACTION SECURED",
          text: `Remuneration executed successfully for ${name}.`,
          icon: "success",
          iconColor: "#10B981",
        });
        setSelectedStaff(null);
      }
    });
  };

  const filteredStaff = activeFilter === "All" 
    ? staffMembers 
    : staffMembers.filter(staff => staff.dept.toLowerCase() === activeFilter.toLowerCase());

  return (
    <div className="space-y-8 min-h-screen bg-black p-4 sm:p-6 md:p-10 text-white antialiased font-sans relative">
      
      {/* 🔝 Header */}
      <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-6 mb-12">
        <div className="flex flex-col gap-1.5">
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tighter flex items-center gap-1.5">
            Personnel_Registry<span className="w-1.5 h-1.5 bg-[#A855F7] rounded-full inline-block mt-1"></span>
          </h1>
          <p className="text-gray-600 text-[10px] font-extrabold uppercase tracking-widest flex items-center gap-1.5">
            <span className="text-xs">🔒</span> ACCESS: ADMIN_PRIVILEGE
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          {/* Navigation Pill (Interactive) */}
          <div className="bg-[#08080A] border border-gray-900/60 p-1 rounded-2xl flex flex-wrap items-center text-[9px] font-extrabold uppercase tracking-wider text-gray-500 w-full sm:w-auto">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`px-3 py-2 sm:px-4 rounded-xl transition-all flex-1 sm:flex-none text-center ${
                  activeFilter === filter 
                    ? "bg-[#A855F7] text-white" 
                    : "hover:text-white"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          {/* Add Member CTA */}
          <button 
            onClick={handleAddMember}
            className="bg-white text-black text-[10px] font-black uppercase tracking-wider px-5 py-3 rounded-2xl flex items-center justify-center gap-2 hover:bg-gray-200 transition-colors w-full sm:w-auto"
          >
            <Plus className="w-3.5 h-3.5 stroke-[3px]" /> Add_Member
          </button>
        </div>
      </div>

      {/* 👥 Grid Cards Wrapper with Framer Motion */}
      <motion.div 
        layout 
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
      >
        <AnimatePresence>
          {filteredStaff.map((staff) => (
            <motion.div 
              key={staff.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-[#0D0D0E] border border-gray-900 rounded-3xl overflow-hidden hover:border-gray-800 transition-colors flex flex-col justify-between"
            >
              {/* Top Info section */}
              <div className="p-6 pb-4">
                <div className="flex justify-between items-start mb-4">
                  <div className="w-12 h-12 bg-[#1A1A1C] border border-gray-800 rounded-2xl overflow-hidden flex items-center justify-center relative">
                    <Image src={staff.avatar} alt={staff.name} fill className="object-cover" sizes="48px" />
                  </div>
                  <span className={`text-[9px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full border border-gray-900 bg-[#0A0A0B] ${
                    staff.dept === "ENGINEERING" ? "text-blue-500" : staff.dept === "MARKETING" ? "text-purple-500" : "text-pink-500"
                  }`}>
                    {staff.dept}
                  </span>
                </div>

                <h3 className="text-sm font-black text-white tracking-tight">{staff.name}</h3>
                <p className="text-gray-600 text-[10px] font-extrabold uppercase tracking-wider mt-0.5">{staff.role}</p>
              </div>

              {/* Middle Section */}
              <div>
                <div className="px-6 py-4 border-t border-b border-gray-900 text-[10px] font-extrabold uppercase tracking-wider">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-gray-600">$ Remuneration</span>
                    <span className="text-green-500 font-black tracking-tight">${staff.salary.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600">🧰 Specialty</span>
                    <span className="text-white font-black tracking-tight italic">{staff.specialty}</span>
                  </div>
                </div>

                <button 
                  onClick={() => setSelectedStaff(staff)}
                  className="w-full text-[10px] font-extrabold uppercase tracking-widest text-gray-500 py-4 hover:text-white hover:bg-[#121214] transition-all flex items-center justify-center gap-1"
                >
                  Access File <ChevronRight className="w-3 h-3" />
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredStaff.length === 0 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="col-span-full border border-dashed border-gray-900 rounded-3xl py-12 text-center text-gray-600 text-xs font-bold uppercase tracking-wider"
          >
            No active personnel files found for this department.
          </motion.div>
        )}
      </motion.div>

      {/* 🛡️ Slotted Modal with Framer Motion */}
      <AnimatePresence>
        {selectedStaff && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div 
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStaff(null)}
            />
            
            {/* Modal Body */}
            <motion.div 
              className="bg-[#0D0D0E] border border-gray-900 rounded-[32px] w-full max-w-md overflow-hidden shadow-2xl relative z-10"
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
            >
              {/* Close Cross */}
              <button 
                onClick={() => setSelectedStaff(null)}
                className="absolute right-6 top-6 text-gray-500 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="p-6 sm:p-8">
                {/* Profile Card Top */}
                <div className="flex flex-col items-start gap-4 mb-6">
                  <div className="w-16 h-16 bg-[#1A1A1C] border-2 border-purple-900 rounded-3xl overflow-hidden flex items-center justify-center relative">
                    <Image src={selectedStaff.avatar} alt={selectedStaff.name} fill className="object-cover" sizes="64px" />
                  </div>
                  <div>
                    <h2 className="text-2xl font-black text-white tracking-tighter uppercase">{selectedStaff.name}</h2>
                    <p className="text-[#A855F7] text-[10px] font-extrabold uppercase tracking-widest mt-0.5">{selectedStaff.role}</p>
                  </div>
                </div>

                {/* Secure Info Stack */}
                <div className="space-y-4 text-[10px] font-extrabold uppercase tracking-widest mb-8">
                  <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-1 sm:gap-0">
                    <span className="text-gray-600 flex items-center gap-2"><Mail className="w-3.5 h-3.5 text-gray-600" /> Network_Id</span>
                    <span className="text-white font-black tracking-tight lowercase truncate">{selectedStaff.email}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 flex items-center gap-2"><Phone className="w-3.5 h-3.5 text-gray-600" /> Secure_Line</span>
                    <span className="text-white font-black tracking-tight">{selectedStaff.phone}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-gray-600 flex items-center gap-2"><Calendar className="w-3.5 h-3.5 text-gray-600" /> Enlistment</span>
                    <span className="text-white font-black tracking-tight italic">{selectedStaff.date}</span>
                  </div>
                </div>

                {/* Bottom Payment Terminal Drawer */}
                <div className="bg-[#08080A] border border-gray-900 p-4 sm:p-5 rounded-2xl">
                  <div className="flex justify-between items-center mb-4 text-[10px] font-extrabold uppercase tracking-widest">
                    <span className="text-gray-600 flex items-center gap-2"><CreditCard className="w-3.5 h-3.5 text-gray-600" /> Monthly_Payment</span>
                    <span className="text-yellow-600 bg-yellow-600/10 px-3 py-1 rounded-lg">Pending</span>
                  </div>
                  
                  <button 
                    onClick={() => handleExecutePayment(selectedStaff.name)}
                    className="w-full bg-white text-black text-xs font-black uppercase tracking-wider py-3.5 rounded-xl hover:bg-gray-200 transition-colors"
                  >
                    Execute Payment
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}