import { useState, useEffect, useRef } from "react";
import { motion } from "motion/react";
import {
  Check, ChevronDown, ArrowRight, Star, Shield, Zap,
  BarChart2, Clock, Globe, Database, Calendar, Headphones,
  Building2, Heart, Landmark, Truck, ShoppingBag, Hotel,
  TrendingUp, Users, Code, Phone, CheckCircle, MessageSquare,
  Target, Brain, X, Wifi, Activity
} from "lucide-react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";
import logoImg from "@/imports/CompressJPEG.Online_img_500x500_.png";
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";

// ─── INJECTED CSS ───────────────────────────────────────────────────────────
const INJECTED_CSS = `
  @keyframes marquee {
    from { transform: translateX(0); }
    to   { transform: translateX(-50%); }
  }
  @keyframes waveBar {
    0%,100% { transform: scaleY(0.25); }
    50%     { transform: scaleY(1); }
  }
  @keyframes floatY {
    0%,100% { transform: translateY(0px); }
    50%     { transform: translateY(-10px); }
  }
  @keyframes pulseRing {
    0%   { transform: scale(1);   opacity: 0.6; }
    100% { transform: scale(1.7); opacity: 0; }
  }
  @keyframes cursor {
    0%,100% { opacity: 1; }
    50%     { opacity: 0; }
  }
  @keyframes spinSlow {
    from { transform: rotate(0deg); }
    to   { transform: rotate(360deg); }
  }
  @keyframes spinSlowRev {
    from { transform: rotate(0deg); }
    to   { transform: rotate(-360deg); }
  }
  @keyframes gradientShift {
    0%   { background-position: 0% 50%; }
    50%  { background-position: 100% 50%; }
    100% { background-position: 0% 50%; }
  }
  .marquee-track   { animation: marquee 32s linear infinite; }
  .marquee-track-r  { animation: marqueeR 32s linear infinite; }
  @keyframes marqueeR {
    from { transform: translateX(-50%); }
    to   { transform: translateX(0); }
  }
  .logo-pill {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 16px 36px;
    height: 72px;
    border-radius: 16px;
    background: #f8fafc;
    border: 2px solid #e2e8f0;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.2);
    white-space: nowrap;
    transition: transform 0.2s, background-color 0.2s, border-color 0.2s;
    flex-shrink: 0;
  }
  .logo-pill:hover {
    background: #ffffff;
    border-color: #cbd5e1;
    transform: translateY(-2px);
  }
  .wave-bar       { animation: waveBar 0.9s ease-in-out infinite; }
  .float-y        { animation: floatY 3.8s ease-in-out infinite; }
  .pulse-ring     { animation: pulseRing 2s ease-out infinite; }
  .spin-slow      { animation: spinSlow 18s linear infinite; }
  .spin-slow-rev  { animation: spinSlowRev 14s linear infinite; }
  .gradient-text {
    color: #0162ff;
  }
  .gradient-btn {
    background: #1a1a1a;
    transition: transform 0.2s ease, box-shadow 0.2s ease, opacity 0.2s;
  }
  .gradient-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 10px 24px rgba(26,26,26,0.24);
    opacity: 0.94;
  }
  .outline-btn {
    transition: transform 0.2s ease, background 0.2s ease;
  }
  .outline-btn:hover {
    transform: translateY(-2px);
    background: rgba(59,110,232,0.06);
  }
  .card-hover {
    transition: transform 0.25s ease, box-shadow 0.25s ease;
  }
  .card-hover:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 40px rgba(0,0,0,0.10);
  }
  .bg-white-8 { background: rgba(255,255,255,0.08); }
  .bg-white-3 { background: rgba(255,255,255,0.03); }
  .scrollbar-hide {
    scrollbar-width: none;
    -ms-overflow-style: none;
  }
  .scrollbar-hide::-webkit-scrollbar { display: none; }
  ::-webkit-scrollbar { width: 6px; }
  ::-webkit-scrollbar-track { background: transparent; }
  ::-webkit-scrollbar-thumb { background: #dcecff; border-radius: 99px; }
  ::-webkit-scrollbar-thumb:hover { background: #52617a; }
`;

// ─── CONSTANTS ───────────────────────────────────────────────────────────────
const HERO_TRANSCRIPT = [
  { speaker: "AI", text: "Hi! I'm your Voice Rabbitt agent. How can I help you today?" },
  { speaker: "Customer", text: "I'd like to book an appointment for next week." },
  { speaker: "AI", text: "Of course! I have Thursday 2pm or Friday 11am available. Which works?" },
  { speaker: "Customer", text: "Thursday at 2pm please." },
  { speaker: "AI", text: "Done! Booked for Thursday 2pm. A confirmation is heading to your email now." },
];

const WAVE_H = [8, 18, 12, 28, 9, 32, 14, 22, 10, 26, 30, 8, 20, 16, 28, 10, 24, 14, 22, 8];

const INDUSTRIES = [
  { name: "Sales & Growth", icon: TrendingUp, color: "#0162ff", problem: "Leads go cold while reps are busy", workflow: "AI qualifies, pitches & books demos 24/7", outcome: "3× more qualified pipeline", roi: "40–60% lower CAC" },
  { name: "Customer Support", icon: Headphones, color: "#1e51d9", problem: "Tickets overwhelm support teams", workflow: "AI resolves FAQs, escalates edge cases", outcome: "85% first-call resolution", roi: "60% lower support cost" },
  { name: "Healthcare", icon: Heart, color: "#EF4444", problem: "Appointment no-shows drain revenue", workflow: "AI confirms, reschedules & sends reminders", outcome: "30% fewer no-shows", roi: "$45k+ saved annually" },
  { name: "Banking", icon: Landmark, color: "#F59E0B", problem: "Fraud alerts & queries overwhelm staff", workflow: "AI verifies, alerts & escalates in real-time", outcome: "10× faster fraud response", roi: "75% query deflection" },
  { name: "Insurance", icon: Shield, color: "#10B981", problem: "Policy renewals lost to manual follow-up", workflow: "AI calls, explains & processes renewals", outcome: "2× renewal conversion", roi: "55% higher retention" },
  { name: "Logistics", icon: Truck, color: "#6366F1", problem: "Delivery failures and missed ETAs", workflow: "AI updates, redirects & resolves delivery issues", outcome: "95% first-attempt delivery", roi: "30% fewer failed deliveries" },
  { name: "Retail", icon: ShoppingBag, color: "#EC4899", problem: "Cart abandonment kills conversion", workflow: "AI follows up with offers & completes orders", outcome: "25% cart recovery rate", roi: "4× abandoned cart ROI" },
  { name: "Hospitality", icon: Hotel, color: "#14B8A6", problem: "Booking confirmations handled manually", workflow: "AI confirms, upsells & handles requests", outcome: "15% upsell revenue lift", roi: "40% staff time saved" },
];

const DEMO_TRANSCRIPTS: Record<string, Array<{ ai?: string; user?: string }>> = {
  "Sales & Growth": [
    { ai: "Hi! This is Voice Rabbitt calling on behalf of NovaCorp. Is this a good time to explore how we can grow your sales pipeline?" },
    { user: "Sure, go ahead." },
    { ai: "Great! We help teams qualify 3× more leads automatically. I'd love to book a 15-minute walkthrough with our specialist. Thursday 2pm or Friday 11am — which works?" },
    { user: "Thursday works!" },
    { ai: "Perfect! You're booked for Thursday 2pm. A calendar invite is on its way. Looking forward to it!" },
  ],
  "Customer Support": [
    { ai: "Thanks for calling support. I'm your AI voice agent. How can I help you today?" },
    { user: "I have an issue with my recent order." },
    { ai: "I'm pulling up your account now. I can see order #4821 — it looks like there's a shipping delay. Let me escalate this for priority resolution. Can I get your email to send an update?" },
    { user: "It's john@email.com." },
    { ai: "Done! You'll receive an update within the hour. Is there anything else I can help with?" },
  ],
  "Healthcare": [
    { ai: "Hello! This is MedCenter calling. I'm your scheduling assistant. Are you available to confirm your upcoming appointment?" },
    { user: "Yes, I'm here." },
    { ai: "Wonderful! You have an appointment with Dr. Johnson on Friday the 12th at 10am. Can I confirm that still works for you?" },
    { user: "Yes, that's fine." },
    { ai: "Confirmed! You'll receive SMS and email reminders 24 hours before. Take care!" },
  ],
  "Banking": [
    { ai: "Hello! This is your SecureBank AI assistant calling about recent activity on your account. Is this a secure time to talk?" },
    { user: "Yes, go ahead." },
    { ai: "We detected an unusual transaction of $1,240 from a new location. Can you confirm the last 4 digits of your card to verify?" },
    { user: "It's 4829." },
    { ai: "Thank you. I've flagged that transaction for review and temporarily secured your card. A specialist will call within 30 minutes." },
  ],
  "Insurance": [
    { ai: "Hi there! I'm calling from InsureRight about your policy renewal coming up in 30 days. Do you have a couple of minutes?" },
    { user: "Sure." },
    { ai: "Great! Your current plan is $89/month. We have a comparable plan for $74/month with better coverage. Want me to email you a comparison?" },
    { user: "Yes please!" },
    { ai: "Done! Check your inbox for the comparison document. You can upgrade directly from the link or call us anytime." },
  ],
  "Logistics": [
    { ai: "Hello! This is QuickShip calling about your delivery scheduled for today between 2–4pm. Are you available to receive it?" },
    { user: "Yes, I'm home." },
    { ai: "Excellent! The driver is about 20 minutes away. You'll receive a live tracking link via SMS shortly. Is the address still 42 Park Lane?" },
    { user: "Yes, that's correct." },
    { ai: "Perfect! Your package will arrive around 2:30pm. Have a great day!" },
  ],
  "Retail": [
    { ai: "Hi! This is StyleHub calling. You left some amazing items in your cart — the Apex sneakers in size 10. Still interested?" },
    { user: "Oh yes, I forgot!" },
    { ai: "Great news! We have a 15% discount code for you today only. Your total drops from $105 to $89 with free shipping. Want me to hold the stock for you?" },
    { user: "Yes, apply the discount!" },
    { ai: "Done! Your cart is reserved for 2 hours. Complete checkout from the link I just sent to your email. Enjoy!" },
  ],
  "Hospitality": [
    { ai: "Good evening! This is Grand Hotel calling to confirm your reservation for this Friday. Is everything still on?" },
    { user: "Yes, looking forward to it!" },
    { ai: "Wonderful! You're in the Deluxe Suite — check-in at 3pm. Would you like early check-in or any room preferences we can note?" },
    { user: "Early check-in would be great." },
    { ai: "I've requested early check-in for 12pm and noted a preference for a high floor. Looking forward to welcoming you!" },
  ],
};

const FEATURES = [
  { icon: Brain, title: "Voice Intelligence", desc: "Natural, low-latency conversation engine", benefit: "Sounds human, not robotic" },
  { icon: Zap, title: "Automation", desc: "Workflow builder for follow-ups, booking, handoffs", benefit: "Runs without manual intervention" },
  { icon: BarChart2, title: "Analytics", desc: "Call analytics, sentiment, lead funnel", benefit: "See what's converting and what isn't" },
  { icon: Clock, title: "Deployment", desc: "Go live in minutes, no code required", benefit: "Faster time to value" },
  { icon: Shield, title: "Security", desc: "Enterprise-grade encryption and access control", benefit: "Safe for regulated industries" },
  { icon: Code, title: "Developer APIs", desc: "Full API + webhook access", benefit: "Build custom workflows on top" },
  { icon: Database, title: "Integrations", desc: "Native CRM and calendar sync", benefit: "Fits your existing stack" },
];

const STEPS = [
  { num: "01", title: "Design Agent", desc: "Define persona, script, and goals" },
  { num: "02", title: "Train Knowledge", desc: "Upload docs, FAQs, and CRM context" },
  { num: "03", title: "Go Live", desc: "Deploy across phone, web, or app in minutes" },
  { num: "04", title: "Monitor", desc: "Track every call in real time" },
  { num: "05", title: "Optimize", desc: "Agent improves continuously from live conversations" },
];

const TRUST_BADGES = [
  { icon: Shield, label: "Enterprise-Grade Encryption" },
  { icon: Users, label: "Role-Based Access Control" },
  { icon: Activity, label: "Uptime SLA" },
  { icon: Globe, label: "Global Infrastructure" },
  { icon: Code, label: "Open API" },
  { icon: Wifi, label: "Webhooks" },
];

const COMPARISON = [
  { feature: "Availability", vr: "24/7", cc: "Business hours", hr: "Business hours", cb: "24/7" },
  { feature: "Cost at scale", vr: "Low, predictable", cc: "High, per-agent", hr: "High, per-hire", cb: "Low" },
  { feature: "Call handling", vr: "Voice, human-like", cc: "Voice", hr: "Voice", cb: "Text only" },
  { feature: "CRM sync", vr: "Native, real-time", cc: "Manual", hr: "Manual", cb: "Limited" },
  { feature: "Consistency", vr: "Consistent every call", cc: "Varies by agent", hr: "Varies by hire", cb: "High" },
  { feature: "Setup time", vr: "Minutes", cc: "Weeks", hr: "Weeks", cb: "Minutes" },
];

const FAQS = [
  { q: "What is Voice Rabbitt and how does it work?", a: "Voice Rabbitt is an AI voice agent platform that deploys human-like voice agents to answer calls, qualify leads, book appointments, and sync every conversation to your CRM — live in minutes, no code required." },
  { q: "How is Voice Rabbitt different from a call center or IVR?", a: "Unlike a scripted IVR, Voice Rabbitt's voice agent holds natural, human-like conversations, understands context, and adapts in real time — closer to a trained employee than a phone tree." },
  { q: "Which industries is the AI voice agent built for?", a: "Voice Rabbitt is used across sales and growth, customer support, healthcare, banking, insurance, logistics, retail, and hospitality — each with tailored workflows for that industry." },
  { q: "Can I use Voice Rabbitt as an AI voice agent for customer service specifically?", a: "Yes. Voice Rabbitt is widely deployed as an AI voice agent for customer service — handling inbound support, FAQs, escalations, and follow-ups around the clock." },
  { q: "Can I try it before I commit to anything?", a: "Yes. Voice Rabbitt offers a free 1-minute live workflow demo directly on the site — you can see the platform in action before committing to anything." },
  { q: "How long does it take to deploy an AI voice agent?", a: "Most teams design, train, and go live with their first voice agent within minutes to a few hours — no engineering resources required." },
  { q: "Is Voice Rabbitt secure enough for regulated industries like healthcare and banking?", a: "Voice Rabbitt's AI voice platform is built with enterprise-grade encryption and access controls in mind for regulated use cases. Contact us for specific certification details." },
  { q: "Does Voice Rabbitt integrate with my existing CRM and calendar?", a: "Voice Rabbitt supports native CRM and calendar sync alongside open APIs and webhooks for custom setups. Contact us for the full list of confirmed integration partners." },
  { q: "How does Voice Rabbitt compare to hiring a human receptionist or call center?", a: "Voice Rabbitt costs a fraction of a per-agent or per-hire model, runs 24/7 without shift gaps, and stays consistent across every call — while your human team stays free for conversations that truly need a human touch." },
  { q: "What happens after I request a demo?", a: "You'll see a live, personalized walkthrough of a Voice Rabbitt AI voice agent handling real conversation flows for your industry, followed by a tailored plan to get started — no pressure, no long-term lock-in required." },
];

const ANALYTICS_DATA = [
  { name: "Mon", calls: 120, resolved: 98 },
  { name: "Tue", calls: 145, resolved: 130 },
  { name: "Wed", calls: 160, resolved: 148 },
  { name: "Thu", calls: 135, resolved: 122 },
  { name: "Fri", calls: 180, resolved: 165 },
  { name: "Sat", calls: 90, resolved: 85 },
  { name: "Sun", calls: 70, resolved: 68 },
];

const ROW1_LOGOS = ["Shopify", "WiX", "YES BANK", "Myntra", "Blackberrys", "Payoneer", "Pepsi", "Target"];
const ROW2_LOGOS = ["Pinterest", "Woodland", "McCafe", "Lenovo", "HSBC", "Shopify", "WiX", "YES BANK"];

function BrandLogo({ name }: { name: string }) {
  if (name === "Lenovo") {
    return (
      <svg viewBox="0 0 100 30" width="85" height="26" className="block">
        <rect width="100" height="30" rx="3" fill="#E2231A" />
        <text x="50" y="21" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="15" fill="#FFF" textAnchor="middle" letterSpacing="-0.5">lenovo</text>
      </svg>
    );
  }
  if (name === "HSBC") {
    return (
      <svg viewBox="0 0 120 30" width="110" height="26" className="block">
        <polygon points="2,15 12,5 12,25" fill="#DB0011" />
        <polygon points="30,15 20,5 20,25" fill="#DB0011" />
        <polygon points="12,5 20,5 16,12.5" fill="#DB0011" />
        <polygon points="12,25 20,25 16,17.5" fill="#DB0011" />
        <text x="38" y="22" fontFamily="'Times New Roman', Times, serif" fontWeight="bold" fontSize="21" fill="#000000" letterSpacing="0.5">HSBC</text>
      </svg>
    );
  }
  if (name === "Shopify") {
    return (
      <svg viewBox="0 0 120 30" width="115" height="26" className="block">
        <path d="M12,9 C12,5 17,5 17,9" stroke="#95BF47" strokeWidth="2" fill="none" />
        <path d="M8,9 L21,7 L24,25 L5,25 Z" fill="#95BF47" />
        <path d="M12,12 Q15.5,12 15.5,14 Q15.5,16 12,17.5 Q9.5,18.5 9.5,20.5 Q9.5,22.5 13.5,22.5" stroke="#FFF" strokeWidth="1.8" fill="none" strokeLinecap="round" />
        <text x="30" y="21" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="bold" fontSize="18" fill="#000" letterSpacing="-0.5">shopify</text>
      </svg>
    );
  }
  if (name === "WiX") {
    return (
      <svg viewBox="0 0 70 30" width="65" height="26" className="block">
        <text x="2" y="23" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="26" fill="#000" letterSpacing="-1">WiX</text>
      </svg>
    );
  }
  if (name === "YES BANK") {
    return (
      <svg viewBox="0 0 110 30" width="100" height="26" className="block">
        <rect x="2" y="2" width="72" height="26" rx="2" fill="#005A9C" />
        <text x="38" y="14" fontFamily="sans-serif" fontWeight="bold" fontSize="9" fill="#FFFFFF" textAnchor="middle">YES</text>
        <rect x="2" y="16" width="72" height="12" rx="1" fill="#003566" />
        <text x="38" y="24" fontFamily="sans-serif" fontWeight="bold" fontSize="7" fill="#FFFFFF" textAnchor="middle">BANK</text>
        <line x1="12" y1="26" x2="36" y2="4" stroke="#EE1C25" strokeWidth="3" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "Myntra") {
    return (
      <svg viewBox="0 0 40 30" width="36" height="26" className="block">
        <path d="M4,25 L4,5 L11,5 L17,14 L11,25 Z" fill="#E71C58" />
        <path d="M30,25 L30,5 L23,5 L17,14 L23,25 Z" fill="#F26822" />
        <path d="M11,5 L17,14 L23,5 Z" fill="#9C27B0" opacity="0.85" />
      </svg>
    );
  }
  if (name === "Blackberrys") {
    return (
      <svg viewBox="0 0 140 30" width="130" height="26" className="block">
        <path d="M12,5 C10,8 6,7 3,10 C7,10 10,12 12,15 C14,12 17,10 21,10 C18,7 14,8 12,5" fill="#1a1a1a" />
        <path d="M12,15 L9,18 L12,21 L15,18 Z" fill="#1a1a1a" />
        <text x="27" y="20" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="11" fill="#1a1a1a" letterSpacing="0.8">BLACKBERRYS</text>
      </svg>
    );
  }
  if (name === "Payoneer") {
    return (
      <svg viewBox="0 0 115 30" width="110" height="26" className="block">
        <circle cx="14" cy="15" r="9" fill="#FF4800" />
        <circle cx="14" cy="15" r="5" fill="#FFFFFF" />
        <circle cx="16" cy="13" r="2.5" fill="#FF4800" />
        <text x="28" y="21" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="bold" fontSize="17" fill="#1a1a1a" letterSpacing="-0.5">Payoneer</text>
      </svg>
    );
  }
  if (name === "Pepsi") {
    return (
      <svg viewBox="0 0 95 30" width="90" height="26" className="block">
        <g transform="translate(0, 3)">
          <path d="M12,0 A12,12 0 0,1 24,12 C18,12 14,8 8,10 C4,11 1,12 0,12 A12,12 0 0,1 12,0 Z" fill="#E31B23" />
          <path d="M0,12 A12,12 0 0,0 12,24 A12,12 0 0,0 24,12 C20,14 16,15 12,14 C6,12 4,9 0,12 Z" fill="#004B93" />
        </g>
        <text x="28" y="20" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="16" fill="#004B93" fontStyle="italic">PEPSI</text>
      </svg>
    );
  }
  if (name === "Target") {
    return (
      <svg viewBox="0 0 100 30" width="95" height="26" className="block">
        <circle cx="15" cy="15" r="12" fill="#E81726" />
        <circle cx="15" cy="15" r="8" fill="#f8fafc" />
        <circle cx="15" cy="15" r="4" fill="#E81726" />
        <text x="34" y="19" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="11" fill="#E81726" letterSpacing="0.2">TARGET</text>
      </svg>
    );
  }
  if (name === "Pinterest") {
    return (
      <svg viewBox="0 0 115 30" width="110" height="26" className="block">
        <circle cx="15" cy="15" r="11" fill="#BD081C" />
        <path d="M15,5 C10.5,5 7.5,7.7 7.5,12.2 C7.5,14 8.4,15.8 10.2,16.7 C10.2,16.7 10.2,16.7 10.2,16.7 C10.2,16.7 10.2,15.8 10.2,15.8 C10.2,14.9 10.2,14.9 10.2,14 C9.7,13.5 9.3,12.6 9.3,11.7 C9.3,8.6 11.5,6.4 14.6,6.4 C17.3,6.4 19.1,8.1 19.1,10.4 C19.1,13.1 17.8,15.3 15.6,15.3 C14.7,15.3 13.8,14.4 14.3,13 C14.7,11.7 15.6,10 15.6,8.6 C15.6,7.7 14.7,6.8 13.8,6.8 C12.5,6.8 11.6,8.1 11.6,9.9 C11.6,10.8 12.1,11.7 12.5,12.2 L11.2,17.5 C10.8,19.7 11.2,21.9 11.2,21.9 C11.2,21.9 11.7,21.9 12.1,20.5 C12.1,20.1 13.4,14.9 13.4,14.9 C13.9,15.8 14.8,16.2 15.7,16.2 C18.4,16.2 21.1,13.5 21.1,10.4 C21.1,7.3 18.4,5 14.9,5" fill="#FFF" />
        <text x="32" y="21" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="bold" fontSize="16" fill="#BD081C" letterSpacing="-0.5">Pinterest</text>
      </svg>
    );
  }
  if (name === "Woodland") {
    return (
      <svg viewBox="0 0 120 30" width="115" height="26" className="block">
        <rect width="120" height="30" rx="3" fill="#005A36" />
        <g transform="translate(4, 2)">
          <path d="M12,2 L4,10 L9,10 L9,16 L15,16 L15,10 L20,10 Z" fill="#FFF" />
          <line x1="12" y1="16" x2="12" y2="21" stroke="#FFF" strokeWidth="2.5" />
        </g>
        <text x="30" y="19" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="900" fontSize="11" fill="#FFF" letterSpacing="0.8">WOODLAND</text>
      </svg>
    );
  }
  if (name === "McCafe") {
    return (
      <svg viewBox="0 0 95 30" width="90" height="26" className="block">
        <rect width="95" height="30" rx="3" fill="#000" />
        <text x="47" y="20" fontFamily="Georgia, serif" fontStyle="italic" fontWeight="bold" fontSize="14" fill="#FFBC0D" textAnchor="middle">McCafe</text>
      </svg>
    );
  }
  return null;
}


// ─── HOOKS ────────────────────────────────────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView] as const;
}

// ─── SHARED COMPONENTS ────────────────────────────────────────────────────────
function Label({ children }: { children: string }) {
  return (
    <span className="inline-flex items-center px-3 py-1 rounded-full text-[11px] font-bold tracking-widest uppercase border border-[#dcecff] text-[#061735] bg-[#f8fbff]">
      {children}
    </span>
  );
}

function PrimaryBtn({ children, href, onClick, className = "" }: {
  children: React.ReactNode; href?: string; onClick?: () => void; className?: string;
}) {
  const cls = `inline-flex items-center gap-2 px-6 py-3 rounded-full gradient-btn text-white font-bold text-sm ${className}`;
  if (href) {
    const isAnchor = href.startsWith("#");
    return (
      <a href={href} target={isAnchor ? undefined : "_blank"} rel={isAnchor ? undefined : "noopener noreferrer"} className={cls}>
        {children}
      </a>
    );
  }
  return <button onClick={onClick} className={cls}>{children}</button>;
}

function OutlineBtn({ children, href, onClick, className = "" }: {
  children: React.ReactNode; href?: string; onClick?: () => void; className?: string;
}) {
  const cls = `inline-flex items-center gap-2 px-6 py-3 rounded-full border-2 border-[#1a1a1a] text-[#1a1a1a] font-bold text-sm outline-btn bg-transparent ${className}`;
  if (href) {
    const isAnchor = href.startsWith("#");
    return (
      <a href={href} target={isAnchor ? undefined : "_blank"} rel={isAnchor ? undefined : "noopener noreferrer"} className={cls}>
        {children}
      </a>
    );
  }
  return <button onClick={onClick} className={cls}>{children}</button>;
}

function CTAStrip({ onBook, eyebrow = "Next Step", title = "Ready to put an AI Voice Agent on your front line?", primary = "Book a Meeting", secondary = "Book a Meeting" }: { onBook: () => void; eyebrow?: string; title?: string; primary?: string; secondary?: string }) {
  return (
    <div className="py-10 px-6 bg-[#f7fbff] border-y border-[#dcecff]">
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-5 text-center md:text-left">
        <div>
          <p className="text-[#1e51d9] text-[11px] font-extrabold tracking-[0.22em] uppercase mb-2">{eyebrow}</p>
          <p className="text-[#0e061d] font-extrabold text-xl">{title}</p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <PrimaryBtn onClick={onBook}>
            <Calendar size={15} /> {primary}
          </PrimaryBtn>
          <OutlineBtn onClick={onBook}>
            {secondary} <ArrowRight size={15} />
          </OutlineBtn>
        </div>
      </div>
    </div>
  );
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar({ onBook }: { onBook: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  return (
    <nav className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${scrolled ? "bg-white/95 backdrop-blur-lg shadow-sm border-b border-[#dcecff]" : "bg-white/80 backdrop-blur-md"}`}>
      <div className="max-w-7xl mx-auto px-8 flex items-center justify-between h-[72px]">
        <a href="#top" className="flex items-center gap-2.5">
          <ImageWithFallback src={logoImg} alt="Voice Rabbitt AI Logo" className="w-8 h-8 object-contain" />
          <span className="font-extrabold text-base text-[#0e061d] tracking-tight">
            <span className="gradient-text">Voice</span> Rabbitt AI
          </span>
        </a>
        <div className="hidden md:flex items-center gap-7">
          {(["Features", "Industries", "Pricing", "Resources"] as const).map(l => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-[#061735] hover:text-[#0e061d] transition-colors text-sm font-medium">
              {l}
            </a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <PrimaryBtn onClick={onBook} className="px-4 py-2 text-xs">
            Book a Meeting
          </PrimaryBtn>
        </div>
      </div>
    </nav>
  );
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function HeroSection({ onBook }: { onBook: () => void }) {
  const [lineIdx, setLineIdx] = useState(0);
  const [display, setDisplay] = useState("");
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const line = HERO_TRANSCRIPT[lineIdx % HERO_TRANSCRIPT.length];
    const text = line.text;
    let i = 0;
    setDisplay("");
    setTyping(true);
    const iv = setInterval(() => {
      if (i < text.length) { setDisplay(text.slice(0, i + 1)); i++; }
      else { setTyping(false); clearInterval(iv); setTimeout(() => setLineIdx(n => n + 1), 1800); }
    }, 38);
    return () => clearInterval(iv);
  }, [lineIdx]);

  const shownLines = HERO_TRANSCRIPT.slice(0, lineIdx % HERO_TRANSCRIPT.length);
  const currentLine = HERO_TRANSCRIPT[lineIdx % HERO_TRANSCRIPT.length];
    const words = ["Never", "Miss", "Another", "Customer", "Conversation."];

  return (
    <section id="top" className="min-h-screen bg-white pt-20 pb-0 relative overflow-hidden">
      {/* Background orb */}
      <div className="absolute -top-20 right-0 w-[700px] h-[700px] rounded-full pointer-events-none opacity-15"
        style={{ background: "transparent", filter: "blur(90px)" }} />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full pointer-events-none opacity-10"
        style={{ background: "transparent", filter: "blur(70px)" }} />

      <div className="max-w-7xl mx-auto px-6 pt-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-140px)]">
          {/* LEFT */}
          <div>
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <Label>AI Voice Agent Platform</Label>
            </motion.div>

            <h1 className="text-4xl lg:text-5xl font-extrabold text-[#0e061d] leading-[1.12] mt-5 mb-4">
              {words.map((w, i) => (
                <motion.span key={w} className="inline-block mr-2"
                  initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + i * 0.08, duration: 0.5 }}>
                  {w}
                </motion.span>
              ))}
            </h1>

            <motion.h2 className="text-2xl lg:text-3xl font-bold mb-5 leading-snug"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.75 }}>
              <span className="gradient-text">The AI Voice Agent That Answers, Qualifies & Converts</span>
              <span className="text-[#0e061d]"> — 24/7.</span>
            </motion.h2>

            <motion.p className="text-[#061735] text-base leading-relaxed mb-6 max-w-lg"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.85 }}>
              Voice Rabbitt is the <strong>AI voice agent platform</strong> built for teams who{"can't"} afford to miss a call.
              Deploy a human-like <strong>AI Voice Agent</strong> across sales, support, healthcare, banking, insurance,
              logistics, retail, and hospitality — answering instantly, qualifying leads, booking appointments, and
              syncing every conversation to your CRM.
            </motion.p>

            <motion.ul className="space-y-2.5 mb-7"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.95 }}>
              {[
                "Deploy an AI voice agent for customer service in minutes — no engineering needed",
                "Qualify leads and book appointments automatically, 24/7",
                "Try a free 1-minute live demo before you commit",
              ].map(item => (
                <li key={item} className="flex items-start gap-2.5 text-[#061735] text-sm">
                  <CheckCircle size={16} className="text-[#0162ff] mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </motion.ul>

            <motion.div className="flex flex-wrap gap-3 mb-7"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.05 }}>
              <PrimaryBtn onClick={onBook}>
                Book a Meeting <ArrowRight size={15} />
              </PrimaryBtn>
              <OutlineBtn href="#pricing">Get Pricing</OutlineBtn>
            </motion.div>

            <motion.div className="flex flex-wrap items-center gap-3 text-xs text-[#52617a]"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15 }}>
              <span className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => <Star key={i} size={11} className="text-amber-400 fill-amber-400" />)}
                <span className="ml-1">Trusted by businesses worldwide</span>
              </span>

              <span>· Deploy in Minutes</span>
            </motion.div>
          </div>

          {/* RIGHT — Laptop + Phone */}
          <div className="flex items-center justify-center relative" style={{ minHeight: 520 }}>
            <motion.div className="relative w-full flex items-end justify-center"
              initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.75, ease: "easeOut" }}>

              {/* ── LAPTOP ── */}
              <div className="relative" style={{ width: 480 }}>
                {/* Lid (screen) */}
                <div className="relative rounded-t-[14px] rounded-b-[4px] overflow-hidden shadow-[0_24px_60px_rgba(0,0,0,0.28)]"
                  style={{ background: "#1c1c1e", padding: "10px 10px 6px", border: "1.5px solid #3a3a3c" }}>
                  {/* Camera dot */}
                  <div className="absolute top-3 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#3a3a3c] z-10" />

                  {/* Screen bezel */}
                  <div className="rounded-[8px] overflow-hidden" style={{ background: "#000", aspectRatio: "16/10" }}>
                    {/* Dashboard UI */}
                    <div className="w-full h-full flex flex-col" style={{ background: "#060e21" }}>
                      {/* Top bar */}
                      <div className="flex items-center justify-between px-4 py-2 border-b border-white/10">
                        <div className="flex items-center gap-2">
                          <ImageWithFallback src={logoImg} alt="Voice Rabbitt" className="w-4 h-4 object-contain" />
                          <span className="text-white text-[9px] font-bold">Voice Rabbitt Dashboard</span>
                        </div>
                        <div className="flex items-center gap-3">
                          {["Overview", "Calls", "Analytics", "CRM"].map(t => (
                            <span key={t} className={`text-[8px] font-medium ${t === "Overview" ? "text-[#93C5FD]" : "text-white/40"}`}>{t}</span>
                          ))}
                          <div className="flex items-center gap-1">
                            <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-emerald-400 text-[8px] font-semibold">Live</span>
                          </div>
                        </div>
                      </div>

                      {/* Stat row */}
                      <div className="grid grid-cols-4 gap-px bg-white/5 border-b border-white/10 flex-shrink-0">
                        {[{ l: "Calls Today", v: "1,247", up: "+18%" }, { l: "Resolved", v: "94%", up: "+4%" }, { l: "Avg Handle", v: "2:34", up: "-12s" }, { l: "Satisfaction", v: "4.9★", up: "+0.2" }].map(s => (
                          <div key={s.l} className="bg-white/[0.03]px-3 py-2">
                            <p className="text-white/40 text-[7px] uppercase tracking-wider">{s.l}</p>
                            <p className="text-white font-extrabold text-[11px]">{s.v}</p>
                            <p className="text-emerald-400 text-[7px] font-semibold">{s.up}</p>
                          </div>
                        ))}
                      </div>

                      {/* Main area */}
                      <div className="flex flex-1 overflow-hidden">
                        {/* Chart area */}
                        <div className="flex-1 p-3">
                          <p className="text-white/50 text-[8px] font-semibold mb-2 uppercase tracking-wider">Call Volume — This Week</p>
                          {/* Mini chart bars */}
                          <div className="flex items-end gap-1 h-20">
                            {[65, 80, 90, 72, 100, 58, 45].map((h, i) => (
                              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                                <div className="w-full rounded-t-sm"
                                  style={{ height: `${h}%`, background: i === 4 ? "#89c9ff" : "rgba(59,110,232,0.35)" }} />
                                <span className="text-white/30 text-[6px]">{["M","T","W","T","F","S","S"][i]}</span>
                              </div>
                            ))}
                          </div>
                          {/* Recent calls */}
                          <div className="mt-3 space-y-1">
                            {[
                              { name: "Sales — Inbound", st: "Qualified", c: "#10B981" },
                              { name: "Support Query", st: "Resolved", c: "#0162ff" },
                              { name: "Outbound Follow-up", st: "Booked", c: "#1e51d9" },
                            ].map((r, i) => (
                              <div key={i} className="flex items-center justify-between bg-white/5 rounded px-2 py-1">
                                <div className="flex items-center gap-1.5">
                                  <div className="w-1.5 h-1.5 rounded-full" style={{ background: r.c }} />
                                  <span className="text-white/70 text-[8px]">{r.name}</span>
                                </div>
                                <span className="text-[7px] font-bold px-1.5 py-0.5 rounded-full" style={{ background: `${r.c}22`, color: r.c }}>{r.st}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Right panel */}
                        <div className="w-24 border-l border-white/10 p-2 flex flex-col gap-2">
                          <p className="text-white/40 text-[7px] uppercase tracking-wider font-semibold">Live Queue</p>
                          {[{ n: "John D.", s: "Qualifying", c: "#F59E0B" }, { n: "Sarah K.", s: "Support", c: "#0162ff" }, { n: "Mike R.", s: "Booking", c: "#10B981" }].map((a, i) => (
                            <div key={i} className="bg-white/5 rounded p-1.5">
                              <div className="flex items-center gap-1 mb-0.5">
                                <div className="w-4 h-4 rounded-full flex items-center justify-center text-[6px] font-bold text-white"
                                  style={{ background: a.c }}>{a.n[0]}</div>
                                <span className="text-white/80 text-[7px] font-semibold truncate">{a.n}</span>
                              </div>
                              <span className="text-[6px] font-semibold px-1 py-0.5 rounded-full" style={{ background: `${a.c}22`, color: a.c }}>{a.s}</span>
                            </div>
                          ))}
                          {/* Waveform mini */}
                          <div className="mt-auto">
                            <p className="text-white/40 text-[7px] mb-1 uppercase tracking-wider">Active Call</p>
                            <div className="flex items-center gap-px h-6">
                              {WAVE_H.slice(0, 12).map((h, i) => (
                                <div key={i} className="w-px rounded-full wave-bar"
                                  style={{ height: `${h * 0.55}px`, background: "#89c9ff", animationDelay: `${i * 0.06}s` }} />
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hinge */}
                <div className="h-[3px] rounded-none mx-0" style={{ background: "#2a2a2c" }} />

                {/* Base / keyboard */}
                <div className="relative rounded-b-[14px] shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
                  style={{ background: "#1c1c1e", height: 26, border: "1.5px solid #3a3a3c", borderTop: "none" }}>
                  {/* Trackpad */}
                  <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-[4px]"
                    style={{ width: 70, height: 14, background: "#232325", border: "1px solid #3a3a3c" }} />
                  {/* Keyboard rows */}
                  <div className="absolute top-1.5 left-4 right-4 flex gap-px opacity-30">
                    {[...Array(14)].map((_, i) => (
                      <div key={i} className="flex-1 h-1 rounded-[1px]" style={{ background: "#555" }} />
                    ))}
                  </div>
                </div>

                {/* Laptop shadow */}
                <div className="absolute -bottom-4 left-4 right-4 h-6 rounded-full opacity-30"
                  style={{ background: "radial-gradient(ellipse, rgba(0,0,0,0.5) 0%, transparent 70%)", filter: "blur(8px)" }} />
              </div>

              {/* ── PHONE (overlapping, front-right) ── */}
              <motion.div
                className="absolute z-20 float-y"
                style={{ right: -36, bottom: 20 }}
                initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.9, duration: 0.65 }}>
                {/* Phone outer shell */}
                <div className="relative rounded-[32px] shadow-[0_20px_60px_rgba(59,110,232,0.35),0_4px_20px_rgba(0,0,0,0.4)]"
                  style={{ width: 130, height: 260, background: "#1c1c1e", border: "2.5px solid #3a3a3c", padding: "6px 5px 5px" }}>
                  {/* Side buttons */}
                  <div className="absolute -right-[3px] top-14 w-[3px] h-8 rounded-r-full" style={{ background: "#3a3a3c" }} />
                  <div className="absolute -left-[3px] top-12 w-[3px] h-5 rounded-l-full" style={{ background: "#3a3a3c" }} />
                  <div className="absolute -left-[3px] top-20 w-[3px] h-5 rounded-l-full" style={{ background: "#3a3a3c" }} />

                  {/* Dynamic Island */}
                  <div className="absolute top-2 left-1/2 -translate-x-1/2 rounded-full z-10 flex items-center justify-center gap-1"
                    style={{ width: 44, height: 10, background: "#000" }}>
                    <div className="w-1.5 h-1.5 rounded-full bg-[#1a1a1a]" />
                  </div>

                  {/* Screen */}
                  <div className="w-full h-full rounded-[26px] overflow-hidden flex flex-col"
                    style={{ background: "#060e21" }}>
                    {/* App header */}
                    <div className="pt-4 px-3 pb-2">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1">
                          <ImageWithFallback src={logoImg} alt="VR" className="w-4 h-4 object-contain" />
                          <span className="text-white/70 text-[8px] font-bold">Voice Rabbitt</span>
                        </div>
                        <div className="flex items-center gap-0.5">
                          <div className="w-1 h-1 rounded-full bg-emerald-400 animate-pulse" />
                          <span className="text-emerald-400 text-[7px] font-bold">Live</span>
                        </div>
                      </div>

                      {/* Caller info */}
                      <div className="text-center mb-2">
                        <div className="w-8 h-8 rounded-full mx-auto mb-1 flex items-center justify-center text-xs font-bold text-white"
                          style={{ background: "#1a1a1a" }}>JD</div>
                        <p className="text-white text-[9px] font-bold">John Doe</p>
                        <p className="text-white/50 text-[7px]">+91 98765 43210</p>
                      </div>

                      {/* Waveform */}
                      <div className="flex items-center justify-center gap-px h-7 mb-2">
                        {WAVE_H.slice(0, 16).map((h, i) => (
                          <div key={i} className="rounded-full wave-bar"
                            style={{
                              width: "3px",
                              height: `${h * 0.65}px`,
                              background: "#89c9ff",
                              animationDelay: `${i * 0.05}s`,
                              animationDuration: `${0.7 + (i % 3) * 0.2}s`,
                            }} />
                        ))}
                      </div>

                      {/* Live transcript snippet */}
                      <div className="bg-white/10 rounded-xl p-2 min-h-[52px]">
                        <p className="text-[7px] leading-relaxed text-[#93C5FD] mb-0.5">
                          <span className="font-bold">AI: </span>
                          {display.slice(0, 60)}{display.length > 0 && typing && (
                            <span className="inline-block w-0.5 h-2.5 bg-white/60 ml-px align-middle" style={{ animation: "cursor 0.7s infinite" }} />
                          )}
                        </p>
                      </div>
                    </div>

                    {/* Call stats */}
                    <div className="px-3 grid grid-cols-2 gap-1">
                      {[{ l: "Score", v: "94" }, { l: "Timer", v: "01:47" }].map(s => (
                        <div key={s.l} className="bg-white/5 rounded-lg p-1.5 border border-white/10">
                          <p className="text-white/40 text-[7px]">{s.l}</p>
                          <p className="text-white font-bold text-[10px]">{s.v}</p>
                        </div>
                      ))}
                    </div>

                    {/* End call button */}
                    <div className="flex justify-center mt-auto pb-4">
                      <div className="w-9 h-9 rounded-full bg-red-500/80 flex items-center justify-center shadow-lg">
                        <Phone size={14} className="text-white" style={{ transform: "rotate(135deg)" }} />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Phone shadow */}
                <div className="absolute -bottom-3 left-2 right-2 h-4 rounded-full opacity-40"
                  style={{ background: "transparent", filter: "blur(6px)" }} />
              </motion.div>

              {/* Floating cards */}
              <motion.div className="absolute -top-6 left-2 float-y bg-white rounded-2xl px-3 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.09)] border border-[#dcecff]"
                style={{ minWidth: 148 }}
                initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-emerald-100 flex items-center justify-center flex-shrink-0">
                    <Check size={13} className="text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-[9px] text-[#52617a] uppercase tracking-wider">Lead Qualified</p>
                    <p className="text-[#0e061d] text-xs font-bold">High Intent ⭐</p>
                  </div>
                </div>
              </motion.div>

              <motion.div className="absolute top-1/3 -left-4 float-y bg-white rounded-2xl px-3 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.09)] border border-[#dcecff]"
                style={{ minWidth: 150, animationDelay: "1.3s" }}
                initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.2 }}>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Database size={13} className="text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[9px] text-[#52617a] uppercase tracking-wider">CRM Synced</p>
                    <p className="text-[#0e061d] text-xs font-bold">Salesforce ✓</p>
                  </div>
                </div>
              </motion.div>

              <motion.div className="absolute -bottom-6 left-16 float-y bg-white rounded-2xl px-3 py-2.5 shadow-[0_8px_24px_rgba(0,0,0,0.09)] border border-[#dcecff]"
                style={{ minWidth: 158, animationDelay: "0.7s" }}
                initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.3 }}>
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-full bg-violet-100 flex items-center justify-center flex-shrink-0">
                    <Calendar size={13} className="text-violet-600" />
                  </div>
                  <div>
                    <p className="text-[9px] text-[#52617a] uppercase tracking-wider">Appointment Booked</p>
                    <p className="text-[#0e061d] text-xs font-bold">Thu 2:00 PM ✓</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Logo Marquee Strip — 2 rows/layers */}
      <div className="mt-14 overflow-hidden" style={{ background: "#0a1628", padding: "40px 0" }}>
        <p className="text-center text-[10px] tracking-[0.22em] uppercase font-bold mb-8" style={{ color: "rgba(255,255,255,0.3)" }}>
          Trusted by growing businesses worldwide
        </p>

        {/* Row 1 — Scrolls Left */}
        <div className="relative overflow-hidden mb-4">
          <div className="marquee-track flex items-center" style={{ width: "300%", gap: "30px" }}>
            {[...ROW1_LOGOS, ...ROW1_LOGOS, ...ROW1_LOGOS].map((name, i) => (
              <div key={i} className="logo-pill">
                <BrandLogo name={name} />
              </div>
            ))}
          </div>
        </div>

        {/* Row 2 — Scrolls Right */}
        <div className="relative overflow-hidden">
          <div className="marquee-track-r flex items-center" style={{ width: "300%", gap: "30px" }}>
            {[...ROW2_LOGOS, ...ROW2_LOGOS, ...ROW2_LOGOS].map((name, i) => (
              <div key={i} className="logo-pill">
                <BrandLogo name={name} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── PROBLEM SECTION ──────────────────────────────────────────────────────────
function ProblemSection() {
  const [ref, inView] = useInView();
  const [counts, setCounts] = useState([0, 0, 0, 0]);
  const targets = [62, 247, 3, 70];

  useEffect(() => {
    if (!inView) return;
    const dur = 2200;
    const start = Date.now();
    const tick = () => {
      const p = Math.min((Date.now() - start) / dur, 1);
      const ease = 1 - Math.pow(1 - p, 3);
      setCounts(targets.map(t => Math.round(t * ease)));
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }, [inView]);

  const stats = [
    { v: counts[0], pre: "", suf: "%", label: "Calls unanswered during peak hours", icon: Phone, color: "#EF4444" },
    { v: counts[1], pre: "$", suf: "", label: "Average revenue lost per missed call", icon: TrendingUp, color: "#F59E0B" },
    { v: counts[2], pre: "", suf: "×", label: "Slower response than teams using an AI voice agent", icon: Clock, color: "#0162ff" },
    { v: counts[3], pre: "", suf: "%", label: "Higher support costs without automation", icon: BarChart2, color: "#1e51d9" },
  ];

  return (
    <section className="py-24 bg-[#f8fbff]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div ref={ref}>
            <Label>The Cost of Missed Calls</Label>
            <h2 className="text-4xl font-extrabold text-[#0e061d] mt-5 mb-4 leading-tight">
              Every Missed Conversation<br />Is Lost Revenue.
            </h2>
            <p className="text-[#061735] leading-relaxed mb-8 max-w-md">
              Businesses spend thousands generating leads, only to lose them because calls go unanswered, follow-ups are delayed, or support teams get overwhelmed. Without a <strong>voice agent</strong> covering the gaps, every missed call is an opportunity handed straight to your competitor.
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {["Customer Calls", "Nobody Answers", "Customer Leaves", "Competitor Wins"].map((s, i, arr) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`px-3 py-1.5 rounded-full text-xs font-bold ${i === arr.length - 1 ? "bg-red-100 text-red-700" : "bg-[#f7fbff] text-[#0162ff]"}`}>
                    {s}
                  </div>
                  {i < arr.length - 1 && <ArrowRight size={13} className="text-[#52617a]" />}
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {stats.map((s, i) => (
              <motion.div key={s.label}
                className="bg-white rounded-2xl p-6 shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-[#dcecff] card-hover"
                initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.12, duration: 0.5 }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-4" style={{ background: `${s.color}18` }}>
                  <s.icon size={19} style={{ color: s.color }} />
                </div>
                <div className="text-4xl font-extrabold text-[#0e061d] mb-1 tabular-nums">
                  {s.pre}{s.v}{s.suf}
                </div>
                <p className="text-[#061735] text-xs leading-snug">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── MEET AGENT SECTION ───────────────────────────────────────────────────────
function MeetAgentSection() {
  const [ref, inView] = useInView();

  const orbitItems = [
    { label: "Natural Conversation", icon: MessageSquare, angle: 0 },
    { label: "CRM Sync", icon: Database, angle: 60 },
    { label: "Appointment Booking", icon: Calendar, angle: 120 },
    { label: "Lead Qualification", icon: Target, angle: 180 },
    { label: "Analytics", icon: BarChart2, angle: 240 },
    { label: "24/7 Available", icon: Clock, angle: 300 },
  ];

  return (
    <section className="py-24 bg-white" id="features">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div ref={ref}>
            <Label>Meet Your AI Voice Agent</Label>
            <h2 className="text-4xl font-extrabold text-[#0e061d] mt-5 mb-4 leading-tight">
              The <span className="gradient-text">Voice Agent</span><br />That Never Sleeps.
            </h2>
            <p className="text-[#061735] leading-relaxed mb-6 max-w-md">
              Voice Rabbitt behaves like your best-performing team member. As a full <strong>AI voice agent platform</strong>, it answers every call, remembers every customer, qualifies every lead, books appointments, follows your workflows, and keeps improving with every conversation.
            </p>
            <ul className="space-y-3 mb-8">
              {[
                "Natural, human-like conversation — not scripted IVR",
                "Multilingual, available 24/7 across every channel",
                "Learns and improves from every call automatically",
              ].map(item => (
                <li key={item} className="flex items-start gap-2.5 text-[#061735] text-sm">
                  <CheckCircle size={16} className="text-[#0162ff] mt-0.5 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* RIGHT — Mascot + Orbits */}
          <div className="flex items-center justify-center relative" style={{ height: 460 }}>
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-80 h-80 rounded-full opacity-15"
                style={{ background: "transparent", filter: "blur(50px)" }} />
            </div>

            {/* Orbit rings */}
            <div className="absolute w-[320px] h-[320px] rounded-full border border-dashed border-[#dcecff]/80" />
            <div className="absolute w-[240px] h-[240px] rounded-full border border-dashed border-[#dcecff]/60" />

            {/* Spinning orbital rings (visual flair) */}
            <div className="absolute w-[320px] h-[320px] rounded-full spin-slow opacity-30"
              style={{ border: "1px solid", borderColor: "transparent", background: "#dcecff" }} />

            {/* Center mascot */}
            <motion.div className="absolute z-10 float-y"
              initial={{ opacity: 0, scale: 0 }} animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.25, type: "spring", stiffness: 180 }}>
              <div className="w-36 h-36 rounded-full flex items-center justify-center shadow-xl border-4 border-white relative"
                style={{ background: "#f7fbff" }}>
                <ImageWithFallback src={logoImg} alt="Voice Rabbitt AI mascot" className="w-24 h-24 object-contain" />
                {/* Pulse rings */}
                {[0, 1].map(n => (
                  <div key={n} className="absolute inset-0 rounded-full pulse-ring border-2 border-[#0162ff]/25"
                    style={{ animationDelay: `${n * 1}s` }} />
                ))}
              </div>
            </motion.div>

            {/* Orbiting cards */}
            {orbitItems.map((item, i) => {
              const rad = (item.angle * Math.PI) / 180;
              const r = 152;
              const x = Math.cos(rad) * r;
              const y = Math.sin(rad) * r;
              return (
                <motion.div key={item.label}
                  className="absolute z-20"
                  style={{ left: `calc(50% + ${x}px - 54px)`, top: `calc(50% + ${y}px - 20px)` }}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.3 + i * 0.08, type: "spring" }}>
                  <div className="bg-white rounded-xl px-3 py-2 shadow-[0_4px_16px_rgba(0,0,0,0.08)] border border-[#dcecff] flex items-center gap-1.5 whitespace-nowrap">
                    <div className="w-5 h-5 rounded-md flex items-center justify-center flex-shrink-0"
                      style={{ background: "#1a1a1a" }}>
                      <item.icon size={11} className="text-white" />
                    </div>
                    <span className="text-[#0e061d] text-[10px] font-bold">{item.label}</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── LIVE DEMO SECTION ────────────────────────────────────────────────────────
function LiveDemoSection() {
  const [ref, inView] = useInView();
  const [activeTab, setActiveTab] = useState("Sales & Growth");
  const [msgIdx, setMsgIdx] = useState(0);
  const [display, setDisplay] = useState("");
  const [typing, setTyping] = useState(false);

  const tabs = Object.keys(DEMO_TRANSCRIPTS);

  useEffect(() => { setMsgIdx(0); setDisplay(""); }, [activeTab]);

  useEffect(() => {
    const msgs = DEMO_TRANSCRIPTS[activeTab];
    if (msgIdx >= msgs.length) return;
    const msg = msgs[msgIdx];
    const text = msg.ai || msg.user || "";
    let i = 0;
    setDisplay("");
    setTyping(true);
    const iv = setInterval(() => {
      if (i < text.length) { setDisplay(text.slice(0, i + 1)); i++; }
      else { setTyping(false); clearInterval(iv); setTimeout(() => setMsgIdx(n => n + 1), 2200); }
    }, 32);
    return () => clearInterval(iv);
  }, [msgIdx, activeTab]);

  const msgs = DEMO_TRANSCRIPTS[activeTab];
  const shownMsgs = msgs.slice(0, msgIdx);
  const currentMsg = msgs[msgIdx];

  return (
    <section className="py-24 bg-[#f8fbff]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div ref={ref}>
            <Label>Live Demo</Label>
            <h2 className="text-4xl font-extrabold text-[#0e061d] mt-5 mb-4 leading-tight">
              Watch Your <span className="gradient-text">AI Voice Agent</span><br />Handle Real Conversations.
            </h2>
            <p className="text-[#061735] leading-relaxed mb-7 max-w-md">
              See Voice Rabbitt's <strong>AI voice agent software</strong> in action across industries. Pick a tab and watch the agent adapt its tone, script, and workflow instantly.
            </p>
            <div className="flex flex-wrap gap-2">
              {tabs.map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${activeTab === tab ? "text-white shadow-md" : "bg-white border border-[#dcecff] text-[#061735] hover:border-[#0162ff] hover:text-[#0162ff]"}`}
                  style={activeTab === tab ? { background: "#1a1a1a" } : {}}>
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Phone Demo */}
          <motion.div className="flex justify-center lg:justify-start"
            animate={inView ? { opacity: 1 } : { opacity: 0 }}>
            <div className="w-[280px] rounded-[36px] border-[5px] border-[#1a1a2e] bg-[#0e061d] shadow-2xl overflow-hidden">
              <div className="flex flex-col min-h-[500px]" style={{ background: "#060e21" }}>
                <div className="px-4 py-3 border-b border-white/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <ImageWithFallback src={logoImg} alt="Voice Rabbitt" className="w-5 h-5 object-contain" />
                    <span className="text-white text-xs font-bold">Voice Rabbitt AI</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-emerald-400 text-[10px] font-semibold">Live</span>
                  </div>
                </div>

                <div className="flex-1 p-4 space-y-2.5 overflow-y-auto scrollbar-hide">
                  {shownMsgs.map((m, i) => {
                    const isAI = !!m.ai;
                    const text = m.ai || m.user || "";
                    return (
                      <div key={i} className={`flex ${isAI ? "justify-start" : "justify-end"}`}>
                        <div className={`max-w-[84%] rounded-2xl px-3 py-2 text-[11px] leading-relaxed ${isAI ? "bg-white/10 text-white/90 rounded-tl-none" : "text-white rounded-tr-none"}`}
                          style={!isAI ? { background: "#1a1a1a" } : {}}>
                          <span className="block text-[9px] opacity-50 mb-0.5">{isAI ? "AI Agent (Voice)" : "Customer"}</span>
                          <div>{text}</div>
                          {isAI && (
                            <div className="mt-2 flex items-center gap-1.5 opacity-60">
                              <span className="text-[8px] text-white/50">Voice response</span>
                              <div className="flex gap-0.5 items-center h-3">
                                {[3, 5, 2, 7, 4, 6, 2, 5, 3].map((h, idx) => (
                                  <div
                                    key={idx}
                                    className="w-0.5 bg-[#89c9ff] rounded-full"
                                    style={{ height: `${h}px` }}
                                  />
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {currentMsg && display && (
                    <div className={`flex ${currentMsg.ai ? "justify-start" : "justify-end"}`}>
                      <div className={`max-w-[84%] rounded-2xl px-3 py-2 text-[11px] leading-relaxed ${currentMsg.ai ? "bg-white/10 text-white/90 rounded-tl-none" : "text-white rounded-tr-none"}`}
                        style={currentMsg.user ? { background: "#1a1a1a" } : {}}>
                        <span className="block text-[9px] opacity-50 mb-0.5">{currentMsg.ai ? "AI Agent (Speaking)" : "Customer"}</span>
                        <div>
                          {display}
                          {typing && <span className="inline-block w-0.5 h-3 bg-white/60 ml-0.5 align-middle" style={{ animation: "cursor 0.7s infinite" }} />}
                        </div>
                        {currentMsg.ai && (
                          <div className="mt-2 flex items-center gap-1.5">
                            <span className="text-[8px] text-[#89c9ff] animate-pulse">Speaking:</span>
                            <div className="flex gap-0.5 items-center h-3">
                              {[...Array(12)].map((_, idx) => (
                                <motion.div
                                  key={idx}
                                  className="w-0.5 bg-[#89c9ff] rounded-full"
                                  initial={{ height: 2 }}
                                  animate={{
                                    height: typing
                                      ? [2, 3 + Math.random() * 12, 3 + Math.random() * 6, 2]
                                      : 2,
                                  }}
                                  transition={{
                                    duration: 1,
                                    repeat: Infinity,
                                    delay: idx * 0.05,
                                    ease: "easeInOut",
                                  }}
                                />
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                </div>

                <div className="px-4 py-3 border-t border-white/10 grid grid-cols-3 gap-2">
                  {[{ l: "Industry", v: activeTab.split(" ")[0] }, { l: "Response", v: "<1s" }, { l: "Accuracy", v: "98%" }].map(s => (
                    <div key={s.l} className="text-center">
                      <p className="text-white/40 text-[9px]">{s.l}</p>
                      <p className="text-white text-[11px] font-bold">{s.v}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ─── INDUSTRIES SECTION ───────────────────────────────────────────────────────
function IndustriesSection() {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <section className="py-24 bg-white" id="industries">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14" ref={ref}>
          <Label>Industries</Label>
          <h2 className="text-4xl font-extrabold text-[#0e061d] mt-5 mb-4 leading-tight">
            Built For Every Industry<br />That Answers The Phone.
          </h2>
          <p className="text-[#061735] max-w-xl mx-auto">
            Whether inbound support or outbound follow-up, Voice Rabbitt's <strong>AI voice agent for customer service</strong> adapts to your industry's language, compliance needs, and workflows out of the box.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {INDUSTRIES.map((ind, i) => (
            <motion.div key={ind.name}
              className="relative rounded-2xl p-5 border border-[#dcecff] cursor-default overflow-hidden"
              style={{ background: hovered === i ? "#f7fbff" : "white", boxShadow: hovered === i ? `0 16px 40px ${ind.color}20` : "0 4px 16px rgba(0,0,0,0.05)", transform: hovered === i ? "translateY(-4px)" : "none", transition: "all 0.25s ease" }}
              initial={{ opacity: 0, y: 28 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.07, duration: 0.5 }}
              onMouseEnter={() => setHovered(i)} onMouseLeave={() => setHovered(null)}>

              <div className={`transition-all duration-300 ${hovered === i ? "opacity-0 -translate-y-3 pointer-events-none" : "opacity-100"}`}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center mb-4" style={{ background: `${ind.color}18` }}>
                  <ind.icon size={21} style={{ color: ind.color }} />
                </div>
                <h3 className="font-extrabold text-[#0e061d] mb-1 text-base">{ind.name}</h3>
                <p className="text-[#52617a] text-xs leading-snug">{ind.problem}</p>
              </div>

              <div className={`absolute inset-0 p-5 flex flex-col justify-between transition-all duration-300 ${hovered === i ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"}`}>
                <div>
                  <p className="text-[9px] uppercase tracking-wider font-bold mb-1" style={{ color: ind.color }}>AI Workflow</p>
                  <p className="text-[#0e061d] text-xs font-semibold mb-3 leading-snug">{ind.workflow}</p>
                  <p className="text-[9px] uppercase tracking-wider font-bold mb-1" style={{ color: ind.color }}>Business Outcome</p>
                  <p className="text-[#0e061d] text-xs font-bold">{ind.outcome}</p>
                </div>
                <div className="bg-white rounded-xl px-3 py-2 text-center mt-3 shadow-sm">
                  <p className="text-xs font-extrabold" style={{ color: ind.color }}>Expected ROI: {ind.roi}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── CAPABILITIES SECTION ─────────────────────────────────────────────────────
function CapabilitiesSection() {
  const [ref, inView] = useInView();
  const [active, setActive] = useState(0);

  return (
    <section className="py-24 bg-[#f8fbff]" id="platform">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div ref={ref}>
            <Label>Platform</Label>
            <h2 className="text-4xl font-extrabold text-[#0e061d] mt-5 mb-4 leading-tight">
              Everything You Need To Run<br /><span className="gradient-text">AI Voice Operations.</span>
            </h2>
            <p className="text-[#061735] leading-relaxed mb-8 max-w-md">
              Voice Rabbitt is more than a voice agent — it's a complete <strong>AI voice agent software</strong> stack covering intelligence, automation, analytics, deployment, and security in one platform.
            </p>

            <div className="space-y-1.5">
              {FEATURES.map((f, i) => (
                <motion.div key={f.title}
                  className={`flex items-start gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-200 ${active === i ? "bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-[#dcecff]" : "hover:bg-white/60"}`}
                  onClick={() => setActive(i)}
                  initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: i * 0.07 }}>
                  <div className={`w-9 h-9 rounded-xl flex-shrink-0 flex items-center justify-center transition-all duration-200 ${active === i ? "shadow-md" : "bg-[#f7fbff]"}`}
                    style={active === i ? { background: "#1a1a1a" } : {}}>
                    <f.icon size={17} className={active === i ? "text-white" : "text-[#0162ff]"} />
                  </div>
                  <div className="flex-1">
                    <p className="font-bold text-[#0e061d] text-sm">{f.title}</p>
                    <p className="text-[#061735] text-xs">{f.desc}</p>
                    {active === i && (
                      <p className="text-[#0162ff] text-xs font-semibold mt-1">→ {f.benefit}</p>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Dashboard */}
          <div className="lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-[#dcecff] overflow-hidden">
              <div className="px-5 py-3 border-b border-[#dcecff] flex items-center justify-between bg-[#f8fbff]">
                <div className="flex items-center gap-1.5">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[11px] text-[#52617a] font-semibold">Voice Rabbitt — Analytics Dashboard</span>
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-[10px] text-emerald-600 font-semibold">Live</span>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-px bg-[#dcecff] border-b border-[#dcecff]">
                {[{ l: "Calls Today", v: "1,247" }, { l: "Resolved", v: "94%" }, { l: "Avg Handle", v: "2:34" }, { l: "Satisfaction", v: "4.9★" }].map(s => (
                  <div key={s.l} className="bg-white py-3 text-center">
                    <p className="text-[9px] text-[#52617a] mb-0.5 uppercase tracking-wider">{s.l}</p>
                    <p className="text-[#0e061d] font-extrabold text-sm">{s.v}</p>
                  </div>
                ))}
              </div>

              <div className="p-4">
                <p className="text-xs font-bold text-[#0e061d] mb-3">Call Volume — This Week</p>
                <ResponsiveContainer width="100%" height={140}>
                  <AreaChart data={ANALYTICS_DATA}>
                    <defs>
                      
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#dcecff" />
                    <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#52617a" }} axisLine={false} tickLine={false} />
                    <YAxis tick={{ fontSize: 9, fill: "#52617a" }} axisLine={false} tickLine={false} width={28} />
                    <Tooltip contentStyle={{ fontSize: 11, borderRadius: 10, border: "1px solid #dcecff", boxShadow: "0 4px 16px rgba(0,0,0,0.06)" }} />
                    <Area type="monotone" dataKey="calls" name="Total Calls" stroke="#0162ff" strokeWidth={2} fill="#f7fbff" />
                    <Area type="monotone" dataKey="resolved" name="Resolved" stroke="#1e51d9" strokeWidth={2} fill="#f7fbff" strokeDasharray="4 2" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              <div className="px-4 pb-4">
                <p className="text-xs font-bold text-[#0e061d] mb-2">Recent Conversations</p>
                <div className="space-y-2">
                  {[
                    { name: "Inbound — Sales Qualification", status: "Lead Qualified", time: "2m ago", color: "#10B981" },
                    { name: "Inbound — Support Query", status: "Resolved", time: "5m ago", color: "#0162ff" },
                    { name: "Outbound — Follow-up Call", status: "Appointment Booked", time: "12m ago", color: "#1e51d9" },
                  ].map((r, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-[#dcecff] last:border-0">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full bg-[#f7fbff] flex items-center justify-center">
                          <Phone size={11} className="text-[#0162ff]" />
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold text-[#0e061d]">{r.name}</p>
                          <p className="text-[9px] text-[#52617a]">{r.time}</p>
                        </div>
                      </div>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ background: `${r.color}18`, color: r.color }}>
                        {r.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── HOW IT WORKS ─────────────────────────────────────────────────────────────
function HowItWorksSection() {
  const [ref, inView] = useInView();
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let s = 0;
    const iv = setInterval(() => { s = (s + 1) % STEPS.length; setActiveStep(s); }, 1800);
    return () => clearInterval(iv);
  }, [inView]);

  return (
    <section className="py-24 bg-white" id="how-it-works">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div ref={ref}>
            <Label>How It Works</Label>
            <h2 className="text-4xl font-extrabold text-[#0e061d] mt-5 mb-4 leading-tight">
              Deploy Your <span className="gradient-text">AI Voice Agent</span><br />In Minutes, Not Months.
            </h2>
            <p className="text-[#061735] leading-relaxed mb-10 max-w-md">
              Getting a production-ready <strong>best AI voice agent</strong> live doesn't need a dev team or a six-week rollout. Go from setup to live calls in one sitting.
            </p>

            <div className="relative">
              <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-[#dcecff]">
                <motion.div className="w-full rounded-full"
                  style={{ background: "#1a1a1a" }}
                  animate={{ height: inView ? `${((activeStep + 1) / STEPS.length) * 100}%` : "0%" }}
                  transition={{ duration: 0.55 }} />
              </div>

              <div className="space-y-7">
                {STEPS.map((step, i) => (
                  <motion.div key={step.num} className="flex items-start gap-5"
                    initial={{ opacity: 0, x: -20 }} animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: i * 0.12 }}>
                    <div className={`w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center text-sm font-extrabold relative z-10 transition-all duration-400 ${i <= activeStep ? "shadow-md text-white" : "bg-[#f8fbff] border-2 border-[#dcecff] text-[#52617a]"}`}
                      style={i <= activeStep ? { background: "#1a1a1a" } : {}}>
                      {i < activeStep ? <Check size={15} /> : step.num}
                    </div>
                    <div className="pt-2">
                      <h3 className={`font-extrabold text-base mb-0.5 transition-colors ${i <= activeStep ? "text-[#0e061d]" : "text-[#89c9ff]"}`}>{step.title}</h3>
                      <p className={`text-sm transition-colors ${i <= activeStep ? "text-[#061735]" : "text-[#89c9ff]"}`}>{step.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          <div>
            <div className="bg-[#f8fbff] rounded-3xl p-6 border border-[#dcecff] space-y-3">
              {STEPS.map((step, i) => (
                <div key={step.num}
                  className="rounded-2xl p-4 border transition-all duration-500"
                  style={{
                    background: i === activeStep ? "white" : "rgba(255,255,255,0.5)",
                    border: i === activeStep ? "1px solid rgba(59,110,232,0.3)" : "1px solid transparent",
                    boxShadow: i === activeStep ? "0 8px 24px rgba(0,0,0,0.06)" : "none",
                    transform: i === activeStep ? "scale(1)" : "scale(0.97)",
                    opacity: i === activeStep ? 1 : 0.55,
                  }}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold flex-shrink-0 transition-all duration-300"
                      style={i === activeStep ? { background: "#1a1a1a", color: "white" } : { background: "#dcecff", color: "#52617a" }}>
                      {step.num}
                    </div>
                    <div className="flex-1">
                      <p className="font-bold text-[#0e061d] text-sm">{step.title}</p>
                      <p className="text-[#52617a] text-xs">{step.desc}</p>
                    </div>
                    {i < activeStep && <Check size={15} className="text-emerald-500 flex-shrink-0" />}
                    {i === activeStep && (
                      <div className="w-4 h-4 rounded-full border-2 border-[#0162ff] border-t-transparent animate-spin flex-shrink-0" />
                    )}
                  </div>
                </div>
              ))}

              <div className="mt-2 rounded-2xl p-4 text-center border border-[#0162ff]/20"
                style={{ background: "#f7fbff" }}>
                <p className="text-[#061735] text-xs mt-0.5">No engineering needed · Live in minutes</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── TRUST SECTION ────────────────────────────────────────────────────────────
function TrustSection() {
  const [ref, inView] = useInView();

  return (
    <section className="py-24 bg-[#f8fbff]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div ref={ref}>
            <Label>Enterprise Trust</Label>
            <h2 className="text-4xl font-extrabold text-[#0e061d] mt-5 mb-4 leading-tight">
              Built For Teams That<br />{"Can't"} Afford To Miss A Call.
            </h2>
            <p className="text-[#061735] leading-relaxed mb-7 max-w-md">
              From startups to enterprise, Voice Rabbitt's <strong>AI voice platform</strong> is built on infrastructure that meets real compliance and uptime requirements. This{"isn't"} a demo-only tool — it's an <strong>AI voice agent for business</strong> ready to sit in front of real customer conversations.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {TRUST_BADGES.map((b, i) => (
                <motion.div key={b.label}
                  className="flex items-center gap-3 bg-white rounded-xl p-3.5 shadow-[0_4px_12px_rgba(0,0,0,0.05)] border border-[#dcecff]"
                  initial={{ opacity: 0, y: 15 }} animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: i * 0.09 }}>
                  <div className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "#1a1a1a" }}>
                    <b.icon size={15} className="text-white" />
                  </div>
                  <span className="text-[#0e061d] text-xs font-bold">{b.label}</span>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <div className="bg-white rounded-2xl shadow-[0_8px_24px_rgba(0,0,0,0.06)] border border-[#dcecff] overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#dcecff]">
                      <th className="text-left px-4 py-3.5 text-[#52617a] text-[11px] font-semibold">Feature</th>
                      <th className="px-3 py-3.5 text-center text-[11px] font-extrabold text-white"
                        style={{ background: "#1a1a1a" }}>
                        Voice Rabbitt
                      </th>
                      <th className="px-3 py-3.5 text-center text-[#52617a] text-[11px] font-medium">Call Center</th>
                      <th className="px-3 py-3.5 text-center text-[#52617a] text-[11px] font-medium">Receptionist</th>
                      <th className="px-3 py-3.5 text-center text-[#52617a] text-[11px] font-medium">Chatbot</th>
                    </tr>
                  </thead>
                  <tbody>
                    {COMPARISON.map((row, i) => (
                      <motion.tr key={row.feature}
                        className="border-b border-[#dcecff] last:border-0"
                        initial={{ opacity: 0 }} animate={inView ? { opacity: 1 } : {}}
                        transition={{ delay: i * 0.08 }}>
                        <td className="px-4 py-3 text-[#061735] text-xs font-semibold">{row.feature}</td>
                        <td className="px-3 py-3 text-center bg-[#f7fbff]/60">
                          <span className="text-[#0162ff] text-xs font-extrabold">{row.vr}</span>
                        </td>
                        <td className="px-3 py-3 text-center text-[#52617a] text-xs">{row.cc}</td>
                        <td className="px-3 py-3 text-center text-[#52617a] text-xs">{row.hr}</td>
                        <td className="px-3 py-3 text-center text-[#52617a] text-xs">{row.cb}</td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


// ─── PRICING SECTION ─────────────────────────────────────────────────────────
function PricingSection({ onBook }: { onBook: () => void }) {
  const plans = [
    { name: "Starter", price: "$49", note: "for lean teams validating voice automation", minutes: "500 voice minutes / month", cta: "Start With Starter", features: ["1 AI Voice Agent", "Inbound calls", "Basic call summaries", "Email support", "10 free minutes on signup"] },
    { name: "Growth", price: "$149", note: "for sales and support teams scaling calls", minutes: "2,500 voice minutes / month", cta: "Choose Growth Plan", popular: true, features: ["3 AI Voice Agents", "Inbound + outbound campaigns", "CRM and calendar sync", "Lead qualification workflows", "Call recordings and analytics", "Priority onboarding"] },
    { name: "Enterprise", price: "Custom", note: "for regulated teams and high-volume operations", minutes: "Custom minutes, SLAs and routing", cta: "Request Enterprise Pricing", features: ["Unlimited agent workflows", "Dedicated success manager", "Advanced security review", "API and webhook support", "Custom compliance needs", "Volume-based pricing"] },
  ];

  return (
    <section className="py-24 bg-white" id="pricing">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-12">
          <Label>Pricing</Label>
          <h2 className="text-4xl font-extrabold text-[#0e061d] mt-5 mb-4 leading-tight">
            Pricing For AI Voice Agent Software That Scales With Real Calls.
          </h2>
          <p className="text-[#061735] leading-relaxed">
            Pick a plan for your current call volume, then upgrade as Voice Rabbitt proves ROI. Every plan includes a live AI Voicebot demo path, transparent monthly minutes, and a Book a Meeting option for guided setup.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-5">
          {plans.map(plan => (
            <div key={plan.name} className={`rounded-3xl border p-6 bg-white relative ${plan.popular ? "border-[#0162ff] shadow-[0_18px_50px_rgba(1,98,255,0.12)]" : "border-[#dcecff] shadow-[0_8px_24px_rgba(6,23,53,0.05)]"}`}>
              {plan.popular && <div className="absolute -top-3 left-6 bg-[#0162ff] text-white text-[10px] font-extrabold tracking-widest uppercase px-3 py-1 rounded-full">Most chosen</div>}
              <h3 className="text-2xl font-extrabold text-[#0e061d]">{plan.name}</h3>
              <p className="text-sm text-[#061735]/75 mt-1 min-h-[40px]">{plan.note}</p>
              <div className="mt-6 flex items-end gap-2">
                <span className="text-5xl font-extrabold text-[#060e21]">{plan.price}</span>
                {plan.price !== "Custom" && <span className="text-[#061735]/60 text-sm mb-2">/ month</span>}
              </div>
              <p className="mt-3 rounded-2xl bg-[#f7fbff] border border-[#dcecff] px-4 py-3 text-sm font-bold text-[#1e51d9]">{plan.minutes}</p>
              <ul className="mt-6 space-y-3">
                {plan.features.map(feature => (
                  <li key={feature} className="flex gap-2.5 text-sm text-[#061735]">
                    <CheckCircle size={16} className="text-[#0162ff] mt-0.5 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <PrimaryBtn onClick={onBook} className="w-full justify-center mt-7">
                {plan.cta} <ArrowRight size={15} />
              </PrimaryBtn>
            </div>
          ))}
        </div>

        <div className="mt-8 rounded-3xl border border-[#dcecff] bg-[#f7fbff] p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <h3 className="font-extrabold text-[#0e061d]">Need exact pricing for high call volume?</h3>
            <p className="text-sm text-[#061735]/75 mt-1">Book a meeting and we’ll map your expected minutes, integrations, and support coverage.</p>
          </div>
          <OutlineBtn onClick={onBook}><Calendar size={15} /> Book Pricing Call</OutlineBtn>
        </div>
      </div>
    </section>
  );
}

// ─── FAQ SECTION ──────────────────────────────────────────────────────────────
function FAQSection({ onBook }: { onBook: () => void }) {
  const [ref, inView] = useInView();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section className="py-24 bg-white" id="faq">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14" ref={ref}>
          <Label>FAQs</Label>
          <h2 className="text-4xl font-extrabold text-[#0e061d] mt-5 mb-3 leading-tight">
            Everything You Need To Know About<br />Voice Rabbitt's <span className="gradient-text">AI Voice Agent</span>
          </h2>
          <p className="text-[#061735]">
            Answers to the most common questions from teams evaluating an <strong>AI voice agent platform</strong> for the first time.
          </p>
        </div>

        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <motion.div key={i}
              className="bg-[#f8fbff] rounded-2xl border border-[#dcecff] overflow-hidden"
              initial={{ opacity: 0, y: 14 }} animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.04 }}>
              <button
                className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                onClick={() => setOpen(open === i ? null : i)}>
                <span className="font-bold text-[#0e061d] text-sm leading-snug">{faq.q}</span>
                <ChevronDown size={17} className={`text-[#52617a] flex-shrink-0 transition-transform duration-250 ${open === i ? "rotate-180" : ""}`} />
              </button>
              {open === i && (
                <div className="px-5 pb-5">
                  <p className="text-[#061735] text-sm leading-relaxed">{faq.a}</p>
                </div>
              )}
            </motion.div>
          ))}
        </div>

        {/* Final CTA */}
        <div className="mt-20 relative rounded-3xl overflow-hidden text-center py-16 px-8"
          style={{ background: "#f7fbff" }}>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full pointer-events-none opacity-25"
            style={{ background: "transparent", filter: "blur(55px)" }} />

          <div className="relative z-10">
            <Label>Get Started Today</Label>
            <h2 className="text-4xl font-extrabold text-[#0e061d] mt-5 mb-4 leading-tight">
              Ready To Let Your <span className="gradient-text">AI Voice Agent</span><br />Answer Every Call?
            </h2>
            <p className="text-[#061735] mb-8 max-w-md mx-auto">
              Start today by booking a meeting and see how Voice Rabbitt's <strong>best AI voice agents</strong> turn every conversation into business growth.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <PrimaryBtn onClick={onBook}>
                Book a Meeting <ArrowRight size={15} />
              </PrimaryBtn>
              <OutlineBtn href="#pricing">Get Pricing</OutlineBtn>
              <button onClick={onBook}
                className="text-[#0162ff] text-sm font-bold hover:underline underline-offset-2">
                Send Details →
              </button>
            </div>
            <p className="text-[#52617a] text-xs mt-6">Deploy in Minutes</p>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── LEAD FORM MODAL ──────────────────────────────────────────────────────────
// ─── LEAD FORM MODAL ──────────────────────────────────────────────────────────
function LeadFormModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", email: "", website: "", phone: "", findUs: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (typeof window !== "undefined" && (window as any).gtag) {
      (window as any).gtag("event", "conversion", { send_to: "AW-18286197914/2i4GCNiDn8gcEJr5xI9E" });
    }
    setSubmitted(true);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-[#eaf5ff]/80 backdrop-blur-md"
      onClick={onClose}>
      <motion.div
        className="relative w-full max-w-xl overflow-hidden rounded-[28px] border border-[#d7eaff] bg-white shadow-[0_25px_70px_rgba(6,23,53,0.15)]"
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: "spring", stiffness: 260, damping: 24 }}
        onClick={e => e.stopPropagation()}>
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_18%_0%,rgba(137,201,255,0.2),transparent_34%),radial-gradient(circle_at_100%_100%,rgba(1,98,255,0.06),transparent_30%)]" />
        <button onClick={onClose}
          className="absolute top-5 right-5 z-10 w-9 h-9 rounded-full bg-white/80 border border-[#dcecff] flex items-center justify-center text-[#52617a] hover:text-[#0e061d] hover:bg-[#f7fbff] transition-all"
          aria-label="Close form">
          <X size={18} />
        </button>

        <div className="relative p-6 sm:p-8">
          {submitted ? (
            <div className="text-center py-12">
              <div className="w-14 h-14 rounded-full bg-[#e8f4ff] flex items-center justify-center mx-auto mb-4 border border-[#bfe0ff]">
                <Check size={24} className="text-[#0162ff]" />
              </div>
              <h3 className="text-2xl font-extrabold text-[#0e061d] mb-2">Request received</h3>
              <p className="text-[#061735] text-sm">Our team will contact you shortly to book your meeting.</p>
            </div>
          ) : (
            <>
              <div className="mb-6 pr-10">
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#0e061d] leading-tight">Book your free AI voice agent meeting</h3>
                <p className="text-[#52617a] text-sm mt-2 max-w-xl leading-relaxed">
                  Share your details and we will schedule a focused walkthrough for your business use case.
                </p>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-x-5 gap-y-4">
                  <div>
                    <label className="text-[10px] font-extrabold text-[#52617a] tracking-[0.2em] uppercase block mb-1.5">
                      Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      value={form.name}
                      onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                      placeholder="Full name"
                      className="w-full h-12 px-5 rounded-2xl border border-[#c9dff8] bg-[#fbfdff] text-[#0e061d] text-base focus:outline-none focus:border-[#0162ff] focus:ring-4 focus:ring-[#0162ff]/10 transition-all placeholder:text-[#7b879a]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-extrabold text-[#52617a] tracking-[0.2em] uppercase block mb-1.5">
                      Company <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      type="text"
                      value={form.company}
                      onChange={e => setForm(f => ({ ...f, company: e.target.value }))}
                      placeholder="Company name"
                      className="w-full h-12 px-5 rounded-2xl border border-[#c9dff8] bg-[#fbfdff] text-[#0e061d] text-base focus:outline-none focus:border-[#0162ff] focus:ring-4 focus:ring-[#0162ff]/10 transition-all placeholder:text-[#7b879a]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-extrabold text-[#52617a] tracking-[0.2em] uppercase block mb-1.5">
                      Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      type="email"
                      value={form.email}
                      onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                      placeholder="Work email"
                      className="w-full h-12 px-5 rounded-2xl border border-[#c9dff8] bg-[#fbfdff] text-[#0e061d] text-base focus:outline-none focus:border-[#0162ff] focus:ring-4 focus:ring-[#0162ff]/10 transition-all placeholder:text-[#7b879a]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-extrabold text-[#52617a] tracking-[0.2em] uppercase block mb-1.5">
                      Website <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      type="url"
                      value={form.website}
                      onChange={e => setForm(f => ({ ...f, website: e.target.value }))}
                      placeholder="https://yourcompany.com"
                      className="w-full h-12 px-5 rounded-2xl border border-[#c9dff8] bg-[#fbfdff] text-[#0e061d] text-base focus:outline-none focus:border-[#0162ff] focus:ring-4 focus:ring-[#0162ff]/10 transition-all placeholder:text-[#7b879a]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-extrabold text-[#52617a] tracking-[0.2em] uppercase block mb-1.5">
                      Phone <span className="text-red-500">*</span>
                    </label>
                    <input
                      required
                      type="tel"
                      value={form.phone}
                      onChange={e => setForm(f => ({ ...f, phone: e.target.value }))}
                      placeholder="Phone number"
                      className="w-full h-12 px-5 rounded-2xl border border-[#c9dff8] bg-[#fbfdff] text-[#0e061d] text-base focus:outline-none focus:border-[#0162ff] focus:ring-4 focus:ring-[#0162ff]/10 transition-all placeholder:text-[#7b879a]"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-extrabold text-[#52617a] tracking-[0.2em] uppercase block mb-1.5">
                      How Did You Find Us <span className="text-red-500">*</span>
                    </label>
                    <div className="relative">
                      <select
                        required
                        value={form.findUs}
                        onChange={e => setForm(f => ({ ...f, findUs: e.target.value }))}
                        className={`w-full h-12 px-5 pr-10 rounded-2xl border border-[#c9dff8] bg-[#fbfdff] text-base appearance-none focus:outline-none focus:border-[#0162ff] focus:ring-4 focus:ring-[#0162ff]/10 transition-all cursor-pointer ${form.findUs === "" ? "text-[#7b879a]" : "text-[#0e061d]"}`}
                      >
                        <option value="" disabled hidden className="text-[#7b879a]">Select an option</option>
                        <option value="Google" className="text-[#0e061d]">Google</option>
                        <option value="LinkedIn" className="text-[#0e061d]">LinkedIn</option>
                        <option value="YouTube" className="text-[#0e061d]">YouTube</option>
                        <option value="Webinar / Event" className="text-[#0e061d]">Webinar / Event</option>
                        <option value="Partner / Referral" className="text-[#0e061d]">Partner / Referral</option>
                        <option value="Newsletter" className="text-[#0e061d]">Newsletter</option>
                        <option value="Other" className="text-[#0e061d]">Other</option>
                      </select>
                      <div className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[#52617a]">
                        <ChevronDown size={18} />
                      </div>
                    </div>
                  </div>
                </div>

                <button type="submit"
                  className="w-full h-12 rounded-full font-extrabold text-base gradient-btn text-white mt-6">
                  Send →
                </button>

                <p className="text-center text-xs text-[#52617a] leading-relaxed mt-4">
                  We will only use your details to schedule your Voice Rabbitt meeting.
                </p>
              </form>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
}

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function App() {
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    // Inject styles
    const styleEl = document.createElement("style");
    styleEl.textContent = INJECTED_CSS;
    document.head.appendChild(styleEl);

    // Google Tag Manager
    const gtmScript = document.createElement("script");
    gtmScript.textContent = `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','GTM-TPNWNKLV');`;
    document.head.insertBefore(gtmScript, document.head.firstChild);

    // Google Ads
    const gadsEl = document.createElement("script");
    gadsEl.async = true;
    gadsEl.src = "https://www.googletagmanager.com/gtag/js?id=AW-18286197914";
    document.head.appendChild(gadsEl);

    const gadsConfig = document.createElement("script");
    gadsConfig.textContent = `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','AW-18286197914');`;
    document.head.appendChild(gadsConfig);

    // GTM noscript
    const ns = document.createElement("noscript");
    ns.innerHTML = '<iframe src="https://www.googletagmanager.com/ns.html?id=GTM-TPNWNKLV" height="0" width="0" style="display:none;visibility:hidden"></iframe>';
    if (document.body.firstChild) {
      document.body.insertBefore(ns, document.body.firstChild);
    } else {
      document.body.appendChild(ns);
    }

    return () => {
      if (styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
    };
  }, []);

  const openModal = () => setModalOpen(true);
  const closeModal = () => setModalOpen(false);

  return (
    <div className="bg-white text-foreground min-h-screen overflow-x-hidden">
      <Navbar onBook={openModal} />

      <HeroSection onBook={openModal} />
      <CTAStrip onBook={openModal} eyebrow="Hero Offer" title="Hear a live AI Voice Agent before you talk to sales." primary="Book a Meeting" secondary="Book Now" />

      <ProblemSection />
      <CTAStrip onBook={openModal} eyebrow="Missed Call Fix" title="Calculate what unanswered calls are costing your team this month." primary="Book ROI Review" secondary="Book Now" />

      <MeetAgentSection />
      <CTAStrip onBook={openModal} eyebrow="Agent Setup" title="Design your first Voice agent script with our team." primary="Book Agent Setup" secondary="Book Now" />

      <LiveDemoSection />
      <CTAStrip onBook={openModal} eyebrow="Live Workflow" title="Want this exact AI Voicebot flow for your business?" primary="Book Workflow Demo" secondary="Book Now" />

      <IndustriesSection />
      <CTAStrip onBook={openModal} eyebrow="Industry Fit" title="Get a vertical-specific AI voice agent for business plan." primary="Book Industry Call" secondary="Book Now" />

      <CapabilitiesSection />
      <CTAStrip onBook={openModal} eyebrow="Platform Tour" title="Review integrations, analytics, and handoffs with a specialist." primary="Book Platform Tour" secondary="Book Now" />

      <HowItWorksSection />
      <CTAStrip onBook={openModal} eyebrow="Go Live" title="Launch your AI voice agent for customer service in days, not months." primary="Book Launch Plan" secondary="Book Now" />

      <TrustSection />
      <CTAStrip onBook={openModal} eyebrow="Security Review" title="See how Voice Rabbitt compares before you replace manual calling." primary="Book Security Call" secondary="Book Now" />

      <PricingSection onBook={openModal} />
      <CTAStrip onBook={openModal} eyebrow="Pricing" title="Want a precise quote for your expected call volume?" primary="Book Pricing Call" secondary="Book Now" />

      <FAQSection onBook={openModal} />

      <LeadFormModal open={modalOpen} onClose={closeModal} />
    </div>
  );
}
