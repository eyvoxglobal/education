import React from 'react';
import { ArrowRight, Building2, MapPin, Maximize2, X } from 'lucide-react';
import { getBadgeClasses } from './ProjectCard';

export default function ProjectModal({ project, onClose, navigate }) {
  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-[22px] max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9] bg-[#1A1A1A]">
          <img src={project.image} alt={project.name} className="w-full h-full object-cover" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-[#1A1A1A] hover:text-white flex items-center justify-center transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-4 left-4 flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-white/95 text-[#1A1A1A]">
              {project.type}
            </span>
            {(project.statuses || []).map((st, idx) => (
              <span
                key={`${st}-${idx}`}
                className={`px-3 py-1 rounded-full text-xs font-medium ${getBadgeClasses(st)}`}
              >
                {st}
              </span>
            ))}
          </div>
        </div>

        <div className="p-6 sm:p-8 space-y-6">
          <div>
            <h2 className="text-3xl font-medium text-[#1A1A1A]">{project.name}</h2>
            <p className="inline-flex items-center gap-1.5 text-sm text-[#6B6E6D] mt-1">
              <MapPin className="w-4 h-4 text-[#FF8200]" />
              {project.location}, British Columbia
            </p>
          </div>

          <p className="text-base text-[#1A1A1A]/85 leading-relaxed">{project.summary}</p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F0F2F1] p-5 rounded-[14px]">
            <div className="flex items-start gap-3">
              <Maximize2 className="w-5 h-5 text-[#787860] mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6B6E6D]">Available / Total Area</p>
                <p className="text-sm font-medium text-[#1A1A1A] mt-0.5">{project.size || 'Upon Request'}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Building2 className="w-5 h-5 text-[#787860] mt-0.5" />
              <div>
                <p className="text-xs uppercase tracking-wider text-[#6B6E6D]">Specifications</p>
                <p className="text-sm font-medium text-[#1A1A1A] mt-0.5">{project.clearHeight || 'Class-A Standard'}</p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => {
                onClose();
                navigate('/contact');
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#1A1A1A] text-white text-sm font-medium hover:bg-[#FF8200] transition-colors"
            >
              Inquire About {project.name}
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 rounded-full bg-[#F0F2F1] text-sm font-medium text-[#1A1A1A] hover:bg-[#D4DDD9] transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
