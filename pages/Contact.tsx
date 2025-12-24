
import React from 'react';
import { Mail, Phone, Clock, MessageCircle, Send, CheckCircle2 } from 'lucide-react';

const Contact: React.FC = () => {
  const [submitted, setSubmitted] = React.useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const FAQS = [
    { q: 'What is your turnaround time?', a: 'Standard turnaround is 12-24 hours. We offer a 6-12 hour express service for pro accounts.' },
    { q: 'How do I send you the photos?', a: 'You can upload them through our portal, or send us a link from Dropbox, Google Drive, or WeTransfer.' },
    { q: 'What file formats do you accept?', a: 'We accept RAW (any camera brand), TIFF, and High-Res JPEG. We deliver ready-to-use JPEGs.' },
    { q: 'Can you match my specific editing style?', a: 'Absolutely. Send us 3-5 reference images and we will train a dedicated editor to match your style.' },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-16">
          <h1 className="text-5xl font-bold tracking-tight mb-6">Let's Work Together</h1>
          <p className="text-xl text-slate-500 leading-relaxed">
            Ready to scale your photography business? Fill out the form below and our team will get back to you within 2 hours.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Form */}
          <div className="lg:col-span-2">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-slate-100 shadow-2xl shadow-slate-100 p-8 md:p-12 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Full Name</label>
                    <input required type="text" placeholder="John Doe" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Email Address</label>
                    <input required type="email" placeholder="john@example.com" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Service Needed</label>
                  <select required className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all appearance-none cursor-pointer">
                    <option value="">Select a service...</option>
                    <option value="hdr">HDR Merging</option>
                    <option value="staging">Virtual Staging</option>
                    <option value="dusk">Day to Dusk</option>
                    <option value="bulk">Bulk Editing (50+ photos)</option>
                    <option value="other">Other Inquiry</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Message</label>
                  <textarea required rows={5} placeholder="Tell us about your project or specific style requirements..." className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all resize-none"></textarea>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-900 uppercase tracking-wider">Link to Files (Optional)</label>
                  <input type="text" placeholder="Dropbox or Google Drive link" className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all" />
                </div>

                <button type="submit" className="w-full py-5 bg-indigo-600 text-white font-bold rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2">
                  Send Message <Send className="w-5 h-5" />
                </button>
              </form>
            ) : (
              <div className="bg-indigo-50 rounded-3xl border border-indigo-100 p-12 text-center flex flex-col items-center justify-center h-full">
                <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center mb-6">
                  <CheckCircle2 className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold mb-4">Message Received!</h2>
                <p className="text-indigo-700 max-w-sm mb-8">Thanks for reaching out. A client specialist will be in touch shortly to discuss your project.</p>
                <button onClick={() => setSubmitted(false)} className="text-indigo-600 font-bold hover:underline">Send another message</button>
              </div>
            )}
          </div>

          {/* Info & Sidebar */}
          <div className="space-y-12">
            <div>
              <h3 className="text-xl font-bold mb-6">Quick Contact</h3>
              <div className="space-y-6">
                <a href="https://wa.me/15551234567" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-green-50 text-green-600 rounded-xl flex items-center justify-center group-hover:bg-green-600 group-hover:text-white transition-all">
                    <MessageCircle className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase">WhatsApp</div>
                    <div className="font-bold">+1 (555) 123-4567</div>
                  </div>
                </a>
                <a href="mailto:hello@estatehdr.com" className="flex items-center gap-4 group">
                  <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center group-hover:bg-indigo-600 group-hover:text-white transition-all">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Email</div>
                    <div className="font-bold">hello@estatehdr.com</div>
                  </div>
                </a>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-slate-50 text-slate-600 rounded-xl flex items-center justify-center">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-slate-400 uppercase">Working Hours</div>
                    <div className="font-bold">24 Hours / Mon-Sat</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 bg-slate-50 rounded-3xl border border-slate-100">
              <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                Frequently Asked
              </h3>
              <div className="space-y-6">
                {FAQS.map((faq, i) => (
                  <div key={i} className="space-y-2">
                    <h4 className="font-bold text-sm text-slate-900">{faq.q}</h4>
                    <p className="text-sm text-slate-600 leading-relaxed">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
