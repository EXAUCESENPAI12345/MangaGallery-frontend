# Manga Gallery — Frontend public

Frontend utilisateur de Manga Gallery.

## Architecture
- Frontend public: Netlify
- Backend/API: Render
- Base de données: PostgreSQL sur Render
- API publique: https://mangagallery-backend.onrender.com/api
- Health: https://mangagallery-backend.onrender.com/health

## Règles fonctionnelles
- Aucun compte n'est requis pour consulter les mangas.
- Aucun écran d'inscription n'est nécessaire au parcours principal.
- Les mangas, chapitres et pages sont chargés depuis le backend.
- La lecture d'un chapitre utilise `GET /api/chapters/<id>/read`.
- Les favoris et l'historique sont stockés localement sur l'appareil.
- Les données de démonstration ne sont pas injectées dans le frontend.

## Netlify
- Build command: laisser vide
- Publish directory: .
