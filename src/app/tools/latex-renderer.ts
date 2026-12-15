let renderer: Promise<typeof import('katex')> | undefined;

export function loadLatexRenderer(): Promise<typeof import('katex')> {
  renderer ??= (async () => {
    const stylesheet = new Promise<void>((resolve, reject) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = new URL('katex/katex.min.css', document.baseURI).href;
      link.onload = () => resolve();
      link.onerror = () => {
        link.remove();
        reject(new Error('Não foi possível carregar os estilos de fórmulas.'));
      };
      document.head.append(link);
    });
    const [katex] = await Promise.all([import('katex'), stylesheet]);
    return katex;
  })().catch((error) => {
    renderer = undefined;
    throw error;
  });
  return renderer;
}
