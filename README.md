# ✨ Points Magiques

Un compteur de **bons et mauvais points** dans l'esprit des points de maison de
Poudlard, pour suivre les points donnés à un enfant. Léger, joli, animé, et
installable sur Android.

## Ce que ça fait

- Un grand compteur de points avec animation (le nombre compte vers le haut/bas).
- **Bon point** ✨ : le compteur passe au vert, des étoiles jaillissent.
- **Mauvais point** : le compteur passe au rouge, la carte tremble.
- Saisie d'une **raison** + choix du nombre de points, avec des raccourcis (chips).
- **Historique** complet, chaque ligne supprimable (en cas d'erreur).
- **Boutique de récompenses** 🎁 : échange des points contre des récompenses. Le
  bouton « Échanger » s'active quand il y a assez de points. Ajoute/supprime tes
  propres récompenses (nom + coût).
- Le **prénom** est modifiable : clique sur le titre pour l'éditer.
- Tout est **sauvegardé en local** (localStorage) — rien n'est envoyé en ligne.

## Lancer en local

C'est un site statique, aucune dépendance, aucun build.

```bash
# n'importe quel serveur statique ; python suffit
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

> Ouvrir `index.html` directement (`file://`) marche aussi, mais le service
> worker (mode hors-ligne / installable) ne s'active que via `http(s)://`.

## Installer sur Android (PWA)

L'app est une **PWA** (`manifest.json` + `sw.js`) :

1. Héberge le dossier sur du HTTPS (GitHub Pages, Netlify, Vercel… tout marche, c'est statique).
2. Ouvre l'URL dans Chrome sur Android → menu **⋮ → « Ajouter à l'écran d'accueil »**.
3. Elle s'ouvre en plein écran comme une vraie app, et fonctionne hors-ligne.

### Vrai `.apk` plus tard

Le code étant un simple site, l'empaqueter ne demande aucune réécriture :

- **PWABuilder** (https://www.pwabuilder.com) : colle l'URL, télécharge un APK signé. Le plus rapide.
- **Capacitor** : `npm i -g @capacitor/cli`, `npx cap init`, copier les fichiers
  dans `www/`, `npx cap add android`, `npx cap open android`. Utile si tu veux
  ajouter des fonctions natives (notifications, etc.) un jour.

## Fichiers

| Fichier         | Rôle                                   |
|-----------------|----------------------------------------|
| `index.html`    | Toute l'app (HTML + CSS + JS inline)   |
| `manifest.json` | Métadonnées PWA (nom, couleurs, icône) |
| `sw.js`         | Service worker (cache hors-ligne)      |
| `icon.svg`      | Icône de l'app                         |

## Modèle de données

Tout est un **registre de transactions** dans `localStorage`, clé `points-magiques` :

```json
{
  "name": "Ma Princesse",
  "entries": [
    { "id": "ab12cd3", "delta": 1,  "reason": "Chambre rangée", "ts": 1719500000000 },
    { "id": "ef45gh6", "delta": -1, "reason": "Caprice",        "ts": 1719500050000 },
    { "id": "ij78kl9", "delta": -5, "reason": "🎁 Glace",        "ts": 1719500090000 }
  ],
  "rewards": [
    { "id": "r1", "label": "🍦 Glace", "cost": 5 }
  ]
}
```

Le **total = somme des `delta`**. Un bon point = `delta` positif, un mauvais ou
une récompense échangée = négatif.

## Récompenses

**Une récompense échangée est simplement une entrée négative** dans le même
registre — elle apparaît dans l'historique avec le préfixe 🎁. Trois récompenses
par défaut sont fournies ; modifie-les directement dans `index.html`
(`DEFAULT_REWARDS`) ou ajoute/supprime-les depuis la boutique dans l'app.
