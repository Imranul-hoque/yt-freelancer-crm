import { Bell, Calendar, DollarSign, MessageSquare, Users, Zap } from "lucide-react"

export const navItems = [
    { name : "Feature", href : "#feature" },
    { name : "How It Works", href : "#how-it-works" },
    { name : "Pricing", href : "#pricing" },
    { name : "FAQ", href : "#faq" },
]

export const features = [
  {
    icon: <Users className="w-8 h-8" />,
    title: "Client Management",
    description:
      "Centralize all client information, project history, and communication in one powerful dashboard.",
  },
  {
    icon: <Calendar className="w-8 h-8" />,
    title: "Project Tracking",
    description:
      "Monitor project progress, deadlines, and deliverables with automated milestone tracking.",
  },
  {
    icon: <DollarSign className="w-8 h-8" />,
    title: "Invoice Automation",
    description:
      "Generate and send professional invoices automatically based on project milestones.",
  },
  {
    icon: <MessageSquare className="w-8 h-8" />,
    title: "Smart Communication",
    description:
      "Integrated messaging system with automated follow-ups and client notifications.",
  },
  {
    icon: <Bell className="w-8 h-8" />,
    title: "Payment Reminders",
    description:
      "Automated payment reminders and overdue notifications to improve cash flow.",
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Workflow Automation",
    description:
      "Streamline repetitive tasks with intelligent automation and custom triggers.",
  },
];

export const testimonials = [
  {
    name: "Sarah Chen",
    role: "Freelance Designer",
    content:
      "This CRM transformed my business. I've increased my revenue by 40% and cut admin time in half.",
    rating: 5,
  },
  {
    name: "Marcus Rodriguez",
    role: "Web Developer",
    content:
      "The automation features are incredible. I can focus on coding while the system handles client communication.",
    rating: 5,
  },
  {
    name: "Emily Johnson",
    role: "Marketing Consultant",
    content:
      "Best investment I've made for my freelance business. The payment reminders alone paid for itself.",
    rating: 5,
  },
];

export const pricingPlans = [
  {
    name: "Starter",
    price: "$29",
    period: "/month",
    description: "Perfect for new freelancers",
    features: [
      "Up to 10 clients",
      "Basic project tracking",
      "Email automation",
      "Invoice generation",
      "Mobile app access",
    ],
  },
  {
    name: "Professional",
    price: "$79",
    period: "/month",
    description: "For growing freelance businesses",
    features: [
      "Unlimited clients",
      "Advanced automation",
      "Custom workflows",
      "Team collaboration",
      "Priority support",
      "Advanced analytics",
    ],
    popular: true,
  },
  {
    name: "Enterprise",
    price: "$149",
    period: "/month",
    description: "For agencies and teams",
    features: [
      "Everything in Professional",
      "White-label solution",
      "API access",
      "Custom integrations",
      "Dedicated account manager",
      "Advanced security",
    ],
  },
];


export const faqs = [
  {
    question: "How quickly can I get started?",
    answer:
      "You can be up and running in under 5 minutes. Our onboarding process automatically imports your existing client data and sets up your workspace.",
  },
  {
    question: "Do you integrate with my existing tools?",
    answer:
      "Yes! We integrate with 50+ popular tools including Slack, Trello, QuickBooks, Stripe, and more. Our API also allows custom integrations.",
  },
  {
    question: "Is my data secure?",
    answer:
      "Absolutely. We use bank-level encryption, regular security audits, and comply with GDPR and SOC 2 standards to keep your data safe.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes, you can cancel your subscription at any time. We also offer a 30-day money-back guarantee if you're not completely satisfied.",
  },
  {
    question: "Do you offer customer support?",
    answer:
      "We provide 24/7 customer support via chat, email, and phone. Professional and Enterprise plans include priority support with faster response times.",
  },
];