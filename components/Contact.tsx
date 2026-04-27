"use client";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function Contact() {
  const formRef = useRef<HTMLFormElement>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    website: '',
    service: 'AI Automation',
    revenue: 'Under ₹1L',
    budget: 'Under ₹10k',
    challenge: '',
    contactMethod: 'Call',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // Simple required validation
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert('Please fill in all required fields.');
      return;
    }
    setLoading(true);
    try {
      const payload = new URLSearchParams({
        // ==== PLACE YOUR GOOGLE FORM FIELD IDs BELOW ==== //
        // Replace entry.xxx with your actual Google Form entry IDs
        'entry.1128778567': formData.fullName,
        'entry.1561523476': formData.email,
        'entry.619924733': formData.phone,
        'entry.1711621653': formData.company,
        'entry.1842613699': formData.website,
        'entry.833649066': formData.service,
        'entry.356640094': formData.revenue,
        'entry.1326237487': formData.budget,
        'entry.680943794': formData.challenge,
        'entry.1316593244': formData.contactMethod,
      }).toString();
      await fetch('https://docs.google.com/forms/d/e/1FAIpQLSe80lN_9tb87M8tuBk3Bfpl0P2bL59iH4MLWrU5aHoKunEwFQ/formResponse', {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: payload,
      });
      setSuccess(true);
      // Reset form
      setFormData({
        fullName: '',
        email: '',
        phone: '',
        company: '',
        website: '',
        service: 'AI Automation',
        revenue: 'Under ₹1L',
        budget: 'Under ₹10k',
        challenge: '',
        contactMethod: 'Call',
      });
    } catch (err) {
      console.error('Form submission error', err);
    } finally {
      setLoading(false);
      setTimeout(() => setSuccess(false), 3000);
    }
  };

  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-content",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
          },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section id="contact" ref={sectionRef} className="py-24 px-6">
      <div className="max-w-3xl mx-auto text-center contact-content">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Ready to <span className="text-[var(--cyan)]">Automate</span> & Scale?
        </h2>
        <p className="text-xl text-gray-400 mb-8">First call is free</p>
        <form ref={formRef} onSubmit={handleSubmit} className="space-y-6 text-left bg-gray-900/70 backdrop-blur-sm p-8 rounded-2xl border border-cyan-500/30 shadow-lg mx-4">
          {success && (
            <div className="p-4 bg-green-800/80 text-green-100 rounded mb-4 text-center">
              Thanks! Strategy call request received.
            </div>
          )}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input name="fullName" value={formData.fullName} onChange={handleChange} required placeholder="Full Name" className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded" />
            <input name="email" type="email" value={formData.email} onChange={handleChange} required placeholder="Email Address" className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded" />
            <input name="phone" value={formData.phone} onChange={handleChange} required placeholder="Phone / WhatsApp" className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded" />
            <input name="company" value={formData.company} onChange={handleChange} placeholder="Company Name" className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded" />
            <input name="website" value={formData.website} onChange={handleChange} placeholder="Website / Instagram" className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded" />
            <select name="service" value={formData.service} onChange={handleChange} className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded">
              <option value="AI Automation">AI Automation</option>
              <option value="Website Development">Website Development</option>
              <option value="Lead Generation">Lead Generation</option>
              <option value="CRM Setup">CRM Setup</option>
              <option value="Deployment">Deployment</option>
              <option value="Other">Other</option>
            </select>
            <select name="revenue" value={formData.revenue} onChange={handleChange} className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded">
              <option value="Under ₹1L">Under ₹1L</option>
              <option value="₹1L - ₹5L">₹1L - ₹5L</option>
              <option value="₹5L - ₹20L">₹5L - ₹20L</option>
              <option value="₹20L+">₹20L+</option>
            </select>
            <select name="budget" value={formData.budget} onChange={handleChange} className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded">
              <option value="Under ₹10k">Under ₹10k</option>
              <option value="₹10k - ₹50k">₹10k - ₹50k</option>
              <option value="₹50k - ₹1L">₹50k - ₹1L</option>
              <option value="₹1L+">₹1L+</option>
            </select>
            <select name="contactMethod" value={formData.contactMethod} onChange={handleChange} className="w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded">
              <option value="Call">Call</option>
              <option value="WhatsApp">WhatsApp</option>
              <option value="Email">Email</option>
            </select>
            <textarea name="challenge" value={formData.challenge} onChange={handleChange} rows={3} placeholder="Biggest Business Challenge" className="col-span-1 md:col-span-2 w-full px-4 py-2 bg-gray-800/50 border border-gray-700 rounded resize-none" />
          </div>
          <button type="submit" disabled={loading} className="w-full bg-[var(--cyan)] text-black py-3 rounded-full font-semibold hover:opacity-90 transition-opacity disabled:opacity-50">
            {loading ? 'Sending…' : 'Get Free Strategy Call'}
          </button>
        </form>
      </div>
    </section>
  );
}