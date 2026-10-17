import React from "react";
import { ArrowRight, CheckCircle2, MapPin, Sparkles, Target, Users } from "lucide-react";

interface AboutSectionProps { onSelectTab: (tab: string) => void }

export const AboutSection: React.FC<AboutSectionProps> = ({ onSelectTab }) => (
  <section className="space-y-10">
    <div className="relative overflow-hidden rounded-3xl border border-[#263244] bg-[#101720] px-6 py-12 sm:px-12 sm:py-16">
      <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#B7FF00]/10 blur-3xl" />
      <div className="relative max-w-3xl space-y-6">
        <p className="font-mono text-xs uppercase tracking-[0.25em] text-[#B7FF00]">About Hendii / 01</p>
        <h1 className="font-heading text-4xl font-bold tracking-tight text-white sm:text-6xl">Growth partner, not just another agency.</h1>
        <p className="max-w-2xl text-base leading-8 text-[#A8B4C7] sm:text-lg">Hendii helps ambitious local businesses turn attention into consistent enquiries through sharp websites, local visibility and practical AI systems.</p>
        <div className="flex flex-wrap gap-3 pt-2">
          <button onClick={() => onSelectTab("contact")} className="inline-flex items-center gap-2 rounded-xl bg-[#B7FF00] px-5 py-3 text-sm font-bold text-black transition hover:bg-white">Talk about your growth <ArrowRight className="h-4 w-4" /></button>
          <span className="inline-flex items-center gap-2 rounded-xl border border-[#344155] px-5 py-3 text-sm text-[#CBD5E1]"><MapPin className="h-4 w-4 text-[#38BDF8]" /> Rajasthan, India</span>
        </div>
      </div>
    </div>
    <div className="grid gap-5 md:grid-cols-3">
      {[{icon:Target, title:"Outcome-led", body:"Every recommendation connects back to visibility, trust or revenue."}, {icon:Users, title:"Human-first", body:"Clear communication, honest timelines and a partner who stays close."}, {icon:Sparkles, title:"Built for now", body:"Modern tools and AI workflows without losing the human touch."}].map(({icon: Icon, title, body}) => <div key={title} className="rounded-2xl border border-[#1E2736] bg-[#0D1117] p-6"><Icon className="mb-5 h-6 w-6 text-[#B7FF00]" /><h2 className="mb-2 text-lg font-bold text-white">{title}</h2><p className="text-sm leading-6 text-[#94A3B8]">{body}</p></div>)}
    </div>
    <div className="rounded-2xl border border-[#1E2736] bg-[#0D1117] p-6 sm:p-8"><div className="mb-6 flex items-center gap-3"><div className="rounded-lg bg-[#B7FF00]/10 p-2 text-[#B7FF00]"><CheckCircle2 className="h-5 w-5" /></div><h2 className="text-2xl font-bold text-white">The Hendii approach</h2></div><div className="grid gap-6 md:grid-cols-3"><div><p className="font-mono text-xs text-[#B7FF00]">01 / Understand</p><p className="mt-2 text-sm leading-6 text-[#A8B4C7]">We learn your business, audience and goals before suggesting a solution.</p></div><div><p className="font-mono text-xs text-[#B7FF00]">02 / Build</p><p className="mt-2 text-sm leading-6 text-[#A8B4C7]">We ship useful, fast and conversion-focused systems that look the part.</p></div><div><p className="font-mono text-xs text-[#B7FF00]">03 / Grow</p><p className="mt-2 text-sm leading-6 text-[#A8B4C7]">We improve what works and keep the next step simple and measurable.</p></div></div></div>
  </section>
);
