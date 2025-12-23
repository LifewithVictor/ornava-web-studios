import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-white dark:bg-stone-950 transition-colors duration-300">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-stone-900 dark:text-white mb-4">
              Get in Touch
            </h2>
            <p className="text-stone-600 dark:text-stone-400 max-w-2xl mx-auto">
              Ready to start your next project? Reach out to us directly.
            </p>
          </div>

          <div className="flex justify-center">
            <div className="bg-stone-50 dark:bg-stone-900 p-8 rounded-2xl border border-stone-100 dark:border-stone-900 w-full max-w-2xl">
              <div className="space-y-8">
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-white dark:bg-stone-900 rounded-full text-stone-600 dark:text-stone-300 shadow-sm">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-1">Email</h3>
                    <p className="text-stone-500 dark:text-stone-400 text-sm mb-2">Our friendly team is here to help.</p>
                    <a href="mailto:hello@ornava.com" className="text-xl text-stone-900 dark:text-white font-medium hover:text-stone-600 transition-colors">
                      ornavawebstudios@gmail.com
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-6">
                  <div className="p-4 bg-white dark:bg-stone-900 rounded-full text-stone-600 dark:text-stone-300 shadow-sm">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-1">Phone</h3>
                    <p className="text-stone-500 dark:text-stone-400 text-sm mb-2">Mon-Fri from 8am to 5pm.</p>
                    <a href="tel:+918976781151" className="text-xl text-stone-900 dark:text-white font-medium hover:text-stone-600 transition-colors">
                      +254 717434309
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="p-4 bg-white dark:bg-stone-900 rounded-full text-stone-600 dark:text-stone-300 shadow-sm">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-stone-900 dark:text-white mb-1">Office</h3>
                    <p className="text-stone-500 dark:text-stone-400 text-sm mb-2">We are fully remote.</p>
                    <p className="text-xl text-stone-900 dark:text-white font-medium">
                      Nairobi, Kenya<br />
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
