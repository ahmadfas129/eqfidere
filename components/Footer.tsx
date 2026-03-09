'use client';

import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { FaLinkedin, FaTwitter, FaFacebook } from 'react-icons/fa';

export default function Footer() {
  const t = useTranslations('footer');

  return (
    <footer className="bg-dark text-white py-12">
      <div className="container-custom">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-2xl font-bold mb-4">EQFIDERE</h3>
            <p className="text-gray-400 mb-4">
              {t('description')}
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-2xl hover:text-accent transition">
                <FaLinkedin />
              </a>
              <a href="#" className="text-2xl hover:text-accent transition">
                <FaTwitter />
              </a>
              <a href="#" className="text-2xl hover:text-accent transition">
                <FaFacebook />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('quickLinks')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-gray-400 hover:text-accent transition">
                  {t('about')}
                </Link>
              </li>
              <li>
                <Link href="/markets" className="text-gray-400 hover:text-accent transition">
                  Markets
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-accent transition">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-accent transition">
                  {t('contact')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="text-lg font-semibold mb-4">{t('legal')}</h4>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-gray-400 hover:text-accent transition">
                  {t('privacy')}
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-gray-400 hover:text-accent transition">
                  {t('terms')}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center text-gray-400">
          <p>{t('copyright')}</p>
        </div>
      </div>
    </footer>
  );
}
