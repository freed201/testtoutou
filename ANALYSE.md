# Analyse de la Webapp "Site Analyzer"

## Vue d'ensemble

Cette webapp est un **analyseur de sites web** construit avec React et TypeScript. Elle permet de tester et simuler l'analyse de diverses métriques d'un site web (SEO, Performance, Accessibilité, Liens) avec une API mock et une gestion réaliste des erreurs.

## Stack Technique

| Catégorie | Technologies |
|-----------|--------------|
| **Framework** | React 19.2.0 |
| **Langage** | TypeScript 5.9.3 |
| **Build Tool** | Vite 7.2.4 |
| **Tests** | Vitest + React Testing Library |
| **Styling** | CSS avec variables CSS |

## Structure du Projet

```
/repo
├── src/
│   ├── app/
│   │   ├── App.tsx          # Composant principal avec gestion d'état
│   │   └── App.css          # Styles de l'application
│   ├── components/
│   │   ├── UrlForm.tsx      # Formulaire de saisie URL
│   │   ├── OptionsPanel.tsx # Options d'analyse (checkboxes)
│   │   ├── ReportView.tsx   # Affichage du rapport
│   │   ├── ErrorBox.tsx     # Affichage des erreurs
│   │   └── HistoryList.tsx  # Historique des analyses
│   ├── api/
│   │   ├── types.ts         # Définitions de types API
│   │   ├── client.ts        # Client API
│   │   └── mock/
│   │       └── analyzer.ts  # Implémentation mock de l'API
│   ├── utils/
│   │   ├── validateUrl.ts   # Validation d'URL
│   │   └── storage.ts       # Gestion localStorage
│   ├── __tests__/           # Tests unitaires et d'intégration
│   ├── main.tsx             # Point d'entrée React
│   └── index.css            # Styles globaux
├── index.html               # Point d'entrée HTML
├── package.json
├── vite.config.ts
└── tsconfig.json
```

## Fonctionnalités Principales

### 1. Analyse de Site Web
- **Saisie d'URL** avec validation en temps réel
- **3 profils d'analyse** :
  - Quick (600ms)
  - Standard (1200ms)
  - Full (2000ms)

### 2. Options d'Analyse Modulaires
- **SEO** : Titre, Meta Description, H1, Canonical, Robots, Sitemap
- **Performance** : TTFB, LCP, CLS, Score de performance
- **Accessibilité** : Score avec détection des problèmes
- **Liens** : Liens internes/externes, détection des liens cassés

### 3. Système de Recommandations
- Recommandations avec niveaux de priorité (P0, P1, P2)
- Génération contextuelle basée sur les résultats

### 4. Gestion d'État
- États : `idle` → `loading` → `success` / `error`
- Validation d'URL avec feedback utilisateur
- Historique des 10 dernières analyses (localStorage)

## API Mock

L'application utilise une API mock qui simule différents scénarios :

| URL contenant | Comportement |
|---------------|--------------|
| `timeout` | Erreur de timeout |
| `invalid` | Rejet serveur (400) |
| `warn` | Statut warning avec métadonnées manquantes |
| Profil `full` | 10% de chance d'erreur 500 |
| Par défaut | Réponse réaliste pour example.com |

### Types de Réponse

```typescript
AnalyzeReport {
  url: string
  timestamp: string
  durationMs: number
  status: 'OK' | 'WARN' | 'FAIL'
  seo?: SeoReport
  performance?: PerformanceReport
  accessibility?: AccessibilityReport
  links?: LinkReport
  recommendations: Recommendation[]
}
```

### Codes d'Erreur
- `INVALID_URL` : URL mal formée
- `SERVER_ERROR` : Erreur serveur
- `TIMEOUT` : Délai d'attente dépassé

## Stockage des Données

- **Méthode** : localStorage du navigateur
- **Clé** : `'site-analyzer-history'`
- **Limite** : 10 entrées maximum (FIFO)
- **Données stockées** : ID, URL, profil, statut, timestamp, durée

## Expérience Utilisateur

- Bouton de chargement rapide d'URL exemple
- Messages d'erreur en temps réel
- État de chargement avec spinner et barre de progression
- Fonctionnalité de retry pour les erreurs timeout
- Design responsive avec support mobile
- Fonctionnalités d'accessibilité (labels ARIA, HTML sémantique)

## Tests

La suite de tests couvre :
- Validation du formulaire (format URL)
- Flux d'analyse complet (succès, erreurs serveur, timeouts)
- Persistance de l'historique (intégration localStorage)
- Gestion des erreurs (400, 500, timeout)

**Commandes** :
```bash
npm run dev      # Démarrer le serveur de développement
npm run build    # Build de production
npm run test     # Lancer les tests
npm run lint     # Vérification ESLint
```

## Qualité du Code

- TypeScript strict mode activé
- ESLint configuré pour React hooks
- Architecture composants modulaire
- Séparation claire des responsabilités (API, UI, Utils)
- Interface entièrement en français

## Points Forts

1. **Architecture propre** : Séparation claire entre composants, API et utilitaires
2. **Typage fort** : TypeScript strict avec types bien définis
3. **Accessibilité** : Labels ARIA et HTML sémantique
4. **Tests complets** : Couverture des scénarios principaux
5. **UX soignée** : Feedback utilisateur, états de chargement, gestion d'erreurs
6. **Code maintenable** : Composants réutilisables et bien structurés

## Dépendances Principales

### Production
- `react` ^19.2.0
- `react-dom` ^19.2.0

### Développement
- `vite` ^7.2.4
- `typescript` ~5.9.3
- `vitest` ^3.1.1
- `@testing-library/react` ^16.1.0
- `eslint` ^9.39.1
