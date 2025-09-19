import { useEffect, useState } from "react";
import { ParticleBackground } from "@/components/ParticleBackground";
import { AnimatedCounter } from "@/components/AnimatedCounter";
import { Button } from "@/components/Button";
import Navbar from "@/components/Navbar";
import FloatingAI from "@/components/FloatingAI";
import NetworkNodes from "@/components/NetworkNodes";
import { 
  Brain, 
  Mic, 
  Hand, 
  Network, 
  Zap, 
  Eye, 
  ArrowRight, 
  ChevronRight,
  Check,
  Star,
  Quote,
  Users,
  Shield,
  Smartphone,
  Cloud,
  Database,
  Code,
  Cpu,
  Globe,
  Award,
  TrendingUp,
  MessageCircle,
  Mail,
  Phone,
  MapPin,
  ChevronDown,
  Play
} from "lucide-react";

// Import images
import heroBackground from "@/assets/ai-hero-bg.jpg";
import voiceAI from "@/assets/voice-ai.jpg";
import iotNetwork from "@/assets/iot-network.jpg";
import gestureControl from "@/assets/gesture-control.jpg";
import testimonialBg from "@/assets/testimonial-bg.jpg";
import ceoAvatar from "@/assets/ceo-avatar.jpg";
import ctoAvatar from "@/assets/cto-avatar.jpg";

const AIServices = () => {
  const [visibleSection, setVisibleSection] = useState("");
  const [expandedFAQ, setExpandedFAQ] = useState<number | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = document.querySelectorAll("[data-section]");
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const workflows = [
    { icon: <Mic className="w-8 h-8" />, title: "Input", description: "Voice, gesture, or data input" },
    { icon: <Brain className="w-8 h-8" />, title: "Processing", description: "AI neural network analysis" },
    { icon: <Network className="w-8 h-8" />, title: "Model", description: "GPT-based transformer architecture" },
    { icon: <Zap className="w-8 h-8" />, title: "Output", description: "Intelligent response generation" },
    { icon: <Eye className="w-8 h-8" />, title: "Insights", description: "Real-time analytics & learning" },
  ];

  const features = [
    {
      icon: <Mic className="w-12 h-12" />,
      title: "Voice Recognition",
      description: "Advanced voice processing with 99.9% accuracy across multiple languages and accents.",
      image: voiceAI,
    },
    {
      icon: <Hand className="w-12 h-12" />,
      title: "Gesture Control",
      description: "Intuitive hand gesture recognition for seamless human-computer interaction.",
      image: gestureControl,
    },
    {
      icon: <Network className="w-12 h-12" />,
      title: "IoT Integration",
      description: "Connect and control smart devices through our comprehensive IoT ecosystem.",
      image: iotNetwork,
    },
    {
      icon: <Zap className="w-12 h-12" />,
      title: "Real-time Analytics",
      description: "Instant data processing and insights with machine learning optimization.",
      image: "",
    },
    {
      icon: <Brain className="w-12 h-12" />,
      title: "Easy Interface",
      description: "User-friendly dashboard with drag-and-drop functionality and visual programming.",
      image: "",
    },
    {
      icon: <Eye className="w-12 h-12" />,
      title: "Multi-modal AI",
      description: "Process text, voice, images, and sensor data through unified AI models.",
      image: "",
    },
  ];

  const pricingPlans = [
    {
      name: "Voice AI Plan",
      price: "₹149",
      period: "/month",
      description: "Perfect for voice-first applications",
      features: [
        "Advanced Voice Recognition",
        "Multi-language Support",
        "Gesture Control Integration",
        "Real-time Processing",
        "API Access & SDKs",
        "24/7 Support",
      ],
      notIncluded: ["IoT Integration", "Advanced Analytics", "Custom Models"],
      popular: false,
    },
    {
      name: "IoT Plan",
      price: "₹49",
      period: "/month",
      description: "Connect and control your smart devices",
      features: [
        "Full IoT Integration",
        "Device Management Dashboard",
        "Gesture Control",
        "Real-time Monitoring",
        "Cloud Storage (100GB)",
        "Mobile App Access",
      ],
      notIncluded: ["Voice Recognition", "Advanced AI Models", "Custom Training"],
      popular: false,
    },
    {
      name: "Combo Plan",
      price: "₹200",
      period: "/month",
      description: "Complete AI ecosystem with all features",
      features: [
        "Everything in Voice AI Plan",
        "Everything in IoT Plan",
        "Advanced Multi-modal AI",
        "Custom Model Training",
        "Priority Support",
        "Advanced Analytics",
        "White-label Solution",
        "Unlimited API Calls",
      ],
      notIncluded: [],
      popular: true,
    },
  ];

  const stats = [
    { value: 99, suffix: "%", label: "Accuracy Rate" },
    { value: 200, suffix: "ms", label: "Response Time" },
    { value: 3, suffix: "+", label: "Active Users" },
    { value: 24, suffix: "/7", label: "Support" },
  ];

  const testimonials = [
    {
      name: "Sarah Chen",
      role: "CEO, TechCorp",
      company: "Fortune 500 Company",
      image: ceoAvatar,
      quote: "The AI Services platform transformed our operations completely. The voice recognition accuracy and IoT integration exceeded all our expectations. Our productivity increased by 300%.",
      rating: 5,
    },
    {
      name: "Michael Rodriguez",
      role: "CTO, InnovateLabs",
      company: "AI Startup",
      image: ctoAvatar,
      quote: "Implementing their gesture control system was seamless. The real-time analytics and multi-modal AI capabilities are game-changing for our product development.",
      rating: 5,
    },
    {
      name: "Dr. Emily Watson",
      role: "Research Director",
      company: "Medical Institute",
      image: ceoAvatar,
      quote: "The transformer architecture and processing speed make this the most advanced AI platform we've used. Perfect for our medical research applications.",
      rating: 5,
    },
  ];

  const techStack = [
    { name: "React", icon: <Code className="w-6 h-6" />, description: "Modern UI framework" },
    { name: "TensorFlow", icon: <Brain className="w-6 h-6" />, description: "Machine learning" },
    { name: "PyTorch", icon: <Cpu className="w-6 h-6" />, description: "Deep learning" },
    { name: "WebRTC", icon: <Globe className="w-6 h-6" />, description: "Real-time communication" },
    { name: "GraphQL", icon: <Database className="w-6 h-6" />, description: "API queries" },
    { name: "Docker", icon: <Cloud className="w-6 h-6" />, description: "Containerization" },
  ];

  const caseStudies = [
    {
      title: "Healthcare Revolution",
      company: "MedTech Solutions",
      result: "40% faster diagnosis",
      description: "Implemented voice-controlled medical records system with gesture navigation for surgeons.",
      metrics: ["40% faster", "99.9% accuracy", "500+ doctors"],
    },
    {
      title: "Smart Manufacturing",
      company: "AutoParts Inc",
      result: "60% efficiency gain",
      description: "Deployed IoT-integrated AI for predictive maintenance and quality control.",
      metrics: ["60% efficiency", "85% cost reduction", "24/7 monitoring"],
    },
    {
      title: "Education Platform",
      company: "EduFuture",
      result: "200% engagement",
      description: "Created interactive learning with voice commands and gesture-based presentations.",
      metrics: ["200% engagement", "95% satisfaction", "1M+ students"],
    },
  ];

  const faqs = [
    {
      question: "How accurate is the voice recognition system?",
      answer: "Our voice recognition system achieves 99.9% accuracy across 40+ languages and dialects, with advanced noise cancellation and context understanding."
    },
    {
      question: "Can I integrate with existing IoT devices?",
      answer: "Yes! Our platform supports 200+ IoT protocols and devices. We provide comprehensive APIs and SDKs for seamless integration with your existing infrastructure."
    },
    {
      question: "What security measures are in place?",
      answer: "We implement end-to-end encryption, zero-trust architecture, SOC 2 compliance, and regular security audits. All data is processed with enterprise-grade security standards."
    },
    {
      question: "How quickly can I get started?",
      answer: "Setup takes just 5 minutes! We provide detailed documentation, SDK libraries, and 24/7 support to get you running immediately."
    },
    {
      question: "Do you offer custom AI model training?",
      answer: "Absolutely! Our Combo Plan includes custom model training, fine-tuning for your specific use case, and dedicated ML engineers for optimization."
    },
  ];

  const integrations = [
    { name: "Slack", users: "10M+" },
    { name: "Microsoft Teams", users: "250M+" },
    { name: "Zoom", users: "300M+" },
    { name: "Salesforce", users: "150M+" },
    { name: "Google Workspace", users: "3B+" },
    { name: "AWS", users: "1M+" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden">
      <ParticleBackground />
      <Navbar />
      
      {/* Hero Section */}
      <section 
        id="hero" 
        data-section 
        className="relative min-h-screen flex items-center justify-center px-4 pt-16"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.8), rgba(15, 23, 42, 0.8)), url(${heroBackground})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-6xl mx-auto text-center">
          <div className="animate-fade-in">
            <div className="relative mb-8">
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32">
                <FloatingAI />
              </div>
            </div>
            <h1 className="text-6xl md:text-8xl font-bold mb-6 text-gradient animate-pulse-glow mt-16">
              AI Services
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-3xl mx-auto">
              Experience the future of artificial intelligence with our cutting-edge voice recognition, 
              gesture control, and IoT integration platform powered by advanced transformer architecture.
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Button variant="hero" size="lg" className="animate-scale-in">
                Get Started <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button variant="ghost" size="lg" className="animate-scale-in">
                <Play className="mr-2 h-5 w-5" />
                View Demo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-4 border-y border-border/20">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-gradient mb-2">
                  <AnimatedCounter 
                    end={stat.value} 
                    suffix={stat.suffix}
                    className="text-gradient"
                  />
                </div>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Workflow Section */}
      <section id="workflow" data-section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gradient">AI Workflow</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our advanced AI pipeline processes data through multiple stages using 
              GPT-based transformer architecture and multi-modal learning.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {workflows.map((step, index) => (
              <div key={index} className="relative">
                <div className="bg-card border-glow rounded-2xl p-8 text-center hover-scale glow-primary">
                  <div className="text-primary mb-4 flex justify-center animate-float" 
                       style={{ animationDelay: `${index * 0.2}s` }}>
                    {step.icon}
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground text-sm">{step.description}</p>
                </div>
                {index < workflows.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2">
                    <ChevronRight className="w-8 h-8 text-primary animate-flow" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Stack Section */}
      <section className="py-20 px-4 bg-gradient-accent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gradient">Technology Stack</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Built with cutting-edge technologies and industry-leading frameworks for maximum performance and reliability.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {techStack.map((tech, index) => (
              <div 
                key={index}
                className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-6 text-center hover-scale transition-all duration-500"
              >
                <div className="text-primary mb-4 flex justify-center">
                  {tech.icon}
                </div>
                <h3 className="font-semibold mb-2">{tech.name}</h3>
                <p className="text-xs text-muted-foreground">{tech.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Architecture Section */}
      <section id="architecture" data-section className="py-20 px-4 relative">
        <div className="absolute inset-0 opacity-20">
          <NetworkNodes />
        </div>
        <div className="relative max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gradient">AI Architecture</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Built on transformer architecture with multi-layered neural networks, 
              our AI models provide unmatched performance and scalability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 hover-scale">
              <h3 className="text-2xl font-bold mb-4 text-primary">Input Layer</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Voice signal processing</li>
                <li>• Computer vision input</li>
                <li>• Sensor data aggregation</li>
                <li>• Multi-modal preprocessing</li>
              </ul>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-secondary/20 rounded-2xl p-8 hover-scale">
              <h3 className="text-2xl font-bold mb-4 text-secondary">Processing Layer</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Transformer architecture</li>
                <li>• Attention mechanisms</li>
                <li>• Feature extraction</li>
                <li>• Pattern recognition</li>
              </ul>
            </div>
            <div className="bg-card/50 backdrop-blur-sm border border-accent/20 rounded-2xl p-8 hover-scale">
              <h3 className="text-2xl font-bold mb-4 text-accent">Output Layer</h3>
              <ul className="space-y-2 text-muted-foreground">
                <li>• Response generation</li>
                <li>• Decision making</li>
                <li>• Action execution</li>
                <li>• Real-time feedback</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" data-section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gradient">Features & Benefits</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover the powerful capabilities that make our AI platform the preferred choice 
              for modern applications.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div 
                key={index} 
                className="group bg-card border-glow rounded-2xl p-8 hover-scale transition-all duration-500"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {feature.image && (
                  <div className="w-full h-40 rounded-lg mb-6 overflow-hidden">
                    <img 
                      src={feature.image} 
                      alt={feature.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                  </div>
                )}
                <div className="text-primary mb-4 group-hover:text-secondary transition-colors">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" data-section className="py-20 px-4 bg-gradient-accent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gradient">Pricing Plans</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose the perfect plan for your AI needs. All plans include our core features 
              with different levels of access and capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {pricingPlans.map((plan, index) => (
              <div 
                key={index}
                className={`relative bg-card/50 backdrop-blur-sm rounded-2xl p-8 hover-scale transition-all duration-500 ${
                  plan.popular 
                    ? 'border-2 border-primary glow-primary scale-105' 
                    : 'border border-border/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <div className="bg-gradient-primary px-6 py-2 rounded-full text-sm font-medium flex items-center">
                      <Star className="w-4 h-4 mr-1" />
                      Most Popular
                    </div>
                  </div>
                )}
                
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                  <p className="text-muted-foreground mb-4">{plan.description}</p>
                  <div className="text-4xl font-bold text-gradient">
                    {plan.price}<span className="text-lg text-muted-foreground">{plan.period}</span>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center">
                      <Check className="w-5 h-5 text-primary mr-3 flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                  {plan.notIncluded.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center opacity-50">
                      <div className="w-5 h-5 mr-3 flex-shrink-0 border border-muted-foreground rounded-full" />
                      <span className="text-sm line-through">{feature}</span>
                    </div>
                  ))}
                </div>

                <Button 
                  variant={plan.popular ? "hero" : "pricing"} 
                  className="w-full"
                >
                  Get Started
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case Studies Section */}
      <section className="py-20 px-4 bg-gradient-accent">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gradient">Success Stories</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how leading companies are transforming their operations with our AI platform.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {caseStudies.map((study, index) => (
              <div 
                key={index}
                className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 hover-scale"
              >
                <div className="flex items-center mb-4">
                  <Award className="w-8 h-8 text-primary mr-3" />
                  <div>
                    <h3 className="text-xl font-bold">{study.title}</h3>
                    <p className="text-sm text-muted-foreground">{study.company}</p>
                  </div>
                </div>
                <div className="text-3xl font-bold text-gradient mb-4">{study.result}</div>
                <p className="text-muted-foreground mb-6">{study.description}</p>
                <div className="flex flex-wrap gap-2">
                  {study.metrics.map((metric, metricIndex) => (
                    <span 
                      key={metricIndex}
                      className="px-3 py-1 bg-gradient-primary text-primary-foreground rounded-full text-xs"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section 
        className="py-20 px-4 relative"
        style={{
          backgroundImage: `linear-gradient(rgba(15, 23, 42, 0.9), rgba(15, 23, 42, 0.9)), url(${testimonialBg})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gradient">What Our Clients Say</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Trusted by industry leaders and innovative companies worldwide.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div 
                key={index}
                className="bg-card/80 backdrop-blur-sm border border-primary/20 rounded-2xl p-8 hover-scale"
              >
                <div className="flex items-center mb-6">
                  <img 
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full mr-4 border-2 border-primary glow-primary"
                  />
                  <div>
                    <h4 className="font-bold">{testimonial.name}</h4>
                    <p className="text-sm text-primary">{testimonial.role}</p>
                    <p className="text-xs text-muted-foreground">{testimonial.company}</p>
                  </div>
                </div>
                <Quote className="w-8 h-8 text-primary mb-4" />
                <p className="text-muted-foreground mb-4 italic">"{testimonial.quote}"</p>
                <div className="flex">
                  {Array(testimonial.rating).fill(0).map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-primary fill-current" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Integrations Section */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto text-center">
          <h2 className="text-5xl font-bold mb-6 text-gradient">Seamless Integrations</h2>
          <p className="text-xl text-muted-foreground mb-12 max-w-3xl mx-auto">
            Connect with your favorite tools and platforms. Our API-first approach ensures compatibility with your existing workflow.
          </p>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 mb-12">
            {integrations.map((integration, index) => (
              <div 
                key={index}
                className="bg-card border border-primary/20 rounded-2xl p-6 hover-scale text-center"
              >
                <h4 className="font-bold mb-2">{integration.name}</h4>
                <p className="text-sm text-primary">{integration.users} users</p>
              </div>
            ))}
          </div>
          
          <Button variant="hero" size="lg">
            View All Integrations <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-gradient-accent">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gradient">Frequently Asked Questions</h2>
            <p className="text-xl text-muted-foreground">
              Everything you need to know about our AI platform.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index}
                className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl overflow-hidden"
              >
                <button
                  onClick={() => setExpandedFAQ(expandedFAQ === index ? null : index)}
                  className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/10 transition-colors"
                >
                  <h3 className="text-lg font-semibold">{faq.question}</h3>
                  <ChevronDown 
                    className={`w-5 h-5 transition-transform ${
                      expandedFAQ === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {expandedFAQ === index && (
                  <div className="px-6 pb-6">
                    <p className="text-muted-foreground">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-6 text-gradient">Get In Touch</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to transform your business with AI? Let's discuss your specific needs and create a custom solution.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold mb-8 text-gradient">Contact Information</h3>
              <div className="space-y-6">
                <div className="flex items-center">
                  <Mail className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <p className="font-semibold">Email</p>
                    <p className="text-muted-foreground">maxtron.x@gmail.com</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <p className="font-semibold">Phone</p>
                    <p className="text-muted-foreground">+91 8475843925</p>
                  </div>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-6 h-6 text-primary mr-4" />
                  <div>
                    <p className="font-semibold">Address</p>
                    <p className="text-muted-foreground">123 AI Street, Ghazibad, Uttar Pradesh (245101)</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-card/50 backdrop-blur-sm border border-primary/20 rounded-2xl p-8">
              <h3 className="text-2xl font-bold mb-6">Send Us a Message</h3>
              <form className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium mb-2">Name</label>
                    <input 
                      type="text" 
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-2">Email</label>
                    <input 
                      type="email" 
                      className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Subject</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    placeholder="What can we help you with?"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Message</label>
                  <textarea 
                    rows={4}
                    className="w-full px-4 py-3 bg-background border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none"
                    placeholder="Tell us about your project..."
                  />
                </div>
                <Button variant="hero" className="w-full">
                  Send Message <MessageCircle className="ml-2 h-5 w-5" />
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-20 px-4 text-center bg-gradient-primary">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold mb-6 text-primary-foreground">Ready to Transform Your Business?</h2>
          <p className="text-xl text-primary-foreground/80 mb-8">
            Join thousands of companies already using our AI platform to revolutionize their operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button variant="ghost" size="lg" className="bg-background/20 hover:bg-background/30 text-primary-foreground border-primary-foreground/20">
              Start Free Trial <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="ghost" size="lg" className="bg-background/20 hover:bg-background/30 text-primary-foreground border-primary-foreground/20">
              Schedule Demo <Users className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIServices;