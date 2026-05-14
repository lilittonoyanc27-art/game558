import React from 'react';
import { motion } from 'motion/react';
import { DIALOGUE } from './verbData';
import { MessageCircle, User } from 'lucide-react';

export default function VerbTheory() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12 space-y-16">
      <section className="space-y-12">
        <div className="border-l-8 border-indigo-600 pl-6 space-y-2">
          <h2 className="text-4xl sm:text-5xl font-black italic uppercase tracking-tighter text-slate-900 leading-tight">
            Diálogo: <br/>
            <span className="text-indigo-600 font-black">Gor y Gayane</span>
          </h2>
          <p className="text-slate-400 font-bold italic uppercase tracking-widest text-sm">Դիալոգ տրանսպորտի մասին</p>
        </div>

        <div className="space-y-6 relative before:absolute before:left-6 before:top-4 before:bottom-4 before:w-1 before:bg-indigo-50">
           {DIALOGUE.map((line, idx) => {
             const isGor = line.speaker === 'Gor';
             return (
               <motion.div 
                 key={idx}
                 initial={{ opacity: 0, y: 10 }}
                 whileInView={{ opacity: 1, y: 0 }}
                 viewport={{ once: true }}
                 transition={{ delay: idx * 0.1 }}
                 className={`flex items-start gap-4 ${isGor ? 'flex-row' : 'flex-row-reverse'}`}
               >
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 z-10 ${isGor ? 'bg-indigo-600 text-white shadow-indigo-200' : 'bg-emerald-600 text-white shadow-emerald-200'} shadow-lg`}>
                     <User size={24} />
                  </div>
                  
                  <div className={`flex-1 space-y-2 ${isGor ? 'text-left' : 'text-right'}`}>
                    <div className={`inline-block p-5 rounded-3xl shadow-sm border ${isGor ? 'bg-white rounded-tl-none border-indigo-50' : 'bg-emerald-50 rounded-tr-none border-emerald-100'}`}>
                      <p className="text-xs font-black uppercase tracking-widest opacity-40 mb-1">
                        {line.speaker}
                      </p>
                      <p className="text-lg sm:text-xl font-extrabold italic text-slate-800 leading-snug">
                        {line.es}
                      </p>
                      <p className="text-slate-500 font-bold italic text-sm mt-3 border-t border-black/5 pt-2">
                        {line.hy}
                      </p>
                    </div>
                  </div>
               </motion.div>
             );
           })}
        </div>
      </section>

      <section className="bg-slate-900 rounded-[3rem] p-10 sm:p-16 text-white space-y-10 relative overflow-hidden">
         <div className="absolute top-0 right-0 p-8 opacity-10">
            <MessageCircle size={160} />
         </div>
                  <div className="relative z-10 space-y-8">
           <h3 className="text-3xl font-black italic uppercase tracking-tighter text-center">Կարճ հիշելու համար</h3>
           
           <div className="grid gap-6 sm:grid-cols-2">
              <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 space-y-4">
                 <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400">
                    <span className="font-black text-xl">1</span>
                 </div>
                 <div className="space-y-2">
                    <p className="text-xl font-bold italic">tomar el autobús</p>
                    <p className="text-white/40 font-bold italic text-sm">օգտվել ավտոբուսից / ավտոբուս նստել</p>
                 </div>
              </div>

              <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 space-y-4">
                 <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400">
                    <span className="font-black text-xl">2</span>
                 </div>
                 <div className="space-y-2">
                    <p className="text-xl font-bold italic">subir al autobús</p>
                    <p className="text-white/40 font-bold italic text-sm">ֆիզիկապես բարձրանալ ավտոբուս</p>
                 </div>
              </div>

              <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 space-y-4">
                 <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400">
                    <span className="font-black text-xl">3</span>
                 </div>
                 <div className="space-y-2">
                    <p className="text-xl font-bold italic">bajar del autobús</p>
                    <p className="text-white/40 font-bold italic text-sm">իջնել ավտոբուսից</p>
                 </div>
              </div>

              <div className="bg-white/5 p-8 rounded-[2.5rem] border border-white/10 space-y-4">
                 <div className="w-12 h-12 bg-indigo-500/20 rounded-2xl flex items-center justify-center text-indigo-400">
                    <span className="font-black text-xl">4</span>
                 </div>
                 <div className="space-y-2">
                    <p className="text-xl font-bold italic">ir en autobús</p>
                    <p className="text-white/40 font-bold italic text-sm">գնալ ավտոբուսով</p>
                 </div>
              </div>
           </div>

           <div className="bg-indigo-600 p-8 rounded-[2.5rem] mt-8 text-center">
              <p className="text-sm font-black uppercase tracking-widest opacity-60 mb-2">Հիշիր բացառությունը</p>
              <p className="text-2xl font-black italic">ir a pie / ir andando</p>
              <p className="text-white/80 font-bold italic mt-2 text-sm">Ոտքով գնալու դեպքում "en" նախդիրը չենք օգտագործում:</p>
           </div>
         </div>
      </section>
    </div>
  );
}
