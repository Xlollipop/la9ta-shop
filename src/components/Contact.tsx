import { Mail, Phone, Instagram } from 'lucide-react';

export default function Contact() {
  return (
    <section className="min-h-screen py-24 px-6 bg-white">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-wider text-neutral-900 mb-12 text-center">
          Get In Touch
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-8">
            <div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <Phone size={20} className="text-neutral-900 mt-1" />
                  <div>
                    <p className="font-medium text-neutral-900">Phone</p>
                    <p className="text-neutral-600">+216 XX XXX XXX</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail size={20} className="text-neutral-900 mt-1" />
                  <div>
                    <p className="font-medium text-neutral-900">Email</p>
                    <p className="text-neutral-600">contact@la9ta.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Instagram size={20} className="text-neutral-900 mt-1" />
                  <div>
                    <p className="font-medium text-neutral-900">Social Media</p>
                    <p className="text-neutral-600">@la9ta</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-4">
                Business Hours
              </h3>
              <div className="space-y-2 text-neutral-600">
                <p>Monday - Friday: 9:00 AM - 6:00 PM</p>
                <p>Saturday: 10:00 AM - 4:00 PM</p>
                <p>Sunday: Closed</p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-xl font-semibold text-neutral-900 mb-6">
              Send us a message
            </h3>
            <form className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-neutral-900 mb-2">
                  Name
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-neutral-300 focus:border-neutral-900 focus:outline-none"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-900 mb-2">
                  Email
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-neutral-300 focus:border-neutral-900 focus:outline-none"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-900 mb-2">
                  Message
                </label>
                <textarea
                  rows={5}
                  className="w-full px-4 py-3 border border-neutral-300 focus:border-neutral-900 focus:outline-none resize-none"
                  placeholder="Your message..."
                />
              </div>
              <button
                type="submit"
                className="w-full bg-neutral-900 text-white py-3 text-sm tracking-wide font-medium hover:bg-neutral-800 transition-colors"
              >
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
