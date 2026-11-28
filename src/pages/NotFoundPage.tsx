import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

export default function NotFoundPage() {
  const { lang, t } = useLanguage();

  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center space-y-4">
      <p className="font-mono text-sm font-bold text-primary">404</p>
      <h1 className="text-3xl font-bold">
        {lang === 'bn' ? 'পৃষ্ঠাটি পাওয়া যায়নি' : 'Page not found'}
      </h1>
      <p className="text-sm text-muted-foreground">
        {lang === 'bn'
          ? 'আপনি যে ঠিকানায় যেতে চাইছেন তা খুঁজে পাওয়া যায়নি।'
          : 'The storefront route you requested does not exist.'}
      </p>
      <Link
        to="/"
        className="inline-flex items-center gap-2 h-10 px-6 rounded-full bg-foreground text-background text-sm font-semibold hover:bg-primary hover:text-primary-foreground transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>{t('home')}</span>
      </Link>
    </div>
  );
}
