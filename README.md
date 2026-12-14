# Burst Legends (nom de travail) – appli mobile

Prototype de combat de toupies en temps réel, emballé avec Capacitor pour Android et iOS.
Le jeu tourne entièrement hors ligne : three.js et les modèles 3D sont embarqués.

## Structure
- `src/index.html` : le jeu (source unique, aussi publiée en page web de test).
- `src/parts.js` : modèles 3D des pièces (glb en base64), générés depuis `toupies-3d/parts`.
- `scripts/build.mjs` : copie `src/` dans `www/` en remplaçant three.js du CDN par une copie locale.
- `android/`, `ios/` : projets natifs générés par Capacitor (orientation portrait verrouillée).
- `capacitor.config.json` : identifiant d'appli provisoire `com.burstlegends.prototype` (à changer avant publication).

## Prérequis
- Node.js 24 ou plus (exigé par Capacitor 9).
- Android : Android Studio (avec le SDK Android et un JDK 21).
- iOS : un Mac avec Xcode (impossible de compiler iOS depuis Windows).

## Lancer sur un téléphone Android
```
npm install
npm run android
```
Android Studio s'ouvre : brancher le téléphone en USB (mode développeur + débogage USB activés), puis bouton ▶ Run.
Pour un APK à partager : Build > Build App Bundle(s) / APK(s) > Build APK(s).

## Lancer sur iPhone (Mac uniquement)
```
npm install
npm run ios
```

## Tester dans le navigateur
```
npm install
npm run build
npm run serve
```
puis ouvrir http://localhost:8080.

## Mettre à jour les modèles 3D
Quand le fil 3D livre de nouveaux `.glb` dans `toupies-3d/parts/`, régénérer `src/parts.js`
avec `node scripts/parts.mjs ../toupies-3d/parts` ; l'arène se régénère avec `node scripts/arena.mjs ../arenes`, puis `npm run build && npx cap sync`.
