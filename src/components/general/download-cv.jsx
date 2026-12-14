'use client';

import Button from '@/components/general/button';
import { cvFiles, getMessages } from '@/i18n/content';

const DownloadCV = ({ lang = 'id' }) => {
  const t = getMessages(lang);
  return (
    <Button asChild>
      <a href={cvFiles[lang] || cvFiles.id} target="_blank" rel="noopener noreferrer" download>
        {t.download}
      </a>
    </Button>
  );
};

export default DownloadCV;
