export const languages = {
    pt: 'PT',
    en: 'EN'
};

export const defaultLang = 'pt';

export const ui = {
    pt: {
        'nav.about' : 'Sobre',
        'nav.projects': 'Projetos',
        'nav.contact': 'Contato',
    },
    en: {
        'nav.about' : 'About',
        'nav.projects': 'Projects',
        'nav.contact': 'Contact',
    },
} as const;

export function useTranslations(lang: keyof typeof ui){
    return function t(key: keyof (typeof ui)[typeof defaultLang]) {
        return ui[lang][key] || ui[defaultLang][key];
    };
}