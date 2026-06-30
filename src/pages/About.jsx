import React from 'react';
import { FaBullseye, FaUsers, FaAward } from 'react-icons/fa';
import Breadcrumb from '../components/Breadcrumb.jsx';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'About' }]} />

      <section className="text-center max-w-2xl mx-auto py-8">
        <h1 className="text-3xl font-bold mb-4">About Salford</h1>
        <p className="text-gray-600 dark:text-gray-300">
          Salford is your trusted destination for premium sports gear and equipment. We believe every athlete deserves
          access to quality products that help them perform at their best, whether you're a weekend warrior or a
          professional competitor.
        </p>
      </section>

      <section className="grid md:grid-cols-2 gap-8 items-center py-10">
        <img
          src="https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=700"
          alt="Sports store"
          className="rounded-2xl shadow-lg w-full h-80 object-cover"
        />
        <div>
          <h2 className="text-2xl font-bold mb-4">Our Story</h2>
          <p className="text-gray-600 dark:text-gray-300 mb-4">
            Founded with a passion for sports, Salford started as a small local store and has grown into an online
            destination offering equipment across cricket, football, basketball, fitness, and more. We curate every
            product carefully to ensure quality and durability.
          </p>
          <p className="text-gray-600 dark:text-gray-300">
            Our mission is simple: make great sports gear accessible and affordable for everyone, backed by reliable
            service and fast delivery.
          </p>
        </div>
      </section>

      <section className="grid sm:grid-cols-3 gap-6 py-10">
        {[
          { icon: <FaBullseye />, title: 'Our Mission', text: 'To empower athletes of all levels with reliable, high-quality sports equipment.' },
          { icon: <FaUsers />, title: 'Our Community', text: 'Thousands of happy customers across the country trust Salford for their sporting needs.' },
          { icon: <FaAward />, title: 'Quality Promise', text: 'Every product is checked for quality and durability before it reaches your doorstep.' },
        ].map((item, i) => (
          <div key={i} className="bg-gray-50 dark:bg-dark-800 rounded-xl p-6 text-center">
            <div className="text-3xl text-brand-600 mb-3 flex justify-center">{item.icon}</div>
            <h3 className="font-bold mb-2">{item.title}</h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">{item.text}</p>
          </div>
        ))}
      </section>
    </div>
  );
}
