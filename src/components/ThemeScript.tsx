export function ThemeScript() {
  const script = `(function(){try{var stored=localStorage.getItem('theme');var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var isDark=stored==='dark'||(stored!=='light'&&prefersDark);var root=document.documentElement;if(isDark){root.classList.add('dark');root.style.colorScheme='dark';}else{root.classList.remove('dark');root.style.colorScheme='light';}var lang=localStorage.getItem('site-lang');if(lang==='hi'){root.lang='hi-IN';}}catch(e){}})();`;

  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
