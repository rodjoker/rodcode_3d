'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-75 z-50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-11/12 max-w-4xl max-h-[90vh] overflow-y-auto bg-gray-900 p-8 rounded-lg shadow-2xl z-50"
          >
            <button
              onClick={onClose}
              className="absolute top-4 right-4 text-gray-400 hover:text-white"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-white">Curriculum Vitae</h2>
              
              <section>
                <h3 className="text-xl font-semibold text-blue-400 mb-3">Experiencia Profesional</h3>
                <div className="space-y-4">
                  <div>
                    <h4 className="text-lg font-medium text-white">Senior FullStack Developer</h4>
                    <p className="text-gray-400">2020 - Presente</p>
                    <ul className="list-disc list-inside text-gray-300 mt-2">
                      <li>Desarrollo de aplicaciones web con React, Next.js y Three.js</li>
                      <li>Implementación de backends escalables con Node.js y Python</li>
                      <li>Gestión de infraestructura en AWS y Google Cloud</li>
                    </ul>
                  </div>
                  {/* Añade más experiencias según necesites */}
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-blue-400 mb-3">Educación</h3>
                <div>
                  <h4 className="text-lg font-medium text-white">Ingeniería en Sistemas</h4>
                  <p className="text-gray-400">Universidad XYZ • 2015-2019</p>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-blue-400 mb-3">Habilidades Técnicas</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <h4 className="text-lg font-medium text-white mb-2">Frontend</h4>
                    <ul className="list-disc list-inside text-gray-300">
                      <li>React / Next.js</li>
                      <li>Three.js / WebGL</li>
                      <li>TypeScript</li>
                      <li>Tailwind CSS</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-white mb-2">Backend</h4>
                    <ul className="list-disc list-inside text-gray-300">
                      <li>Node.js / Express</li>
                      <li>Python / FastAPI</li>
                      <li>MongoDB / PostgreSQL</li>
                      <li>AWS / Google Cloud</li>
                    </ul>
                  </div>
                </div>
              </section>

              <section>
                <h3 className="text-xl font-semibold text-blue-400 mb-3">Idiomas</h3>
                <ul className="list-disc list-inside text-gray-300">
                  <li>Español - Nativo</li>
                  <li>Inglés - Profesional</li>
                </ul>
              </section>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}