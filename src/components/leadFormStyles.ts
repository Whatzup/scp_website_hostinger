export type LeadFormVariant = 'callback' | 'modal' | 'contact' | 'compact';

export interface LeadFormVariantStyle {
  label: string;
  input: string;
  icon: string;
  gridGap: string;
  showIcons: boolean;
  uppercaseLabels: boolean;
  mobilePrefixBox: string;
  mobileInput: string;
  placeholders: { name: string; email: string };
}

export const LEAD_FORM_VARIANT_STYLES: Record<LeadFormVariant, LeadFormVariantStyle> = {
  compact: {
    label: 'text-[10px] font-bold text-slate-600 uppercase block mb-1',
    input:
      'w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-xs outline-none focus:border-[#1960a3]',
    icon: '',
    gridGap: 'gap-4',
    showIcons: false,
    uppercaseLabels: false,
    mobilePrefixBox: '',
    mobileInput: '',
    placeholders: { name: 'E.g. Gurpreet Singh', email: 'E.g. gurpreet@hvacmail.com' },
  },
  callback: {
    label: 'block text-[10px] font-extrabold text-[#002045] tracking-widest uppercase mb-1.5 font-sans',
    input:
      'w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#1960a3] outline-none text-sm text-slate-800 font-sans',
    icon: 'w-4 h-4 text-slate-400 absolute left-3 top-3',
    gridGap: 'gap-4',
    showIcons: true,
    uppercaseLabels: false,
    mobilePrefixBox:
      'inline-flex items-center px-3 bg-slate-100 border-r border-slate-200 text-[#002045] text-xs font-bold font-sans',
    mobileInput:
      'w-full px-4 py-2.5 bg-slate-50 focus:bg-white outline-none text-slate-800 font-sans text-sm',
    placeholders: { name: 'Enter contact name', email: 'e.g. name@domain.com' },
  },
  modal: {
    label: 'block text-xs font-bold text-slate-700 tracking-wider mb-2',
    input:
      'w-full pl-9 pr-4 py-3 rounded-lg bg-slate-50 border border-slate-200 focus:border-[#1960a3] focus:bg-white transition-all outline-none text-sm text-slate-800',
    icon: 'w-4 h-4 text-slate-400 absolute left-3 top-3.5',
    gridGap: 'gap-4',
    showIcons: true,
    uppercaseLabels: true,
    mobilePrefixBox:
      'inline-flex items-center px-3 bg-slate-100 border-r border-slate-200 text-xs text-slate-600 font-semibold font-mono',
    mobileInput:
      'w-full pl-9 pr-4 py-3 bg-slate-50 focus:bg-white outline-none text-sm text-slate-800',
    placeholders: { name: 'E.g. Rajesh Kumar', email: 'E.g. rajesh@abccorporate.com' },
  },
  contact: {
    label: 'block text-[10px] font-black text-[#002045] tracking-widest uppercase mb-2 font-mono',
    input:
      'w-full pl-9 pr-4 py-3 rounded-xl bg-slate-50 border border-slate-200 focus:bg-white focus:border-[#1960a3] focus:ring-2 focus:ring-[#1960a3]/10 transition-all outline-none text-xs sm:text-sm text-slate-800 font-sans',
    icon: 'w-4 h-4 text-slate-400 absolute left-3 top-3.5',
    gridGap: 'gap-5',
    showIcons: true,
    uppercaseLabels: true,
    mobilePrefixBox:
      'inline-flex items-center px-3 bg-slate-100 border-r border-slate-200 text-[#002045] font-black text-xs sm:text-sm select-none',
    mobileInput:
      'w-full px-4 py-3 bg-slate-50 focus:bg-white outline-none text-slate-800 font-sans text-xs sm:text-sm',
    placeholders: { name: 'e.g. Ramesh Devadiga', email: 'e.g. facilities@corporatelink.in' },
  },
};
