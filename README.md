# OISVA-CENEB — Site vitrine

Site web officiel de l’**OISVA** (Organisation Internationale pour la Sauvegarde des Valeurs Africaines) et du **CENEB** (Centre d’Éducation Nutritionnelle et de Bien-être de Bouaké), une ONG basée à Bouaké, en Côte d’Ivoire, qui agit depuis 1995 pour la santé, l’éducation et la solidarité.

> « Nul n’a le droit d’être en bonne santé tout seul. »

Le site présente la mission de l’organisation, ses actions de prévention (nutrition, dépistage du diabète), ses événements et sa galerie photo. Il permet aussi aux visiteurs d’écrire à l’équipe, et à l’administrateur de lire et de traiter les messages reçus.

---

## Sommaire

1. [Fonctionnalités](#fonctionnalités)
2. [Technologies utilisées](#technologies-utilisées)
3. [Structure du projet](#structure-du-projet)
4. [Lancer le site en local](#lancer-le-site-en-local)
5. [Configuration de Supabase](#configuration-de-supabase)
6. [Espace d’administration](#espace-dadministration)
7. [Notifications par e-mail (optionnel)](#notifications-par-e-mail-optionnel)
8. [Déploiement](#déploiement)
9. [Sécurité](#sécurité)
10. [Contact](#contact)

---

## Fonctionnalités

**Côté visiteur**
- Site multi-pages : Accueil, À propos, Services, Galerie, Événements, Contact.
- Bandeau d’actualité défilant (campagne de la Journée mondiale du diabète, les quatre règles de prévention).
- Bouton de langue **français / anglais** (`lang.js`).
- Menu adapté aux téléphones, images à chargement différé, mise en page responsive.
- Dépliant de la campagne de sensibilisation, consultable en PDF.
- Formulaire de contact : les messages sont enregistrés dans une base de données **Supabase**.

**Côté administrateur**
- Page `admin.html` protégée par e-mail et mot de passe (Supabase Auth).
- Tableau des messages reçus, avec filtre « non lus ».
- Statuts **lu / non lu** et **répondu / non répondu**.
- Boutons de réponse rapide : **e-mail**, **WhatsApp** et **appel téléphonique**.
- Export de tous les messages au format **CSV** (ouvrable avec Excel ou Google Sheets).
- Lien **« Mot de passe oublié ? »** pour réinitialiser son mot de passe par e-mail.

---

## Technologies utilisées

| Rôle | Outil |
|---|---|
| Pages et mise en forme | HTML5, CSS3 |
| Interactions | JavaScript (sans framework) |
| Base de données et connexion | [Supabase](https://supabase.com) (PostgreSQL, Auth, Row Level Security) |
| Notifications e-mail (optionnel) | Supabase Edge Function (Deno) + [Resend](https://resend.com) |
| Hébergement | GitHub, puis Netlify ou Vercel |

Le site est un **site statique** : il n’y a rien à compiler ni à installer pour le faire fonctionner.

---

## Structure du projet

```
.
├── index.html                 Accueil
├── apropos.html               À propos
├── services.html              Services
├── galerie.html               Galerie
├── evenements.html            Événements
├── contact.html               Contact et formulaire
├── admin.html                 Espace d’administration
├── style.css                  Feuille de style commune
├── main.js                    Menu, année du pied de page, interactions
├── lang.js                    Bascule français / anglais
├── contact.js                 Envoi du formulaire vers Supabase
├── admin.js                   Connexion, messages, réponses, export CSV
├── logo.png                   Logo (aussi utilisé comme icône du site)
├── OISVA_CENEB_depliant_nouveau_design.pdf   Dépliant de la campagne
└── *.jpg / *.jpeg             Photographies du site
```

Le dossier peut aussi contenir une copie du code de la fonction `notify-new-message` (voir plus bas), à titre de sauvegarde.

---

## Lancer le site en local

1. Téléchargez ou clonez le dépôt :
   ```bash
   git clone https://github.com/<votre-compte>/<nom-du-depot>.git
   cd <nom-du-depot>
   ```
2. Ouvrez le dossier dans un éditeur de code (par exemple VS Code).
3. Lancez un petit serveur local. Le plus simple est l’extension **Live Server** de VS Code : clic droit sur `index.html`, puis **Open with Live Server**.

> Ouvrez toujours le site par une adresse `http://` ou `https://`, et non en double-cliquant sur le fichier (adresse `file://`). Sinon, la connexion à Supabase et la réinitialisation du mot de passe ne fonctionneront pas correctement.

---

## Configuration de Supabase

Le formulaire de contact et la page d’administration utilisent un projet Supabase. Dans `contact.js` et `admin.js`, deux constantes en haut du fichier pointent vers votre projet :

```javascript
const SUPABASE_URL = 'https://<votre-projet>.supabase.co';
const SUPABASE_ANON_KEY = '<votre-clé-publique>';
```

La clé utilisée ici est la clé **publique** (« anon » ou « publishable »). Elle est faite pour être visible dans le code du site : la protection des données repose sur les règles **RLS** décrites plus bas, pas sur le secret de cette clé. N’y mettez **jamais** une clé `service_role`.

### 1. La table `messages`

| Colonne | Contenu |
|---|---|
| `id` | identifiant unique du message |
| `nom` | nom du visiteur |
| `email` | adresse e-mail du visiteur |
| `telephone` | numéro de téléphone |
| `sujet` | type de demande |
| `message` | texte du message |
| `lu` | message lu ou non (booléen) |
| `repondu` | message traité ou non (booléen, `false` par défaut) |
| `created_at` | date et heure de réception |

### 2. Les règles de sécurité (RLS)

Row Level Security doit être **activée** sur la table `messages`, avec trois règles :
- **n’importe quel visiteur peut envoyer** un message (insertion) ;
- **seul le compte du propriétaire peut lire** les messages ;
- **seul le compte du propriétaire peut modifier** les statuts (lu, répondu).

Les règles de lecture et de modification comparent l’identifiant de l’utilisateur connecté (`auth.uid()`) à celui du compte propriétaire.

### 3. Le compte du propriétaire

Dans **Authentication → Users**, créez le compte de l’administrateur (e-mail et mot de passe solide), puis **désactivez les inscriptions publiques** (*Allow new users to sign up*), pour que personne d’autre ne puisse créer de compte.

---

## Espace d’administration

L’espace d’administration se trouve à l’adresse `/admin.html`. Aucun lien vers cette page n’apparaît dans le menu du site.

1. Connectez-vous avec l’e-mail et le mot de passe du compte propriétaire.
2. Consultez les messages : les nouveaux sont mis en évidence.
3. Répondez au visiteur avec les boutons **Répondre par e-mail**, **WhatsApp** ou **Appeler**.
4. Marquez les messages comme **lus** ou **répondus**.
5. Cliquez sur **Export CSV** pour télécharger tous les messages dans un tableur.

**Mot de passe oublié ?** Cliquez sur le lien sous le formulaire de connexion, saisissez l’e-mail du compte, puis suivez le lien reçu par e-mail pour choisir un nouveau mot de passe. Pour que ce lien ramène à la bonne page, ajoutez l’adresse de `admin.html` dans **Authentication → URL Configuration → Redirect URLs** (Supabase).

> Le fichier CSV contient des données personnelles (noms, téléphones, e-mails). Conservez-le dans un endroit privé et ne le publiez jamais.

---

## Notifications par e-mail (optionnel)

Pour recevoir un e-mail à chaque nouveau message, le projet utilise une **Edge Function** Supabase (`notify-new-message`) qui envoie l’e-mail via Resend. Elle est déclenchée par un **Database Webhook** sur la table `messages` (événement `Insert`).

**Secrets à définir** dans Supabase (*Edge Functions → Secrets*) :

| Nom | Rôle |
|---|---|
| `RESEND_API_KEY` | clé API Resend |
| `MAIL_FROM` | adresse d’expédition (domaine vérifié dans Resend) |
| `MAIL_TO` | adresse qui reçoit les notifications |
| `WEBHOOK_SECRET` | mot de passe partagé entre le webhook et la fonction |

Le webhook doit envoyer l’en-tête HTTP `x-webhook-secret`, avec la même valeur que `WEBHOOK_SECRET`.

> Tant qu’aucun nom de domaine n’est vérifié dans Resend, l’envoi est limité à l’adresse du compte Resend (utile pour les tests, avec `onboarding@resend.dev`).

---

## Déploiement

Le site étant statique, il se publie sans étape de compilation.

### 1. Envoyer le projet sur GitHub

1. Créez un dépôt sur [github.com](https://github.com) (bouton **New**).
2. Sur la page du dépôt, cliquez sur **Add file → Upload files**, glissez le contenu du dossier du site, puis **Commit changes**.
3. Vérifiez que `index.html` et ce fichier `README.md` sont bien **à la racine** du dépôt.

### 2. Publier sur Netlify ou Vercel

**Netlify**
1. Connectez-vous sur [netlify.com](https://www.netlify.com), puis **Add new site → Import an existing project** et choisissez votre dépôt GitHub.
2. Laissez la commande de build **vide** et indiquez la racine du projet comme dossier à publier.
3. Cliquez sur **Deploy**. Une adresse en `.netlify.app` est créée.

**Vercel**
1. Connectez-vous sur [vercel.com](https://vercel.com), puis **Add New → Project** et importez votre dépôt GitHub.
2. Choisissez **Other** comme framework, sans commande de build.
3. Cliquez sur **Deploy**. Une adresse en `.vercel.app` est créée.

### 3. Après la publication

- Dans Supabase, **Authentication → URL Configuration** : indiquez l’adresse du site comme **Site URL** et ajoutez `https://<votre-adresse>/admin.html` dans **Redirect URLs**.
- Testez le formulaire de contact, puis la connexion à `admin.html`.

---

## Sécurité

- Les règles **RLS** de Supabase sont la vraie protection des messages : sans elles, la page d’administration ne protège rien.
- Les inscriptions publiques doivent rester **désactivées**.
- Ne publiez jamais dans le dépôt : mots de passe, clé `service_role`, `RESEND_API_KEY`, `WEBHOOK_SECRET`, ni fichier CSV exporté.
- Pour signaler un problème de sécurité, écrivez à l’adresse indiquée dans la section Contact.

---

## Contact

**OISVA-CENEB**, Bouaké, Côte d’Ivoire
- E-mail : [ceneb@oisva.org](mailto:ceneb@oisva.org)
- Téléphone : +225 05 03 99 62 43

## Auteur

Site développé par **Steve Christ Othniel DEDO COTON**.

## Licence

© OISVA-CENEB. Tous droits réservés. Les textes, logos et photographies du site ne peuvent pas être réutilisés sans l’accord de l’organisation.
