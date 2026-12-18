// Build-Umgebung. Netlify setzt CONTEXT (z. B. "deploy-preview"). Vorschauen werden nie indexiert
// und zeigen die gekennzeichneten Beispiel-Referenzen. Für den echten Live-Build (Hoster) ist beides aus.
const ctx = process.env.CONTEXT ?? '';
export const isPreview = ctx === 'deploy-preview' || ctx === 'branch-deploy' || process.env.NOINDEX === '1';
export const showExamples = isPreview || process.env.SHOW_EXAMPLES === '1';
