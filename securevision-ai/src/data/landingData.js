export const landingFeatures = [
  { icon: 'Shield', title: 'AI Threat Detection', description: 'Advanced machine learning algorithms detect and neutralize threats in real-time before they impact your infrastructure.' },
  { icon: 'Eye', title: '24/7 Cloud Monitoring', description: 'Continuous monitoring of your cloud infrastructure with instant alerts and automated response capabilities.' },
  { icon: 'Brain', title: 'Anomaly Detection', description: 'Behavioral analysis and pattern recognition to identify unusual activities and potential security breaches.' },
  { icon: 'Lock', title: 'Zero Trust Security', description: 'Implement zero-trust architecture with continuous verification and least-privilege access controls.' },
  { icon: 'Activity', title: 'Real-time Analytics', description: 'Comprehensive dashboards with live metrics, threat trends, and actionable security insights.' },
  { icon: 'Zap', title: 'Automated Response', description: 'Instant automated threat mitigation with customizable playbooks and incident response workflows.' },
];

export const landingStats = [
  { value: '99.9%', label: 'Uptime SLA' },
  { value: '10M+', label: 'Threats Blocked' },
  { value: '500+', label: 'Enterprise Clients' },
  { value: '<50ms', label: 'Detection Time' },
];

export const testimonials = [
  { name: 'Sarah Chen', role: 'CISO, TechCorp Global', avatar: 'SC', quote: 'SecureVision AI reduced our incident response time by 85%. The AI-powered threat detection is truly game-changing for enterprise security.' },
  { name: 'Michael Rodriguez', role: 'Security Director, CloudFirst', avatar: 'MR', quote: 'The real-time monitoring and automated response capabilities have transformed how we protect our cloud infrastructure.' },
  { name: 'Emily Watson', role: 'CTO, DataSecure Inc', avatar: 'EW', quote: 'Best-in-class security platform. The analytics dashboard gives us complete visibility into our security posture.' },
];

export const pricingPlans = [
  {
    name: 'Starter',
    price: 49,
    description: 'For small teams getting started with cloud security',
    features: ['Up to 10 users', 'Basic threat detection', 'Email alerts', '7-day log retention', 'Community support'],
    popular: false,
  },
  {
    name: 'Professional',
    price: 149,
    description: 'For growing teams needing advanced security',
    features: ['Up to 50 users', 'AI threat detection', 'Real-time alerts', '30-day log retention', 'Priority support', 'Custom dashboards'],
    popular: true,
  },
  { name: 'Enterprise', price: 399, description: 'For large organizations with complex security needs', features: ['Unlimited users', 'Advanced AI engine', '24/7 SOC support', '1-year log retention', 'Dedicated CSM', 'Custom integrations', 'SLA guarantee'], popular: false },
];

export const faqs = [
  { question: 'How does AI threat detection work?', answer: 'Our AI engine uses machine learning models trained on billions of security events to detect anomalies, classify threats, and predict attack patterns in real-time.' },
  { question: 'Is my data secure with SecureVision AI?', answer: 'Yes. We use end-to-end encryption, zero-trust architecture, and are SOC 2 Type II and ISO 27001 certified. Your data never leaves your designated region.' },
  { question: 'Can I integrate with existing security tools?', answer: 'Absolutely. SecureVision AI integrates with SIEM, SOAR, firewalls, and cloud providers via REST API, webhooks, and pre-built connectors.' },
  { question: 'What is the deployment process?', answer: 'Deployment takes less than 30 minutes. Connect your cloud accounts, configure alert policies, and start monitoring immediately with our guided setup wizard.' },
  { question: 'Do you offer a free trial?', answer: 'Yes! We offer a 14-day free trial with full access to all Professional features. No credit card required.' },
];
