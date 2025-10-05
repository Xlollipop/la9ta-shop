import React from 'react';
import aboutBg from '../images/la9ta-bg.png'; // <-- Make sure this file exists

export default function About() {
  return (
    <section className="min-h-screen py-24 px-6 bg-neutral-50">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold tracking-wider text-neutral-900 mb-12 text-center">
          About LA9TA
        </h2>

        <div className="grid md:grid-cols-2 gap-12 mb-16">
          <div
            className="aspect-square bg-cover bg-center"
            style={{
              backgroundImage: `url(${aboutBg})`,
            }}
          />
          <div className="flex flex-col justify-center space-y-6">
            <h3 className="text-2xl font-semibold text-neutral-900">
              Handcrafted in Tunisia
            </h3>
            <p className="text-neutral-600 leading-relaxed">
              LA9TA is more than just a clothing brand. We're a creative studio that transforms unique designs into wearable art. Each piece is carefully handcrafted with attention to detail, ensuring quality and authenticity in every stitch.
            </p>
            <p className="text-neutral-600 leading-relaxed">
              Born in Tunisia, our brand celebrates local craftsmanship and modern design. We believe in creating pieces that tell a story and reflect the individuality of those who wear them.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="text-4xl mb-4">✂️</div>
            <h4 className="font-semibold text-neutral-900 mb-2">Handmade</h4>
            <p className="text-sm text-neutral-600">
              Every piece is crafted by hand with care and precision
            </p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-4">🎨</div>
            <h4 className="font-semibold text-neutral-900 mb-2">Unique Designs</h4>
            <p className="text-sm text-neutral-600">
              Original designs that stand out from the crowd
            </p>
          </div>
          <div className="text-center p-6">
            <div className="text-4xl mb-4">🇹🇳</div>
            <h4 className="font-semibold text-neutral-900 mb-2">Made in Tunisia</h4>
            <p className="text-sm text-neutral-600">
              Proudly supporting local artisans and craftsmanship
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
