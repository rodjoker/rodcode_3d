'use client';

import { useState } from 'react';
import { ResumeModal } from './ResumeModal';

export default function ResumeScreen() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <div className="relative w-full max-w-4xl mx-auto aspect-[16/10]">
        {/* Monitor Frame */}
        <div className="absolute inset-0 bg-gray-800 rounded-lg p-4">
          {/* Screen */}
          <div 
            className="relative w-full h-full bg-gray-900 rounded overflow-hidden cursor-pointer group"
            onClick={() => setIsModalOpen(true)}
          >
            {/* Screen Content */}
            <div className="p-6 space-y-4">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>

              <div className="space-y-4 max-w-2xl mx-auto">
                <h3 className="text-xl font-mono text-green-400">$ cat resume.md</h3>
                <div className="font-mono">
                  <p className="text-blue-400">{">"} Nombre: Rodolfo Rodriguez</p>
                  <p className="text-blue-400">{">"} Rol: FullStack Developer</p>
                  <p className="text-emerald-400 mt-4">// Experiencia</p>
                  <p className="text-gray-300">const experience = {'{'}</p>
                  <p className="text-gray-300 ml-4">años: 5,</p>
                  <p className="text-gray-300 ml-4">especialidad: "Web & 3D",</p>
                  <p className="text-gray-300 ml-4">tecnologías: ["React", "Three.js", "Node.js"]</p>
                  <p className="text-gray-300">{'}'}</p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 bg-blue-600 opacity-0 group-hover:opacity-10 transition-opacity" />
              
              {/* Click Indicator */}
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow-lg">
                  Click para ver CV completo
                </span>
              </div>
            </div>

            {/* Screen Glare */}
            <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
          </div>
        </div>

        {/* Monitor Stand */}
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 w-32 h-8">
          <div className="w-full h-full bg-gray-800 rounded-b-lg" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-24 h-2 bg-gray-700 rounded-full" />
        </div>
      </div>

      <ResumeModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
}