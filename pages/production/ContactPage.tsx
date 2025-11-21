import React from 'react';
import { PageShell } from '../../layouts/PageShell';
import { NCard } from '../../components/NCard';

export const ContactPage: React.FC = () => {
  return (
    <div style={{ background: '#000009' }}>
      <PageShell>
        <div className="text-center py-16 px-4">
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Contact <span className="text-electric-blue">Us</span>
          </h1>
          <p className="text-lg text-text-secondary max-w-3xl mx-auto">
            We're here to answer your questions. Reach out and we'll get back to you shortly.
          </p>
        </div>

        <div className="py-16 px-4">
          <NCard className="max-w-xl mx-auto">
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-text-secondary mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  className="w-full bg-deep-graphite rounded-lg border border-cold-steel px-4 py-3 text-text-white placeholder:text-text-tertiary focus:border-electric-blue focus:outline-none"
                  placeholder="Your Name"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-text-secondary mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  className="w-full bg-deep-graphite rounded-lg border border-cold-steel px-4 py-3 text-text-white placeholder:text-text-tertiary focus:border-electric-blue focus:outline-none"
                  placeholder="your.email@example.com"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-text-secondary mb-2">Message</label>
                <textarea
                  id="message"
                  rows={5}
                  className="w-full bg-deep-graphite rounded-lg border border-cold-steel px-4 py-3 text-text-white placeholder:text-text-tertiary resize-none focus:border-electric-blue focus:outline-none"
                  placeholder="Your message..."
                ></textarea>
              </div>
              <div className="text-center">
                <button
                  type="submit"
                  onClick={(e) => e.preventDefault()}
                  disabled
                  className="bg-electric-blue/50 text-text-white font-ptsans font-medium px-5 py-2.5 rounded-lg cursor-not-allowed"
                >
                  Submit
                </button>
              </div>
            </form>
          </NCard>
        </div>
      </PageShell>
    </div>
  );
};
