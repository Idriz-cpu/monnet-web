// Build-Umgebung. Netlify setzt CONTEXT (z. B. "deploy-preview").
// isPreview: Netlify-Vorschau, nie indexiert, zeigt die gekennzeichneten Beispiel-Referenzen.
// noindex: zusätzlich für Testversionen beim Hoster (NOINDEX=1), dort ohne Beispiel-Referenzen.
// Für den echten Live-Build (Hoster) ist alles aus.
const ctx = process.env.CONTEXT ?? '';
export const isPreview = ctx === 'deploy-preview' || ctx === 'branch-deploy';
export const noindex = isPreview || process.env.NOINDEX === '1';
export const showExamples = isPreview || process.env.SHOW_EXAMPLES === '1';
