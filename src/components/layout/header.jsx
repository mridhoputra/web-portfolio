'use client';

import { useEffect, useState } from 'react';
import { Check, ChevronDown, Menu, X } from 'lucide-react';
import { RiEarthLine } from 'react-icons/ri';
import { usePathname } from 'next/navigation';

import {
  Drawer,
  DrawerTrigger,
  DrawerContent,
  DrawerClose,
} from '@/components/navigation/drawer';

import { mergeClasses } from '@/lib/utils';

import useWindowSize from '@/hooks/use-window-size';
import useScroll from '@/hooks/use-scroll';

import Link from '@/components/navigation/link';
import IconButton from '@/components/general/icon-button';
import DownloadCV from '@/components/general/download-cv';
import Typography from '@/components/general/typography';
import { getMessages } from '@/i18n/content';

const Logo = () => (
  <div className="flex items-center gap-2">
    <div className="h-2.5 w-2.5 rounded-full bg-blue-500" />

    <Typography
      variant="body1"
      className="font-semibold tracking-[-0.02em] text-gray-900"
    >
      Portfolio
    </Typography>
  </div>
);

const LanguageSwitcher = ({ lang, pathname, mobile = false, onSelect }) => {
  const [isOpen, setIsOpen] = useState(false);
  const languages = [
    { code: 'id', label: 'Bahasa Indonesia', shortLabel: 'Indonesia' },
    { code: 'en', label: 'English', shortLabel: 'English' },
  ];

  if (mobile) {
    return (
      <div className="rounded-2xl border border-gray-200 bg-white p-4">
        <div className="mb-3 flex items-center gap-2 text-sm font-medium text-gray-500">
          <RiEarthLine className="h-4 w-4" aria-hidden="true" />
          Bahasa / Language
        </div>
        <div className="grid grid-cols-2 gap-2">
          {languages.map((language) => {
            const href = pathname?.replace(/^\/(id|en)(?=\/|$)/, `/${language.code}`) || `/${language.code}`;
            const selected = lang === language.code;
            return selected ? (
              <span key={language.code} aria-current="page" className="flex items-center justify-center gap-2 rounded-xl bg-gray-900 px-3 py-2.5 text-sm font-medium text-white">
                <Check className="h-4 w-4" />{language.shortLabel}
              </span>
            ) : (
              <Link key={language.code} href={href} noCustomization onClick={onSelect} className="flex items-center justify-center rounded-xl border border-gray-200 px-3 py-2.5 text-sm font-medium text-gray-700 transition hover:bg-gray-50">
                {language.shortLabel}
              </Link>
            );
          })}
        </div>
      </div>
    );
  }

  const otherLanguage = languages.find((language) => language.code !== lang);
  const alternatePath = pathname?.replace(/^\/(id|en)(?=\/|$)/, `/${otherLanguage.code}`) || `/${otherLanguage.code}`;

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={`Language: ${lang === 'id' ? 'Bahasa Indonesia' : 'English'}`}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
        className="inline-flex h-9 items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 text-sm font-medium text-gray-700 shadow-sm transition hover:border-gray-300 hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <RiEarthLine className="h-4 w-4 text-gray-500" aria-hidden="true" />
        {lang === 'id' ? 'Indonesia' : 'English'}
        <ChevronDown className={`h-4 w-4 text-gray-400 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="absolute right-0 top-full z-50 mt-2 w-52 rounded-2xl border border-gray-200 bg-white p-1.5 shadow-xl ring-1 ring-black/5">
          {languages.map((language) => {
            const selected = lang === language.code;
            const href = pathname?.replace(/^\/(id|en)(?=\/|$)/, `/${language.code}`) || `/${language.code}`;
            return selected ? (
              <div key={language.code} aria-current="page" className="flex items-center justify-between rounded-xl bg-gray-50 px-3 py-2.5 text-sm font-medium text-gray-900">
                {language.label}<Check className="h-4 w-4 text-blue-600" />
              </div>
            ) : (
              <Link key={language.code} href={href} noCustomization onClick={() => setIsOpen(false)} className="block rounded-xl px-3 py-2.5 text-sm text-gray-600 transition hover:bg-gray-50 hover:text-gray-900">
                {language.label}
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
};

const Header = ({ lang = 'id' }) => {
  const pathname = usePathname();
  const activeLang = pathname?.match(/^\/(id|en)(?:\/|$)/)?.[1] || lang;
  const t = getMessages(activeLang);
  const navLinks = t.nav.map((label, index) => ({ label, href: ['#about', '#skills', '#experience', '#work', '#contact'][index] }));
  const scrolled = useScroll(40);

  const [isOpen, setIsOpen] = useState(false);

  const size = useWindowSize();

  // close sidebar if open in screen size < 768px
  useEffect(() => {
    if (size?.width && size?.width > 767 && isOpen) {
      setIsOpen(false);
    }
  }, [size, isOpen]);

  return (
    <header
      className={mergeClasses(
        'sticky top-0 z-30 w-full border-b border-transparent bg-gray transition-all duration-300 max-md:border-gray-100',
        scrolled
          ? 'bg-gray/80 backdrop-blur-xl md:border-gray-100'
          : ''
      )}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-5 md:px-8">
        <Link href={`/${activeLang}`} noCustomization>
          <Logo />
        </Link>

        <div className="hidden items-center gap-6 md:flex">
          <ul className="flex list-none items-center gap-8">
            {navLinks.map((link, index) => (
              <li key={index}>
                <Link
                  href={link.href}
                  className="text-[15px] font-medium text-gray-600 transition-colors hover:text-gray-900"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="h-6 w-px bg-gray-200" />

          <div className="flex items-center gap-4">
            <LanguageSwitcher lang={activeLang} pathname={pathname} />
            <DownloadCV lang={activeLang} />
          </div>
        </div>

        <Drawer open={isOpen} onOpenChange={setIsOpen}>
          <DrawerTrigger asChild className="flex md:hidden">
            <IconButton>
              <Menu />
            </IconButton>
          </DrawerTrigger>

          <DrawerContent>
            <div className="flex items-center justify-between border-b border-gray-100 p-4">
              <Logo />

              <DrawerClose asChild>
                <IconButton>
                  <X />
                </IconButton>
              </DrawerClose>
            </div>

            <div className="border-b border-gray-100 p-4">
              <ul className="flex list-none flex-col gap-5">
                {navLinks.map((link, index) => (
                  <li key={index}>
                    <Link
                      href={link.href}
                      className="text-base font-medium"
                      onClick={() => {
                        const timeoutId = setTimeout(() => {
                          setIsOpen(false);
                          clearTimeout(timeoutId);
                        }, 500);
                      }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-4 p-4">
              <div className="flex flex-col gap-4">
                <LanguageSwitcher lang={activeLang} pathname={pathname} mobile onSelect={() => setIsOpen(false)} />
                <DownloadCV lang={activeLang} />
              </div>
            </div>
          </DrawerContent>
        </Drawer>
      </div>
    </header>
  );
};

export default Header;
