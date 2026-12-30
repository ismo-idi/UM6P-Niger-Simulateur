# UM6P-Niger Simulateurs de Concours (écrit, oral)

**Version actuelle :** 11 modules · 1 500 fiches
**Auteur :** Assoumane Idi Ismaël  
**Contact :** ismael.idi@um6p.ma

Initiative pédagogique indépendante destinée aux candidats nigériens. Les formats s’inspirent de sessions antérieures et peuvent évoluer. Les corrections sont proposées à des fins d’entraînement.

[Site public](https://ismo-idi.github.io/UM6P-Niger-Simulateur/) · La version locale peut être plus récente.

## Contenu

| Préparation | Fiches | Séries |
|---|---:|---|
| SASE oral | 140 | Entraînement libre |
| SASE Horizon | 32 | 4 quiz en anglais de 12 minutes chacun, corrigés en français |
| SASE psychotechnique | 20 | 1 parcours de 30 minutes en 5 étapes |
| Économie quantitative | 48 | Entraînement oral libre |
| AEPP oral | 120 | Entraînement libre |
| Computer Science post-bac | 200 | 5 × 30 sans durée imposée |
| Médecine et Pharmacie | 400 communes | 4 × 60 sans durée imposée |
| Soins infirmiers | 150 | 2 sujets de sciences de 120 min et 2 de culture générale de 90 min |
| Diplôme d’Architecte | 150 | 3 × 42 en 60 min |
| RESMA | 120 étapes | 2 sujets de 180 min |
| Technologies industrielles pour l’usine du futur | 120 étapes | 2 sujets de 180 min |

Les deux Masters techniques proposent chacun 24 études de 5 étapes. Quatre nouvelles études par Master sont réservées à la révision. Les 25 séries et parcours réutilisent les banques. La banque FMS signale 16 rappels dans les fiches de révision. Les 1 500 fiches représentent 1 484 contenus distincts après comparaison des énoncés, supports et options hors ordre. Les simulations des Masters reprennent des thèmes et des durées historiques avec des exercices originaux. Le découpage ne reproduit pas exactement les annales.

## Utilisation

Ouvrir le lien HTTPS dans Chrome sous Android ou Safari sur iPhone. Éviter les aperçus de messagerie. Filtrer les formations disponibles, puis choisir une épreuve. En révision, rechercher une notion ou tirer une question. Les réponses personnelles servent de guides à adapter à son propre parcours.

En concours, sélectionner les options éventuelles avant de commencer. Une question peut rester vide. La remise est définitive et l’expiration déclenche le bilan. Une réponse multiple doit être exacte. En architecture, selon le barème de l’épreuve technique 2025, les points sont +3 pour une bonne réponse, 0 pour une erreur et −1 pour une absence. Les autres QCM utilisent une notation d’entraînement +1/0/0. Les réponses libres se comparent au corrigé après remise. Elles ne produisent aucune note automatique. En concours, la tentative en cours reste temporairement dans sessionStorage si disponible. Quand la fenêtre perd le focus, les questions sont masquées. « Reprendre l’épreuve » les affiche à nouveau. Le chrono continue. La reprise après actualisation nécessite le même onglet, un stockage de session disponible et une page encore accessible. Sur Android, le gestionnaire de fichiers peut ne plus autoriser la réouverture du HTML. Dans ce cas, privilégier la version web. Le bouton « Rafraîchir l’affichage » fonctionne sans relire le fichier tant que la page est ouverte. Après remise ou abandon, la sauvegarde est retirée. Le bilan reste visible jusqu’à la sortie. En révision, aucune sauvegarde applicative. En cas de blocage du stockage, garder l’onglet ouvert sans actualiser. Aucun compte, envoi de réponses ou accès aux fichiers du candidat. Éviter les données personnelles et sur un appareil partagé, remettre ou abandonner la copie et quitter le bilan avant de fermer l’onglet.

La version autonome contient toutes les banques dans un seul fichier. Une fois téléchargée et extraite, elle fonctionne sans réseau. La version modulaire réclame l’accès aux fichiers de chaque banque lors de sa première ouverture. Les volumes et les durées de SASE sont des choix pédagogiques.

## Développement

Le portail charge uniquement la banque demandée depuis data/. Les fichiers JavaScript contiennent uniquement des données éditoriales de confiance. Les champs de figure et de correction HTML hérités demandent une vérification manuelle avant chaque ajout. Ne jamais y injecter un document externe.

Depuis le dossier du site, lancer `python3 tests/check.py`, puis `python3 build.py ../UM6P-Niger.html` pour la version autonome. Pour tester dans un environnement équipé de Node et Playwright, lancer `node tests/browser.cjs ../UM6P-Niger.html` puis `node tests/scoring.cjs && node tests/full.cjs ../UM6P-Niger.html && node tests/reprise.cjs ../UM6P-Niger.html && node tests/mobile-refresh.cjs ../UM6P-Niger.html && node tests/rc.cjs ../UM6P-Niger.html && node tests/release.cjs ../UM6P-Niger.html`. Pour servir le site localement, utiliser `python3 -m http.server 8000 --bind 127.0.0.1` depuis ce dossier uniquement. Les visiteurs n’ont besoin d’aucune installation.

## Droits d’utilisation

Ce projet est accessible publiquement pour un usage pédagogique, mais il n’est **pas librement duplicable, adaptable ou redistribuable sans autorisation**.

Il est permis d’utiliser la plateforme personnellement pour apprendre et préparer les concours. Il est aussi permis de partager le lien officiel du projet avec des candidats.

Toutefois, toute duplication, adaptation, redistribution, utilisation institutionnelle ou adaptation à une autre nationalité, un autre pays, une autre école, institution, filière ou concours nécessite une autorisation écrite préalable de l’auteur.

Voir :

- `LICENCE_FR.md`
- `CONDITIONS_UTILISATION.md`

## Auteur et contact

Réalisé par :

**Assoumane Idi Ismaël**  
**ismael.idi@um6p.ma**

## Avertissement

Ce projet est une initiative pédagogique indépendante. Il ne s’agit pas d’une plateforme officielle d’admission de l’UM6P, sauf mention explicite de l’UM6P.

Les contenus sont préparés pour aider les candidats à réviser et à s’entraîner. Ils ne garantissent ni l’admission, ni la sélection, ni la réussite à un concours. Les utilisateurs restent responsables de vérifier les informations et de se préparer sérieusement.

Inspiré d'une idée de Raïmatou Kaboré
