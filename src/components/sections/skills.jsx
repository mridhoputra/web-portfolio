import { TECHNOLOGIES } from '@/data/technologies';

import Tag from '@/components/data-display/tag';
import TechDetails from '@/components/data-display/tech-details';
import Typography from '@/components/general/typography';
import Container from '@/components/layout/container';
import { getMessages } from '@/i18n/content';

const SkillsSection = ({ lang = 'id' }) => {
  const t = getMessages(lang);
  return (
    <Container id="skills">
      <div className="flex flex-col items-center gap-4">
        <div className="self-center">
          <Tag label={t.skills} />
        </div>

        <Typography
          variant="subtitle"
          className="max-w-2xl text-center leading-relaxed"
        >
          {t.skillsDesc}
        </Typography>
      </div>

      <div className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
        {TECHNOLOGIES.map((technology, index) => (
          <TechDetails
            {...technology}
            key={index}
          />
        ))}
      </div>
    </Container>
  );
};

export default SkillsSection;
