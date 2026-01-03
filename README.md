# FLY'IN TUNISIA 🛩️

Site web de réservation de vols ULM (Ultra Léger Motorisé) en Tunisie.

## 📁 Structure du Projet

```
fly-in-tunisia/
├── images/          # Photos et logos
├── videos/          # Vidéos de présentation
├── css/             # Feuilles de style
├── js/              # Scripts JavaScript
├── try login.html   # Page de connexion/inscription
├── try dashbord.html # Page d'accueil principale
├── reservation.html # Page de réservation
├── LAST.html        # Espace client (Mes réservations)
├── admin.html       # Panel administrateur
└── ABOUT US.html    # Page À propos
```

## 🚀 Fonctionnalités

### Client
- ✅ Inscription et connexion
- ✅ Réservation de vols ULM (3 offres disponibles)
- ✅ Calendrier interactif avec sélection de date/heure
- ✅ Espace client avec liste des réservations
- ✅ QR Code pour chaque réservation
- ✅ Annulation de réservation (avec pénalité si < 2h)

### Administrateur
- ✅ Tableau de bord avec statistiques
- ✅ Gestion des réservations (confirmation de paiement)
- ✅ Gestion de la liste noire
- ✅ Création de réservations pour les clients
- ✅ Liste des clients

## 🔐 Comptes par défaut

| Rôle | Email | Mot de passe |
|------|-------|--------------|
| Admin | admin@flyintunisia.com | admin123 |

## 💻 Technologies

- HTML5
- CSS3 (Vanilla CSS)
- JavaScript (Vanilla JS)
- LocalStorage pour la persistance des données
- Font Awesome pour les icônes
- Google Fonts (Inter, Montserrat)
- QRCode.js pour la génération de QR codes

## 🎨 Offres de Vols

1. **Tour Côtier 30 MIN** - 200 DT
2. **Tour Panoramique 60 MIN** - 350 DT
3. **Spécial Désert** - 400 DT

## 📜 Règles de Réservation

- Connexion obligatoire pour réserver
- Pas de réservation pour des créneaux passés
- Pas de doublons (même date/heure)
- Clients sur liste noire bloqués
- Annulation < 2h du vol → Liste noire
- No-show (vol passé non confirmé) → Liste noire

## 🚀 Déploiement

1. Cloner le repository
2. Ouvrir `try login.html` dans un navigateur
3. Aucune installation requise (frontend pur)

## 👥 Équipe

FLY'IN TUNISIA - Bekalta, Monastir

## 📄 Licence

Ce projet est développé dans le cadre d'un projet universitaire.
