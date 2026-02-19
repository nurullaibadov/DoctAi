import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import { MessageSquare, Cpu, CalendarCheck } from 'lucide-react';

const steps = [
  { icon: MessageSquare, key: 'step1', num: '01' },
  { icon: Cpu, key: 'step2', num: '02' },
  { icon: CalendarCheck, key: 'step3', num: '03' },
];

const HowItWorksSection = () => {
  const { t } = useLanguage();

  return (
    <section id="how" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-display font-bold mb-4">
            <span className="gradient-text">{t('how.title')}</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">{t('how.subtitle')}</p>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center gap-8 max-w-5xl mx-auto">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.key}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2 }}
                className="flex-1 text-center glass rounded-2xl p-8 relative"
              >
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full gradient-primary flex items-center justify-center text-sm font-bold text-primary-foreground glow-sm">
                  {step.num}
                </div>
                <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mx-auto mb-5 mt-2">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-display font-semibold mb-2 text-foreground">
                  {t(`how.${step.key}.title`)}
                </h3>
                <p className="text-sm text-muted-foreground">{t(`how.${step.key}.desc`)}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;
