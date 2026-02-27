import { useState } from "react";
import { MapPin, Phone, Mail, Clock, Send, Globe, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SeoHead } from "@/components/SeoHead";

export default function ContactUs() {
  const [formData, setFormData] = useState({ firstName: "", lastName: "", email: "", service: "", message: "" });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setErrorMsg("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error("Failed to send message");
      setStatus("success");
      setFormData({ firstName: "", lastName: "", email: "", service: "", message: "" });
    } catch (err: any) {
      setStatus("error");
      setErrorMsg(err.message || "Something went wrong");
    }
  };

  const handleChange = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="font-sans text-foreground bg-gray-50 min-h-screen">
      <SeoHead page="contact" />
      <section className="bg-[#1f1e1c] py-20 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold font-poppins mb-6">Get in Touch</h1>
          <p className="text-lg text-gray-300 max-w-2xl mx-auto">
            Have a project in mind or need a custom quote? Our team is ready to help bring your ideas to life.
          </p>
        </div>
      </section>

      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h2 className="text-3xl font-bold font-poppins mb-8">Contact Information</h2>
              <p className="text-gray-600 mb-12 text-lg">
                Whether you need a quick turnaround on business cards or a comprehensive corporate gifting package, we're just a message away.
              </p>
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-poppins mb-2">Our Office</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Plot 704, 92, Aashirwad Apartments<br />
                      IP Extension<br />
                      Delhi - 110 092
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center shrink-0">
                    <Phone className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-poppins mb-2">Phone</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Sales: +91 8287308878<br />
                      Support: +91 8287308878
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-poppins mb-2">Email</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Quotes: Info@mybd.in<br />
                      General: Info@mybd.in
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-primary/10 text-primary rounded-2xl flex items-center justify-center shrink-0">
                    <Globe className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-poppins mb-2">Website</h3>
                    <p className="text-gray-600 leading-relaxed">
                      <a href="https://www.mybd.in" className="hover:text-primary transition-colors">www.mybd.in</a>
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-6">
                  <div className="w-14 h-14 bg-secondary/10 text-secondary rounded-2xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold font-poppins mb-2">Business Hours</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Monday - Friday: 9:00 AM - 6:00 PM<br />
                      Saturday & Sunday: Closed
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
              <h3 className="text-2xl font-bold font-poppins mb-8">Send us a Message</h3>
              
              {status === "success" ? (
                <div className="text-center py-12 space-y-4">
                  <CheckCircle2 className="w-16 h-16 text-green-500 mx-auto" />
                  <h4 className="text-xl font-bold font-poppins">Message Sent!</h4>
                  <p className="text-gray-600">Thank you for reaching out. We'll get back to you shortly.</p>
                  <Button onClick={() => setStatus("idle")} variant="outline" className="mt-4 rounded-full">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form className="space-y-6" onSubmit={handleSubmit}>
                  {status === "error" && (
                    <div className="bg-red-50 text-red-500 p-3 rounded-lg text-sm text-center border border-red-100">{errorMsg}</div>
                  )}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">First Name</label>
                      <input 
                        type="text"
                        data-testid="input-first-name"
                        value={formData.firstName}
                        onChange={(e) => handleChange("firstName", e.target.value)}
                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50/50" 
                        placeholder="John"
                        required
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">Last Name</label>
                      <input 
                        type="text"
                        data-testid="input-last-name"
                        value={formData.lastName}
                        onChange={(e) => handleChange("lastName", e.target.value)}
                        className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50/50" 
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                    <input 
                      type="email"
                      data-testid="input-email"
                      value={formData.email}
                      onChange={(e) => handleChange("email", e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50/50" 
                      placeholder="john@company.com"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Service Interested In</label>
                    <select 
                      data-testid="select-service"
                      value={formData.service}
                      onChange={(e) => handleChange("service", e.target.value)}
                      className="w-full h-12 px-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50/50 appearance-none text-gray-600"
                    >
                      <option value="">Select a service</option>
                      <option value="printing">Commercial Printing</option>
                      <option value="design">Graphic Design</option>
                      <option value="gifts">Corporate Gifting</option>
                      <option value="other">Other / Custom Request</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Message</label>
                    <textarea 
                      rows={5}
                      data-testid="input-message"
                      value={formData.message}
                      onChange={(e) => handleChange("message", e.target.value)}
                      className="w-full p-4 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all bg-gray-50/50 resize-none" 
                      placeholder="Tell us about your project..."
                      required
                    />
                  </div>
                  <Button 
                    type="submit"
                    data-testid="button-submit-contact"
                    disabled={status === "loading"}
                    className="w-full h-14 bg-primary hover:bg-primary/90 text-white rounded-xl text-base font-medium mt-4"
                  >
                    {status === "loading" ? "Sending..." : <>Send Message <Send className="w-5 h-5 ml-2" /></>}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}