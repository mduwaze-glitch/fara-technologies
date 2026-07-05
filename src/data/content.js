import {
  Globe, ShoppingCart, Target, Search, TrendingUp, MousePointerClick, Wrench,
  Bot, Workflow, Code2, Building2, MessageSquare, Users, Lightbulb,
  Server, Cloud, Shield, GitBranch, BarChart3, Rocket
} from 'lucide-react'

export const navLinks = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#process' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const stats = [
  { value: 200, suffix: '+', label: 'Projects Delivered' },
  { value: 15, suffix: '+', label: 'Industries Served' },
  { value: 98, suffix: '%', label: 'Client Retention' },
  { value: 50, suffix: '+', label: 'Team Members' },
]

export const expertiseServices = [
  { icon: Lightbulb, title: 'Branding' },
  { icon: Globe, title: 'Web Development' },
  { icon: Workflow, title: 'Process Automation' },
  { icon: Bot, title: 'Artificial Intelligence' },
  { icon: Building2, title: 'Enterprise IT Solutions' },
  { icon: Target, title: 'Digital Strategy' },
]

export const webServices = [
  { icon: Globe, title: 'Business Websites', description: 'Globally-ready business websites built for growth' },
  { icon: ShoppingCart, title: 'E-Commerce Stores', description: 'Full shopping-store builds ready to sell' },
  { icon: Target, title: 'Landing Pages', description: 'High-conversion funnels with strong CTAs' },
  { icon: Search, title: 'SEO Optimization', description: 'Organic growth and search visibility' },
  { icon: TrendingUp, title: 'Google & Meta Ads', description: 'Paid social + search ad management' },
  { icon: MousePointerClick, title: 'CRO', description: 'User-flow and conversion-rate optimization' },
  { icon: Wrench, title: 'Website Maintenance', description: 'Ongoing support and upkeep' },
]

export const webPricing = [
  { service: 'Website Development', price: '₹37,500' },
  { service: 'Ecommerce Solutions', price: '₹67,500' },
  { service: 'SEO Optimization', price: '₹22,500' },
  { service: 'Ads Management', price: '₹30,000' },
]

export const automationServices = [
  { icon: Bot, title: 'AI Accounting Systems', description: 'Reduce errors, close books faster' },
  { icon: Workflow, title: 'Workflow Automation', description: 'Automate repetitive tasks, optimize resources' },
  { icon: Code2, title: 'Custom Software', description: 'Scalable, proprietary business solutions' },
  { icon: Building2, title: 'ERP Solutions', description: 'Integrated 360° operations view' },
  { icon: MessageSquare, title: 'AI Chatbots', description: '24/7 instant customer support & lead qualification' },
  { icon: Users, title: 'CRM Systems', description: 'Stronger relationships, better sales performance' },
  { icon: Lightbulb, title: 'IT Consulting', description: 'Expert guidance for digital transformation' },
]

export const automationPricing = [
  {
    service: 'AI Systems',
    features: 'Custom ML models, predictive analytics, NLP, data integration, real-time insights, scalable architecture, security compliance',
    timeline: '4–6 months',
    price: 'Contact for Quote',
  },
  {
    service: 'ERP Solutions',
    features: 'Module customization, cloud deployment, finance mgmt, supply chain, HR & payroll, inventory control, workflow automation, reporting dashboards',
    timeline: '3–5 months',
    price: '₹41,250',
  },
  {
    service: 'CRM Platforms',
    features: 'Lead management, sales forecasting, segmentation, email automation, mobile access, integrations, analytics, training',
    timeline: '2–4 months',
    price: '₹36,750',
  },
  {
    service: 'Chatbot Integration',
    features: 'AI conversational agents, 24/7 support, multi-channel deployment, sentiment analysis, seamless handover, multilingual',
    timeline: '1–3 months',
    price: '₹12,750',
  },
]

export const enterpriseServices = [
  { icon: Server, title: 'IT Infrastructure' },
  { icon: Cloud, title: 'Cloud Migration' },
  { icon: Shield, title: 'Cybersecurity Audits' },
  { icon: GitBranch, title: 'System Integration' },
  { icon: BarChart3, title: 'BI Dashboards' },
  { icon: Rocket, title: 'Startup Tech Advisory' },
]

export const enterprisePricing = [
  {
    plan: 'Infrastructure',
    features: 'Server mgmt, network support, monitoring, data center services, fully managed options, high availability',
    price: '₹11,999/mo',
  },
  {
    plan: 'Cloud',
    features: 'Assessment, lift & shift, cost optimization, multi-cloud mgmt, servers, DevOps automation',
    price: '₹16,499/mo',
  },
  {
    plan: 'Cybersecurity',
    features: 'Endpoint protection, firewall, SOC services, log analysis, compliance mgmt, incident response',
    price: '₹11,999/mo',
  },
  {
    plan: 'Business Intelligence',
    features: 'Reporting, dashboards, advanced analytics, predictive modeling, data mining, full BI ecosystem integration',
    price: '₹14,249/mo',
  },
]

export const processSteps = [
  {
    step: '01',
    title: 'Discovery & UX',
    description: 'User research, journey mapping, wireframes, information architecture',
  },
  {
    step: '02',
    title: 'UI Design',
    description: 'Design systems, high-fidelity screens, responsive layouts, interactive prototypes',
  },
  {
    step: '03',
    title: 'Development',
    description: 'Frontend + backend development, integrations, QA testing',
  },
  {
    step: '04',
    title: 'SLA + Hosting',
    description: '24/7 monitoring, performance optimization, SLA guarantee',
  },
]

export const testimonials = [
  {
    quote: "FARA Technologies transformed our entire digital presence. Our leads increased by 340% within 6 months.",
    name: 'Priya Sharma',
    title: 'Marketing Director',
    company: 'TechVista Solutions',
  },
  {
    quote: "Their automation solutions saved us 40+ hours per week. The ROI was visible within the first quarter.",
    name: 'Rajesh Kumar',
    title: 'COO',
    company: 'Meridian Industries',
  },
  {
    quote: "Professional, responsive, and truly strategic. FARA doesn't just build websites — they build growth engines.",
    name: 'Ananya Patel',
    title: 'Founder & CEO',
    company: 'GreenLeaf Naturals',
  },
  {
    quote: "The ERP system they built integrated perfectly with our existing workflows. Seamless transition and excellent support.",
    name: 'Vikram Singh',
    title: 'IT Head',
    company: 'Apex Manufacturing',
  },
  {
    quote: "From branding to backend, FARA delivered everything under one roof. Saved us from juggling multiple vendors.",
    name: 'Meera Krishnan',
    title: 'Managing Director',
    company: 'Horizon Retail',
  },
]
