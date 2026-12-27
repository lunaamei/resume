export const siteConfig = {
  name: 'Luna Döring', title: 'Computational Neuroscientist',
  description: 'Bridging neuroscience, machine learning & human-centered technology.',
  email: 'ldoering@uni-osnabrueck.de', linkedin: 'https://www.linkedin.com/in/luna-döring-37041b1b8/', github: 'https://github.com/lunaamei', cv: `${import.meta.env.BASE_URL}cv/CV_Luna_Doering.pdf`,
  navigation: [{label:'About',href:'#about'},{label:'Experience',href:'#experience'},{label:'Projects',href:'#projects'},{label:'Skills',href:'#skills'},{label:'Get in touch',href:'#contact'}],
  colors: { background:'#FFFFFF', text:'#17191F', secondaryText:'#666873', sage:'#DCE8D5', lavender:'#DCCCF5', coral:'#FFA58F', border:'#EAEAEA' },
  animation: { duration: .55, stagger: .09, ease: [0.22,1,0.36,1] as const }
};
