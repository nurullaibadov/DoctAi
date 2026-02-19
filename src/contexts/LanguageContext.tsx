import React, { createContext, useContext, useState } from 'react';

type Language = 'en' | 'fr' | 'es';

const translations: Record<Language, Record<string, string>> = {
  en: {
    'nav.home': 'Home',
    'nav.features': 'Features',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'hero.title': 'Find Your Perfect Doctor',
    'hero.subtitle': 'AI-powered healthcare matching that connects you with the right specialist in seconds',
    'hero.cta': 'Get Started',
    'hero.secondary': 'Learn More',
    'features.title': 'Powered by Intelligence',
    'features.subtitle': 'Our AI analyzes thousands of data points to find your ideal healthcare match',
    'features.ai.title': 'AI Matching',
    'features.ai.desc': 'Smart algorithms analyze your needs and match you with the perfect specialist',
    'features.instant.title': 'Instant Results',
    'features.instant.desc': 'Get matched with top doctors in under 30 seconds',
    'features.secure.title': 'Secure & Private',
    'features.secure.desc': 'Your health data is encrypted with military-grade security',
    'features.global.title': 'Global Network',
    'features.global.desc': 'Access to over 50,000 verified doctors worldwide',
    'features.reviews.title': 'Verified Reviews',
    'features.reviews.desc': 'Real patient reviews to help you make informed decisions',
    'features.support.title': '24/7 Support',
    'features.support.desc': 'Round-the-clock assistance for all your healthcare needs',
    'how.title': 'How It Works',
    'how.subtitle': 'Three simple steps to better healthcare',
    'how.step1.title': 'Describe Your Needs',
    'how.step1.desc': 'Tell our AI about your symptoms or the specialist you need',
    'how.step2.title': 'AI Analysis',
    'how.step2.desc': 'Our engine processes your input and finds the best matches',
    'how.step3.title': 'Book Instantly',
    'how.step3.desc': 'Choose your doctor and book an appointment in one click',
    'cta.title': 'Ready to Find Your Doctor?',
    'cta.subtitle': 'Join thousands of patients who found their perfect healthcare match',
    'cta.button': 'Start Now — It\'s Free',
    'footer.rights': 'All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'auth.login': 'Sign In',
    'auth.register': 'Create Account',
    'auth.forgot': 'Forgot Password',
    'auth.email': 'Email',
    'auth.password': 'Password',
    'auth.name': 'Full Name',
    'auth.confirm': 'Confirm Password',
    'auth.remember': 'Remember me',
    'auth.noAccount': 'Don\'t have an account?',
    'auth.hasAccount': 'Already have an account?',
    'auth.resetDesc': 'Enter your email and we\'ll send you a reset link',
    'auth.reset': 'Send Reset Link',
    'auth.backToLogin': 'Back to Login',
    'admin.dashboard': 'Dashboard',
    'admin.users': 'Users',
    'admin.doctors': 'Doctors',
    'admin.appointments': 'Appointments',
    'admin.analytics': 'Analytics',
    'admin.settings': 'Settings',
    'admin.totalUsers': 'Total Users',
    'admin.totalDoctors': 'Total Doctors',
    'admin.totalAppointments': 'Appointments',
    'admin.revenue': 'Revenue',
  },
  fr: {
    'nav.home': 'Accueil',
    'nav.features': 'Fonctionnalités',
    'nav.about': 'À propos',
    'nav.contact': 'Contact',
    'nav.login': 'Connexion',
    'nav.register': 'S\'inscrire',
    'hero.title': 'Trouvez Votre Médecin Idéal',
    'hero.subtitle': 'Correspondance IA qui vous connecte au bon spécialiste en quelques secondes',
    'hero.cta': 'Commencer',
    'hero.secondary': 'En savoir plus',
    'features.title': 'Propulsé par l\'Intelligence',
    'features.subtitle': 'Notre IA analyse des milliers de données pour trouver votre correspondance idéale',
    'features.ai.title': 'Correspondance IA',
    'features.ai.desc': 'Des algorithmes intelligents analysent vos besoins',
    'features.instant.title': 'Résultats Instantanés',
    'features.instant.desc': 'Trouvez les meilleurs médecins en moins de 30 secondes',
    'features.secure.title': 'Sécurisé & Privé',
    'features.secure.desc': 'Vos données sont chiffrées avec une sécurité de niveau militaire',
    'features.global.title': 'Réseau Mondial',
    'features.global.desc': 'Accès à plus de 50 000 médecins vérifiés dans le monde',
    'features.reviews.title': 'Avis Vérifiés',
    'features.reviews.desc': 'De vrais avis de patients pour vous aider',
    'features.support.title': 'Support 24/7',
    'features.support.desc': 'Assistance permanente pour tous vos besoins',
    'how.title': 'Comment Ça Marche',
    'how.subtitle': 'Trois étapes simples vers une meilleure santé',
    'how.step1.title': 'Décrivez Vos Besoins',
    'how.step1.desc': 'Dites à notre IA vos symptômes ou le spécialiste recherché',
    'how.step2.title': 'Analyse IA',
    'how.step2.desc': 'Notre moteur traite votre demande et trouve les meilleures correspondances',
    'how.step3.title': 'Réservez Instantanément',
    'how.step3.desc': 'Choisissez votre médecin et réservez en un clic',
    'cta.title': 'Prêt à Trouver Votre Médecin?',
    'cta.subtitle': 'Rejoignez des milliers de patients satisfaits',
    'cta.button': 'Commencer — C\'est Gratuit',
    'footer.rights': 'Tous droits réservés.',
    'footer.privacy': 'Politique de Confidentialité',
    'footer.terms': 'Conditions d\'Utilisation',
    'auth.login': 'Se Connecter',
    'auth.register': 'Créer un Compte',
    'auth.forgot': 'Mot de Passe Oublié',
    'auth.email': 'Email',
    'auth.password': 'Mot de passe',
    'auth.name': 'Nom Complet',
    'auth.confirm': 'Confirmer le mot de passe',
    'auth.remember': 'Se souvenir de moi',
    'auth.noAccount': 'Pas de compte?',
    'auth.hasAccount': 'Déjà un compte?',
    'auth.resetDesc': 'Entrez votre email pour recevoir un lien de réinitialisation',
    'auth.reset': 'Envoyer le Lien',
    'auth.backToLogin': 'Retour à la Connexion',
    'admin.dashboard': 'Tableau de Bord',
    'admin.users': 'Utilisateurs',
    'admin.doctors': 'Médecins',
    'admin.appointments': 'Rendez-vous',
    'admin.analytics': 'Analytique',
    'admin.settings': 'Paramètres',
    'admin.totalUsers': 'Utilisateurs',
    'admin.totalDoctors': 'Médecins',
    'admin.totalAppointments': 'Rendez-vous',
    'admin.revenue': 'Revenus',
  },
  es: {
    'nav.home': 'Inicio',
    'nav.features': 'Funciones',
    'nav.about': 'Acerca de',
    'nav.contact': 'Contacto',
    'nav.login': 'Iniciar Sesión',
    'nav.register': 'Registrarse',
    'hero.title': 'Encuentra Tu Médico Perfecto',
    'hero.subtitle': 'IA que te conecta con el especialista adecuado en segundos',
    'hero.cta': 'Empezar',
    'hero.secondary': 'Más Información',
    'features.title': 'Impulsado por Inteligencia',
    'features.subtitle': 'Nuestra IA analiza miles de datos para encontrar tu coincidencia ideal',
    'features.ai.title': 'Coincidencia IA',
    'features.ai.desc': 'Algoritmos inteligentes analizan tus necesidades',
    'features.instant.title': 'Resultados Instantáneos',
    'features.instant.desc': 'Encuentra los mejores médicos en menos de 30 segundos',
    'features.secure.title': 'Seguro y Privado',
    'features.secure.desc': 'Tus datos están cifrados con seguridad militar',
    'features.global.title': 'Red Global',
    'features.global.desc': 'Acceso a más de 50.000 médicos verificados en todo el mundo',
    'features.reviews.title': 'Reseñas Verificadas',
    'features.reviews.desc': 'Reseñas reales de pacientes para ayudarte',
    'features.support.title': 'Soporte 24/7',
    'features.support.desc': 'Asistencia permanente para todas tus necesidades',
    'how.title': 'Cómo Funciona',
    'how.subtitle': 'Tres simples pasos hacia una mejor salud',
    'how.step1.title': 'Describe Tus Necesidades',
    'how.step1.desc': 'Dile a nuestra IA tus síntomas o el especialista que buscas',
    'how.step2.title': 'Análisis IA',
    'how.step2.desc': 'Nuestro motor procesa tu solicitud y encuentra las mejores coincidencias',
    'how.step3.title': 'Reserva al Instante',
    'how.step3.desc': 'Elige tu médico y reserva con un clic',
    'cta.title': '¿Listo para Encontrar Tu Médico?',
    'cta.subtitle': 'Únete a miles de pacientes satisfechos',
    'cta.button': 'Empezar — Es Gratis',
    'footer.rights': 'Todos los derechos reservados.',
    'footer.privacy': 'Política de Privacidad',
    'footer.terms': 'Términos de Servicio',
    'auth.login': 'Iniciar Sesión',
    'auth.register': 'Crear Cuenta',
    'auth.forgot': 'Olvidé mi Contraseña',
    'auth.email': 'Correo electrónico',
    'auth.password': 'Contraseña',
    'auth.name': 'Nombre Completo',
    'auth.confirm': 'Confirmar contraseña',
    'auth.remember': 'Recordarme',
    'auth.noAccount': '¿No tienes cuenta?',
    'auth.hasAccount': '¿Ya tienes cuenta?',
    'auth.resetDesc': 'Ingresa tu email para recibir un enlace de restablecimiento',
    'auth.reset': 'Enviar Enlace',
    'auth.backToLogin': 'Volver al Inicio de Sesión',
    'admin.dashboard': 'Panel',
    'admin.users': 'Usuarios',
    'admin.doctors': 'Médicos',
    'admin.appointments': 'Citas',
    'admin.analytics': 'Analítica',
    'admin.settings': 'Configuración',
    'admin.totalUsers': 'Usuarios Totales',
    'admin.totalDoctors': 'Médicos Totales',
    'admin.totalAppointments': 'Citas',
    'admin.revenue': 'Ingresos',
  },
};

const languageNames: Record<Language, string> = {
  en: 'EN',
  fr: 'FR',
  es: 'ES',
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  languages: { code: Language; name: string }[];
}

const LanguageContext = createContext<LanguageContextType>({
  language: 'en',
  setLanguage: () => {},
  t: (key) => key,
  languages: [],
});

export const useLanguage = () => useContext(LanguageContext);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      return (localStorage.getItem('docia-lang') as Language) || 'en';
    }
    return 'en';
  });

  const handleSetLanguage = (lang: Language) => {
    setLanguage(lang);
    localStorage.setItem('docia-lang', lang);
  };

  const t = (key: string) => translations[language][key] || key;

  const languages = Object.entries(languageNames).map(([code, name]) => ({
    code: code as Language,
    name,
  }));

  return (
    <LanguageContext.Provider value={{ language, setLanguage: handleSetLanguage, t, languages }}>
      {children}
    </LanguageContext.Provider>
  );
};
