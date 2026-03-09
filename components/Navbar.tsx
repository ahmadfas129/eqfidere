'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useSession, signOut } from 'next-auth/react';
import { FaBars, FaTimes, FaGlobe } from 'react-icons/fa';
import LanguageSelector from './LanguageSelector';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showLangSelector, setShowLangSelector] = useState(false);
  const t = useTranslations('nav');
  const { data: session } = useSession();

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <nav className="bg-primary text-white sticky top-0 z-50 shadow-lg">
      <div className="container-custom">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link href="/" className="text-2xl font-bold">
            EQFIDERE
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6">
            <Link href="/" className="hover:text-accent transition">
              {t('home')}
            </Link>
            <Link href="/markets" className="hover:text-accent transition">
              {t('markets')}
            </Link>
            <Link href="/services" className="hover:text-accent transition">
              {t('services')}
            </Link>
            <Link href="/listings" className="hover:text-accent transition">
              {t('listings')}
            </Link>
            <Link href="/analytics" className="hover:text-accent transition">
              {t('analytics')}
            </Link>
            <Link href="/insights" className="hover:text-accent transition">
              {t('insights')}
            </Link>
            <Link href="/pricing" className="hover:text-accent transition">
              {t('pricing')}
            </Link>
            <Link href="/contact" className="hover:text-accent transition">
              {t('contact')}
            </Link>

            {/* Language Selector */}
            <div className="relative">
              <button
                onClick={() => setShowLangSelector(!showLangSelector)}
                className="flex items-center space-x-1 hover:text-accent transition"
              >
                <FaGlobe />
              </button>
              {showLangSelector && (
                <div className="absolute right-0 mt-2">
                  <LanguageSelector onClose={() => setShowLangSelector(false)} />
                </div>
              )}
            </div>

            {/* Auth Links */}
            {session ? (
              <>
                {session.user.role === 'admin' && (
                  <Link
                    href="/admin/dashboard"
                    className="bg-accent px-4 py-2 rounded hover:bg-opacity-90 transition"
                  >
                    Admin
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  className="bg-secondary px-4 py-2 rounded hover:bg-opacity-90 transition"
                >
                  {t('dashboard')}
                </Link>
                <button
                  onClick={() => signOut()}
                  className="bg-red-600 px-4 py-2 rounded hover:bg-red-700 transition"
                >
                  {t('logout')}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="hover:text-accent transition"
                >
                  {t('login')}
                </Link>
                <Link
                  href="/signup"
                  className="bg-accent px-4 py-2 rounded hover:bg-opacity-90 transition"
                >
                  {t('signup')}
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={toggleMenu}
            className="md:hidden text-2xl"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link
              href="/"
              className="block hover:text-accent transition"
              onClick={toggleMenu}
            >
              {t('home')}
            </Link>
            <Link
              href="/markets"
              className="block hover:text-accent transition"
              onClick={toggleMenu}
            >
              {t('markets')}
            </Link>
            <Link
              href="/services"
              className="block hover:text-accent transition"
              onClick={toggleMenu}
            >
              {t('services')}
            </Link>
            <Link
              href="/listings"
              className="block hover:text-accent transition"
              onClick={toggleMenu}
            >
              {t('listings')}
            </Link>
            <Link
              href="/analytics"
              className="block hover:text-accent transition"
              onClick={toggleMenu}
            >
              {t('analytics')}
            </Link>
            <Link
              href="/insights"
              className="block hover:text-accent transition"
              onClick={toggleMenu}
            >
              {t('insights')}
            </Link>
            <Link
              href="/pricing"
              className="block hover:text-accent transition"
              onClick={toggleMenu}
            >
              {t('pricing')}
            </Link>
            <Link
              href="/contact"
              className="block hover:text-accent transition"
              onClick={toggleMenu}
            >
              {t('contact')}
            </Link>

            {session ? (
              <>
                {session.user.role === 'admin' && (
                  <Link
                    href="/admin/dashboard"
                    className="block bg-accent px-4 py-2 rounded"
                    onClick={toggleMenu}
                  >
                    Admin
                  </Link>
                )}
                <Link
                  href="/dashboard"
                  className="block bg-secondary px-4 py-2 rounded"
                  onClick={toggleMenu}
                >
                  {t('dashboard')}
                </Link>
                <button
                  onClick={() => {
                    signOut();
                    toggleMenu();
                  }}
                  className="block w-full text-left bg-red-600 px-4 py-2 rounded"
                >
                  {t('logout')}
                </button>
              </>
            ) : (
              <>
                <Link
                  href="/login"
                  className="block hover:text-accent transition"
                  onClick={toggleMenu}
                >
                  {t('login')}
                </Link>
                <Link
                  href="/signup"
                  className="block bg-accent px-4 py-2 rounded"
                  onClick={toggleMenu}
                >
                  {t('signup')}
                </Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  );
}
