# Jobaura International

Site statique Next.js avec next-intl (FR/EN/AR, RTL pour l’arabe), exporté dans `out/` pour un hébergement Apache/PHP sans Node ni base de données.

## Développement local

```bash
npm install
npm run dev
```

Le formulaire de candidature n’envoie rien en `next dev` : le script PHP n’est pas exécuté par Next.js. Le formulaire affiche un message clair et propose WhatsApp/e-mail en secours.

## Build

```bash
npm run lint
npx tsc --noEmit
npm run build
```

Le build génère `out/`. Le dossier `public/` est copié dans `out/` : `public/api/apply.php`, `public/api/.htaccess` et `public/api/lib/phpmailer/` sont donc inclus dans l’export. `config/mail.example.php` ne l’est pas.

## Configuration serveur

Le script `api/apply.php` lit un fichier PHP situé hors de la racine web. Le chemin par défaut est :

```text
/home/jobaurc/config/mail.php
```

Si ce chemin n’est pas lisible sur l’hébergement (utilisateur différent, `open_basedir`, droits), modifier uniquement la constante `APPLY_CONFIG_PATH` en haut de `public/api/apply.php`, puis reconstruire et redéployer `out/`.

Copier `config/mail.example.php` vers le chemin choisi sur le serveur, puis renseigner :

- `smtp_host` : `smtp.mail.ovh.net`
- `smtp_port` : `465`
- `smtp_secure` : `ssl` (`tls`/`starttls` aussi supporté)
- `smtp_user` / `smtp_pass` : identifiants SMTP OVH
- `from_email` / `from_name` : expéditeur authentifié
- `to_email` : boîte recevant les candidatures
- `allowed_origins` : uniquement `https://jobaurainternational.com` et `https://www.jobaurainternational.com`
- `rate_limit_dir` : dossier de limitation, par défaut `sys_get_temp_dir()`
- `backup_dir` : dossier hors web pour les copies de CV, par défaut `/home/jobaurc/backups/jobaura-cv`
- `backup_retention_days` : `90`
- `max_cv_bytes` : `5 * 1024 * 1024`

Droits recommandés :

```bash
chmod 700 /home/jobaurc/config
chmod 600 /home/jobaurc/config/mail.php
chmod 700 /home/jobaurc/backups/jobaura-cv
chmod 700 /chemin/du/rate_limit_dir
```

Le destinataire est toujours lu dans la configuration serveur, jamais dans la requête. PHPMailer est utilisé sans Composer : `PHPMailer.php`, `SMTP.php` et `Exception.php` proviennent de la release officielle `v7.3.0`. Cette version déclare `php >= 5.5.0` et fonctionne donc avec PHP 7.4+. `apply.php` est écrit pour PHP 7.4 et supérieur.

### Solution de repli si le fichier ne peut pas être hors de `www`

Placer le fichier dans un dossier protégé à l’intérieur de `www`, par exemple :

```text
/home/jobaurc/www/jobaura-config/mail.php
```

Ajouter un `.htaccess` dans ce dossier :

```apache
Require all denied
```

Puis changer uniquement `APPLY_CONFIG_PATH` dans `public/api/apply.php` :

```php
const APPLY_CONFIG_PATH = '/home/jobaurc/www/jobaura-config/mail.php';
```

## Déploiement

1. Exécuter `npm run build`.
2. Envoyer le **contenu** de `out/` dans la racine web OVH (`www/`), en conservant les fichiers cachés :
   - `.htaccess`
   - `api/apply.php`
   - `api/.htaccess`
   - `api/lib/.htaccess`
   - `api/lib/phpmailer/*.php`
   - `fr/`, `en/`, `ar/`, `404.html`, etc.
3. Ne jamais envoyer `config/mail.php` dans `www/`.
4. Vérifier dans le panneau OVH que PHP, `fileinfo` et `openssl` sont actifs.
5. Régler si nécessaire `upload_max_filesize` et `post_max_size` à au moins `6M`.

## Comportement du formulaire

- Champs : nom, e-mail, téléphone, pays de résidence, destination, message, CV, consentement.
- CV acceptés : PDF, DOC, DOCX, 5 Mo maximum.
- Honeypot `website` : une requête bot reçoit `{ok:true}` sans aucun envoi.
- Limitation : 5 envois par heure et par IP via de petits fichiers sans données personnelles.
- En cas d’erreur serveur, le formulaire propose WhatsApp et e-mail en secours.
- Les CV peuvent être sauvegardés dans `backup_dir` ; les copies de plus de 90 jours sont supprimées après chaque envoi réussi.
- Aucune confirmation n’est envoyée au candidat.

## Test par curl

Remplacer `jobaurainternational.com` par le domaine concerné pendant les tests si besoin.

```bash
# 1. GET /api/apply.php : JSON 405
curl -i https://jobaurainternational.com/api/apply.php
```

Attendu : `HTTP/2 405`, `Content-Type: application/json`, `{"ok":false,"error":"invalid_method"}`.

```bash
# 2. Librairie PHPMailer non exposée : 403 ou 404
curl -i https://jobaurainternational.com/api/lib/phpmailer/PHPMailer.php
```

Attendu : `403` ou `404`, jamais le code source PHP.

```bash
# 3. POST sans fichier : JSON 422
curl -i -X POST https://jobaurainternational.com/api/apply.php \
  -H "Origin: https://jobaurainternational.com" \
  -F "fullName=Test Jobaura" \
  -F "email=test@example.com" \
  -F "phone=+21696948280" \
  -F "country=Tunisie" \
  -F "target=germany" \
  -F "message=Test" \
  -F "consent=1"
```

Attendu : `HTTP/2 422`, `{"ok":false,"error":"file_missing"}`.

Pour un test complet, utiliser un vrai PDF inférieur à 5 Mo et vérifier l’e-mail reçu avec la pièce jointe nommée `CV-Prenom-Nom.pdf`.

## Confidentialité

La page `/{locale}/privacy/` contient un texte à faire valider par le client, notamment la durée indicative de conservation des CV.
