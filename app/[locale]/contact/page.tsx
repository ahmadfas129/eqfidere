'use client';

import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';

export default function ContactPage() {
  return (
    <div className="py-16">
      <div className="container-custom">
        <h1 className="text-5xl font-bold text-center mb-6 text-primary">
          Contact Us
        </h1>
        <p className="text-xl text-center text-gray-600 mb-12 max-w-3xl mx-auto">
          Get in touch with our team for inquiries about our services, listings, or partnerships
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
          {/* Contact Form */}
          <div className="card">
            <h2 className="text-3xl font-bold mb-6 text-primary">Send Us a Message</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">Full Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="John Doe"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">Email Address</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="john@example.com"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">Subject</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Inquiry about services"
                />
              </div>
              <div>
                <label className="block text-gray-700 mb-2 font-semibold">Message</label>
                <textarea
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
                  placeholder="Tell us how we can help..."
                />
              </div>
              <button type="submit" className="btn-primary w-full">
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Information */}
          <div>
            <div className="card mb-6">
              <h2 className="text-3xl font-bold mb-6 text-primary">Contact Information</h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <FaMapMarkerAlt className="text-2xl text-primary mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Address</h3>
                    <p className="text-gray-600">
                      100 Exchange Plaza<br />
                      Financial District<br />
                      Global City, GC 12345
                    </p>
                  </div>
                </div>

                <div className="flex items-start">
                  <FaPhone className="text-2xl text-primary mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Phone</h3>
                    <p className="text-gray-600">+1 (555) 123-4567</p>
                    <p className="text-gray-600">+1 (555) 123-4568</p>
                  </div>
                </div>

                <div className="flex items-start">
                  <FaEnvelope className="text-2xl text-primary mr-4 mt-1" />
                  <div>
                    <h3 className="font-semibold text-lg mb-1">Email</h3>
                    <p className="text-gray-600">info@eqfidere.com</p>
                    <p className="text-gray-600">support@eqfidere.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-primary text-white p-6 rounded-lg">
              <h3 className="text-2xl font-bold mb-4">Business Hours</h3>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span>Monday - Friday:</span>
                  <span>8:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday:</span>
                  <span>9:00 AM - 2:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday:</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Departments */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-light p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2 text-primary">Sales Inquiries</h3>
            <p className="text-gray-600 mb-3">
              For information about our products and services
            </p>
            <a href="mailto:sales@eqfidere.com" className="text-primary font-semibold hover:text-accent">
              sales@eqfidere.com
            </a>
          </div>

          <div className="bg-light p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2 text-primary">Technical Support</h3>
            <p className="text-gray-600 mb-3">
              For platform and technical assistance
            </p>
            <a href="mailto:support@eqfidere.com" className="text-primary font-semibold hover:text-accent">
              support@eqfidere.com
            </a>
          </div>

          <div className="bg-light p-6 rounded-lg text-center">
            <h3 className="text-xl font-semibold mb-2 text-primary">Listings Department</h3>
            <p className="text-gray-600 mb-3">
              For capital market listing inquiries
            </p>
            <a href="mailto:listings@eqfidere.com" className="text-primary font-semibold hover:text-accent">
              listings@eqfidere.com
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
