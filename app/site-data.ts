import type { SiteData } from "./site-types";

export const siteData: SiteData = {
  brand: "Durrani’s Dental Clinic", mark: "DD", specialty: "Modern family & cosmetic dentistry", city: "DHA Phase VI, Karachi",
  eyebrow: "Experience without the intimidating atmosphere", headline: "Modern dentistry, delivered with a lighter touch.",
  intro: "A calm, patient-friendly clinic led by Dr. Shoaib Durrani, offering comprehensive general, restorative, and cosmetic care in DHA.",
  heroCardTitle: "Your comfort is part of the treatment.", heroCardText: "Clear communication and careful dentistry in a relaxed clinical setting.",
  phoneDisplay: "0315 3368478", phoneHref: "tel:+923153368478", whatsappHref: "https://wa.me/923153368478", email: "info@durranidental.com",
  address: "Office 302, Building 45-C, Bukhari Commercial Lane 10, DHA Phase VI, Karachi", hours: "Monday–Saturday · 10:00 AM–7:00 PM", established: "15+ years of patient-focused dentistry",
  variant: "editorial", theme: { ink: "#17362f", muted: "#647871", paper: "#fcfdf9", surface: "#e9f0e9", primary: "#143e34", primaryDark: "#0c2923", accent: "#caae78", line: "#dbe5de" },
  stats: [{ value: "15+", label: "Years of experience" }, { value: "DHA VI", label: "Clinic location" }, { value: "7 PM", label: "Open until" }, { value: "Multi", label: "Disciplinary care" }],
  services: [
    { icon: "○", title: "General dentistry", description: "Routine examinations, cleaning, fillings, and preventive plans for long-term health." },
    { icon: "✦", title: "Cosmetic dentistry", description: "Whitening, veneers, and smile-enhancement options guided by natural aesthetics." },
    { icon: "+", title: "Dental implants", description: "Consultation and full treatment planning for reliable tooth replacement." },
    { icon: "↔", title: "Invisible braces", description: "Modern alignment options for patients looking for a discreet treatment path." },
    { icon: "◇", title: "Full-mouth rehabilitation", description: "Coordinated restorative care for complex cases affecting comfort, function, and confidence." },
    { icon: "≈", title: "TMJ & pain care", description: "Assessment for jaw discomfort, bite concerns, and dental pain with clear next steps." }
  ],
  doctor: { name: "Dr. Shoaib Durrani", title: "CEO & lead dentist", initials: "SD", bio: "Dr. Shoaib Durrani has spent more than fifteen years building a dental experience around trust, patient comfort, and techniques intended to reduce fear and discomfort.", credentials: ["15+ years’ experience", "Cosmetic dentistry", "Implant care", "Full-mouth rehabilitation"] },
  promises: [{ title: "A calm first impression", description: "The mobile experience leads with reassurance and an immediate appointment action." }, { title: "Complex care, explained simply", description: "Advanced treatments are organized around patient needs rather than technical categories." }, { title: "Comfort without compromise", description: "The clinic’s patient-friendly philosophy is visible from the first screen onward." }],
  process: [{ step: "01", title: "Start with your concern", description: "Request an appointment and tell the team what is making you uncomfortable." }, { step: "02", title: "Meet and understand", description: "Discuss the findings, treatment choices, and what each option would involve." }, { step: "03", title: "Proceed at the right pace", description: "Begin treatment with a plan designed around comfort, priorities, and outcomes." }],
  testimonial: { quote: "The visit felt relaxed and respectful. Every step was explained, and the treatment never felt rushed.", author: "Durrani’s Dental patient", detail: "Patient experience" },
  faqs: [{ question: "Do you offer cosmetic and implant dentistry?", answer: "Yes. The clinic provides cosmetic care, implants, invisible braces, and full-mouth rehabilitation alongside general dentistry." }, { question: "What are the clinic hours?", answer: "The clinic lists Monday through Saturday, 10:00 AM to 7:00 PM." }, { question: "Can I request a specific dentist?", answer: "Contact the clinic team when booking and they can guide you based on availability and treatment needs." }]
};
