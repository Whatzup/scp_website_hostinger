import React, { useState } from 'react';
import { MessageSquare } from 'lucide-react';
import type { Review } from '../types';
import StarRating from './StarRating';

interface ReviewFormProps {
  onSubmit: (review: Review) => void;
  onCancel: () => void;
}

export default function ReviewForm({ onSubmit, onCancel }: ReviewFormProps) {
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [serviceType, setServiceType] = useState('Home AC Care');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !comment.trim()) return;

    onSubmit({
      id: 'R-' + Math.floor(1000 + Math.random() * 9000),
      name,
      rating,
      comment,
      serviceType,
      date: new Date().toISOString().split('T')[0],
      isCustom: true,
    });
    setName('');
    setRating(5);
    setComment('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#1960a3] p-5 rounded-2xl space-y-4 shadow-xl"
    >
      <h4 className="text-sm font-bold text-[#002045] uppercase tracking-wider font-sans border-b border-slate-100 pb-2 flex items-center gap-1.5">
        <MessageSquare className="w-4 h-4 text-[#1960a3]" />
        Share Your Cooling Experience
      </h4>

      <div className="grid grid-cols-2 gap-3">
        <div>
          <label className="block text-[10px] font-bold text-slate-500 mb-1">YOUR NAME</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="E.g. Neha S."
            className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-[#1960a3] rounded-lg outline-none text-xs text-slate-800"
          />
        </div>
        <div>
          <label className="block text-[10px] font-bold text-slate-500 mb-1">SERVICE AREA</label>
          <select
            value={serviceType}
            onChange={(e) => setServiceType(e.target.value)}
            className="w-full px-2 py-2 bg-slate-50 border border-slate-200 focus:border-[#1960a3] rounded-lg outline-none text-xs text-slate-700"
          >
            <option value="Home AC Care">Home AC Care</option>
            <option value="Office Support">Office Support</option>
            <option value="AMC For MSME">AMC For MSME</option>
            <option value="General AC Repair">General AC Repair</option>
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[10px] font-bold text-slate-500 mb-1">
          SATISFACTION RATING
        </label>
        <StarRating value={rating} sizeClassName="w-6 h-6" onChange={setRating} />
      </div>

      <div>
        <label className="block text-[10px] font-bold text-slate-500 mb-1">
          FEEDBACK COMMENT
        </label>
        <textarea
          required
          rows={2}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          placeholder="Review how our engineers handled de-scaling or installation..."
          className="w-full px-3 py-2 bg-slate-50 border border-slate-200 focus:border-[#1960a3] rounded-lg outline-none text-xs text-slate-800"
        />
      </div>

      <div className="flex gap-2 justify-end">
        <button
          type="button"
          onClick={onCancel}
          className="px-3 py-1.5 border border-slate-200 rounded-lg text-slate-500 text-xs font-semibold cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-4 py-1.5 bg-primary text-white font-bold rounded-lg text-xs hover:bg-[#1a365d] active:scale-95 transition-all cursor-pointer"
        >
          Post Review
        </button>
      </div>
    </form>
  );
}
