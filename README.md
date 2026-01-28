# testtoutou — Site Analyzer

Petite application React (Vite + TypeScript) pour tester un analyseur de site avec une API simulée.

## Démarrer en local

```bash
npm install
npm run dev
npm test
```

## Fonctionnalités

- Champ URL + profil d'analyse (Rapide / Standard / Complet)
- Options SEO / Performance / Accessibilité / Liens
- Historique local (10 dernières analyses)
- États complets : idle, loading, success, error
- API simulée avec cas OK / WARN / 400 / 500 / timeout

## Notes

- L'URL `https://example.com` fournit un rapport réaliste immédiat.
- Une URL contenant `timeout` simule un délai dépassé.
- Une URL contenant `invalid` simule un rejet serveur.
# testtoutou

NightDev du 28 janvier run test OK
