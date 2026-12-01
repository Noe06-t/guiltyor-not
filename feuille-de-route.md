# Guilty : feuille de route pour le hackathon Reddit Devvit

*Mise à jour le 26 novembre 2026 : révélation, commentaires de verdict, exemples d'affaires, direction artistique et avatars*

## En bref

Dans **Guilty**, tu es le juge. Chaque jour, une nouvelle affaire arrive dans une salle d'audience 3D :

- l'avocat de la partie civile accuse ;
- l'avocat de la défense répond ;
- tu tranches avec deux boutons, **COUPABLE** ou **NON COUPABLE**.

Ensuite, le jeu te dit si tu as jugé comme la majorité, par exemple « Tu as jugé comme 64 % des juges ». Il t'invite enfin à donner ta raison dans les commentaires Reddit, là où le débat a lieu.

- **Date limite :** le 9 décembre 2026 à 2 h du matin, heure de Dakar (le 8 décembre à 18 h, heure du Pacifique).
- **Notre objectif :** soumettre le **7 décembre**, et garder le 8 comme marge.
- **Une partie :** environ 1 minute, plus le temps passé dans les commentaires.

---

## 1. Le design du jeu

### Une partie, vue par le joueur

1. **L'écran d'accueil.** Il affiche « GUILTY », l'affaire n° 12, la date, une phrase d'accroche et ta série de jours. Un seul bouton dit **« Siéger »**.
2. **L'entrée dans la salle.** La caméra avance dans le tribunal 3D. Tu es assis à la place du juge, l'accusé est dans le box et la foule est sur les bancs.
3. **Les faits.** Le greffier lit l'affaire, en 3 ou 4 lignes.
4. **La partie civile.** Son avocat se lève et plaide. Le texte s'affiche dans une bulle, mot par mot.
5. **La défense.** Son avocat se lève à son tour et répond.
6. **Le verdict.** Deux gros boutons : **COUPABLE** en rouge et **NON COUPABLE** en blanc. Le marteau tombe.
7. **La révélation.** Un seul écran, avec un petit effet de suspense (la barre se remplit, puis le chiffre apparaît) :
   - « Tu as jugé comme **64 %** des juges » (ou « Tu fais partie des 36 % qui pensent autrement ») ;
   - la barre coupable / non coupable de la communauté ;
   - **le détail par profil**, pour se sentir d'un camp : « 80 % des Juges sévères ont dit coupable », « Les Juges cléments sont divisés : 52 / 48 » ;
   - ta série de jours et ton profil de juge (voir plus bas) ;
   - un champ **« Ta raison »** avec le bouton **« Publier dans les commentaires »**, qui est l'action principale ;
   - « Reviens demain pour l'affaire n° 13 ».

Le joueur peut changer d'avis jusqu'à la fin de la journée. Le lendemain, le verdict final de la communauté est publié en commentaire sous le post.

### Les plaidoyers

- Pour chaque affaire, les deux plaidoyers sont **écrits d'avance**, un pour la partie civile et un pour la défense. Chacun fait 2 à 4 phrases et tient un ton de vrai procès, par exemple : « Mesdames et messieurs, mon client n'avait pas le choix… ».
- Les plaidoyers doivent être **équilibrés** : une bonne affaire divise la salle autour de 50/50. Si 95 % des joueurs disent « coupable », l'affaire est ratée.
- Le ton : des **dilemmes moraux qui divisent**, du genre de ceux qui font débattre sur TikTok. Des choix difficiles où chacun a un peu raison.
- Les affaires sont **inventées**, sans personnes réelles ni faits divers réels. Elles sont racontées sans détails violents ou choquants, pour rester dans les règles Devvit et de Reddit. Le débat vient du dilemme, pas du sang.

### Les commentaires, le cœur « Reddit »

- Après la révélation, le joueur écrit **pourquoi** il a tranché ainsi, puis publie.
- Le commentaire publié sous le post affiche automatiquement son verdict et son appartenance :

  > ⚖️ **COUPABLE** · a jugé comme 64 % des juges
  > « Il avait d'autres solutions que de… »

- Les autres répondent, pour ou contre : le débat se fait entre « camps ». C'est ce qui crée le sentiment d'appartenir à une communauté et fait réagir le plus possible.
- Le jeu attribue aussi un flair de verdict du jour (« Coupable » ou « Non coupable ») à côté du pseudo, pour que chaque commentaire montre le camp de son auteur.
- **À vérifier dans la doc Devvit :** la possibilité pour l'app de publier le commentaire au nom du joueur. Si ce n'est pas permis, l'app publie le commentaire à son propre nom en citant le joueur (« u/… a jugé COUPABLE, comme 64 % des juges : … »), ou le bouton ouvre simplement les commentaires avec le flair de verdict.

### Exemples d'affaires (le ton visé)

Chaque affaire tient en 3 lignes de faits, suivies d'un plaidoyer pour chaque camp. Toutes sont inventées.

| N° | L'affaire | Partie civile (accuse) | Défense |
|---|---|---|---|
| 1 | Marc a frappé et tué le chien du voisin qui mordait son fils de 6 ans dans son jardin. | Le chien aurait pu être écarté autrement, et le voisin a perdu son compagnon. | Un père protège son enfant, il n'avait que quelques secondes. |
| 2 | Pendant un incendie, Laura a sauvé son chien avant l'enfant de ses voisins, qui a été secouru juste après par les pompiers. | Une vie humaine passe avant celle d'un animal, toujours. | Elle a agi par réflexe, et son chien était sa seule famille. |
| 3 | Sami a lu en cachette le téléphone de sa sœur de 15 ans et a découvert qu'elle parlait à un inconnu de 30 ans. Il l'a dit à leurs parents. | Il a violé sa vie privée et brisé sa confiance. | Il l'a peut-être protégée d'un danger réel. |
| 4 | Awa a gardé 2 000 € trouvés dans un sac sans papiers d'identité, pour payer l'opération de sa mère. | Cet argent appartenait à quelqu'un, c'est du vol. | Elle n'avait aucun moyen de retrouver le propriétaire, et la vie de sa mère était en jeu. |
| 5 | Le jour de son mariage, Kevin a révélé devant tous les invités que la mariée l'avait trompé avec son témoin. | Il a humilié publiquement une famille entière. | On lui a menti, il méritait que la vérité éclate. |
| 6 | Une mère a refusé de céder sa place côté hublot, réservée et payée, à un enfant qui pleurait pendant tout le vol. | Un peu d'empathie aurait calmé tout l'avion. | Elle avait payé ce siège, ce n'est pas à elle d'éduquer l'enfant des autres. |
| 7 | Ibrahima a dénoncé à la police son meilleur ami, qui volait des médicaments à l'hôpital pour les revendre. | On ne trahit pas un ami de 20 ans. | Ces médicaments manquaient à des malades. |
| 8 | Une influenceuse a filmé un sans-abri à qui elle donnait un repas, et la vidéo a fait 5 millions de vues. | Elle s'est servie de sa détresse pour faire des vues. | Le repas était réel, et la vidéo a lancé une cagnotte de 10 000 €. |
| 9 | Julie a lu le journal intime de son fils de 16 ans et a découvert qu'il était harcelé à l'école. Elle est intervenue sans le prévenir. | Elle a trahi son intimité, il ne lui fera plus confiance. | Une mère qui sent que son enfant va mal doit agir. |
| 10 | Un chauffeur a grillé un feu rouge pour amener une femme en train d'accoucher à la maternité, et il a accroché une voiture. | Il a mis d'autres vies en danger. | Il y avait deux vies dans sa voiture. |
| 11 | Un homme a laissé tout son héritage à son chien et rien à ses enfants, qui ne lui rendaient jamais visite. | On ne déshérite pas ses propres enfants. | Il a donné à celui qui était là pour lui. |
| 12 | Nadia a refusé de donner un rein à son frère, qui l'avait insultée et rejetée pendant 10 ans. | C'est son frère, et sa vie est en jeu. | Son corps lui appartient, elle ne doit rien à quelqu'un qui l'a fait souffrir. |

### Le score (option simple)

Il n'y a pas de bonne ni de mauvaise réponse, donc on ne compte pas de points. On suit plutôt :

| Ce qu'on suit | Exemple |
|---|---|
| La série de jours | « 🔥 5 jours d'affilée » |
| Le taux d'accord avec la majorité | « Tu juges comme la majorité 7 fois sur 10 » |
| Le profil de juge, affiché en flair | **Juge du peuple** (souvent avec la majorité), **Esprit libre** (souvent contre la majorité), **Juge sévère** (souvent coupable), **Juge clément** (souvent non coupable) |

Ce profil donne une identité au joueur et fait parler, sans désigner de perdant.

*Option pour plus tard :* un pari sur la majorité (« Combien de juges diront coupable ? »), avec des points selon la précision.

### Les affaires des joueurs

- Un bouton « **Déposer une affaire** » propose un formulaire : les faits, l'argument de la partie civile et celui de la défense.
- Les affaires proposées sont validées par le modérateur, puis programmées comme Affaire du jour, avec la mention « Affaire proposée par u/… ».
- Leur auteur gagne le flair **Greffier**.

### Direction artistique et 3D

**L'objectif réaliste.** Une finition de type Uncharted ou Call of Duty demande des équipes de centaines de personnes, des années de travail et un PC puissant. Dans un post Reddit, sur téléphone et en 12 jours, ce n'est pas possible. On vise plutôt un **style stylisé et soigné**, façon « diorama » : formes simples et arrondies, couleurs douces, lumière chaude. Un jeu paraît « très bien fini » grâce à sa fluidité, ses transitions, son timing et ses sons, bien plus qu'au nombre de détails.

**La vue du juge, à la première personne :**
- Tu es assis derrière le bureau du juge et tu vois tes mains, ou tes pattes, posées à côté du marteau.
- **Tu peux tourner la tête** en glissant le doigt ou la souris, sur un angle limité (environ 60° à gauche et à droite, 20° en haut et en bas). Tu ne te déplaces pas, ce qui évite de te perdre et garde le jeu simple.
- La caméra se tourne doucement vers celui qui parle : le greffier, puis la partie civile, puis la défense. Tu peux regarder ailleurs, par exemple pour voir la foule réagir.
- Devant toi : le box de l'accusé au centre, les deux pupitres d'avocats sur les côtés, la foule sur les bancs au fond, et une grande fenêtre de lumière.

**Les personnages :**
- Les avocats, l'accusé, le greffier et la foule sont des personnages stylisés, aux proportions de figurines et sans visage détaillé.
- La foule est faite d'un même personnage décliné en couleurs et en tailles. Ça reste léger, même à 30 personnes.
- La robe de chaque avocat a une couleur : rouge pour la partie civile, bleu nuit pour la défense.

**Les avatars de juge (10 au choix, choisis avant la première audience) :**

| # | Avatar |
|---|---|
| 1 | Homme à la peau noire |
| 2 | Femme à la peau noire |
| 3 | Homme à la peau blanche |
| 4 | Femme à la peau blanche |
| 5 | Homme à la peau métissée ou d'origine asiatique |
| 6 | Femme à la peau métissée ou d'origine asiatique |
| 7 | Personne non binaire au style neutre |
| 8 | Chat |
| 9 | Hibou (le sage) |
| 10 | Robot |

- En vue à la première personne, ton avatar se voit à **tes mains ou tes pattes** sur le bureau, dans une courte **séquence d'entrée** (« La cour ! Veuillez vous lever »), sur **l'écran de révélation** et à côté de ton commentaire.
- En bonus, si Devvit le permet, une 11e option affiche ton **avatar Reddit** sur l'écran de révélation. C'est un point bonus d'après les critères, **à vérifier**.

**Comment on fabrique les visuels, sans savoir modéliser :**
- On utilise des **packs 3D gratuits et libres de droits**, sous licence CC0, par exemple ceux de Kenney ou de Quaternius. On y trouve des personnages déjà animés et des meubles. Le règlement exige que tous les éléments soient à nous ou sous licence : **je vérifierai la licence de chaque pack** avant de l'utiliser.
- La salle elle-même est assemblée dans le code avec des formes simples (des boîtes pour les bancs et les bureaux), plus quelques objets des packs : le marteau, les drapeaux, les lampes.
- Les animations viennent des packs (respiration au repos, se lever, gestes en parlant, applaudir, s'indigner). Pour en ajouter, Mixamo d'Adobe propose des animations gratuites, à condition de créer un compte.
- **Pas d'images générées par IA.** Les juges du hackathon pénalisent ce qui ressemble à de l'IA, et on n'en a pas besoin : tout vient des modèles 3D et du code. Le logo GUILTY est simplement typographique.

**Les moments qui font la finition :**
- **Le marteau :** un gros plan, un léger tremblement de caméra, un son sec, puis un silence d'une demi-seconde avant la révélation.
- **La révélation :** la barre se remplit lentement, puis le chiffre « 64 % » apparaît et la foule réagit, avec des murmures, des « oh ! » et des applaudissements selon le résultat.
- **Les plaidoyers :** l'avocat se lève, gesticule, et son texte s'affiche mot par mot avec une petite « voix » faite de bips aigus ou graves selon le personnage. Pas de vraie voix enregistrée à gérer.
- **Les sons :** marteau, brouhaha de la salle, chaises, réactions de la foule, une musique d'ambiance discrète. On les prend dans des banques CC0 libres de droits.
- **L'interface :** des titres dans une police à empattements, au style « document officiel », et un texte simple et très lisible. Couleurs bois, crème et rouge. Gros boutons en bas de l'écran, à portée de pouce. Transitions courtes, de 0,2 à 0,3 seconde.

**Les objectifs techniques :**
- 60 images par seconde sur un téléphone Android de milieu de gamme.
- Un chargement de moins de 3 secondes, et moins de 5 Mo de fichiers 3D compressés.
- Pas d'effets lourds en temps réel : la lumière et les ombres sont simulées par des astuces simples (ombres douces sous les personnages, lumière d'ambiance chaude).
- **Le plan de secours :** si la 3D est trop lente sur un appareil, le jeu affiche des **images fixes de la même scène**, rendues à l'avance. Le style reste le même et le jeu fonctionne pareil.

---

## 2. Comment Guilty répond aux critères du hackathon

| Critère officiel | Ce que fait Guilty |
|---|---|
| Prise en main intuitive | Un bouton pour entrer, deux boutons pour juger. Aucune page de règles |
| Conception visuelle | Un tribunal 3D stylisé vu par les yeux du juge, 10 avatars et un accent rouge. Une identité forte, loin du style « généré par IA » |
| Contenu quotidien | Une nouvelle affaire chaque jour, avec un thème par jour de la semaine (voisinage, couple, travail, animaux, absurde…) |
| Gameplay ciblé | Écouter, juger. Rien d'autre pendant la partie |
| Conclusion et réengagement | Un seul écran de résultat avec le pourcentage, la série, le profil, l'invitation à commenter et le rendez-vous du lendemain |
| Esprit Reddit | Le débat dans les commentaires, les flairs de verdict, les affaires écrites par la communauté et créditées |
| Éviter les idées courantes | Ce n'est pas un quiz : il n'y a pas de bonne réponse. C'est un dilemme mis en scène, suivi d'un débat |

---

## 3. Étape 0 : les inscriptions (le 27 novembre, environ 1 h, sans code)

- [ ] Créer un compte Devpost et cliquer sur « Join hackathon » sur https://redditgameofday2026.devpost.com/
- [ ] Avoir un compte Reddit avec une adresse e-mail vérifiée
- [ ] Se connecter sur https://developers.reddit.com et accepter les conditions pour les développeurs
- [ ] Installer Node.js, version 22 ou plus récente, et VS Code
- [ ] Créer un subreddit **privé** de test, par exemple r/GuiltyTribunal (moins de 200 membres, il servira aussi pour la démo)
- [ ] Créer l'app à partir d'un modèle Devvit Web (`npm create devvit@latest` ou depuis le site développeur). La commande et le modèle three.js sont à vérifier ensemble le jour J.

Rappel : il ne faut **pas** demander la publication de l'app pendant le hackathon.

---

## 4. Planning jour par jour

Chaque soir, on doit avoir un jeu qu'on pourrait rendre. Un bouton réservé au modérateur, « Passer au jour suivant », permettra de tester plusieurs journées en quelques minutes.

| Date | Objectif | Ce qu'on doit pouvoir montrer le soir |
|---|---|---|
| 27 nov | Étape 0 : les inscriptions et la création de l'app | « Hello Guilty » s'affiche dans un post de test |
| 28 nov | Post du jour créé automatiquement, écran d'accueil, boutons Coupable / Non coupable, pourcentage. **Toi : écrire les 7 premières affaires** | Un verdict enregistré et le « 64 % » affiché |
| 29 nov | Lecture des faits et des deux plaidoyers (texte), écran de résultat, bouton vers les commentaires. **Toi : 7 affaires de plus** | Une partie complète, sans la 3D |
| 30 nov | Scène 3D : la salle, les personnages des packs, la vue du juge qui tourne la tête, l'interface 2D par-dessus. Vérification des licences | Le tribunal 3D visible et fluide sur téléphone |
| 1er déc | Animations : l'avocat qui se lève, le texte mot par mot, le marteau, la foule | La partie complète en 3D |
| 2 déc | Séries de jours, taux d'accord, profils de juge en flair, flair de verdict, verdict final publié en commentaire le lendemain | Les flairs visibles sur Reddit |
| 3 déc | « Déposer une affaire », validation par le modérateur, crédit de l'auteur | Une affaire d'un ami programmée pour le lendemain |
| 4 déc | Les 10 avatars de juge et l'écran de choix, la séquence d'entrée, les sons | Ton avatar visible sur le bureau et sur la révélation |
| 5 déc | Indices pour la première partie, finition du visuel (marteau, révélation), accessibilité, images de secours, test avec 3 ou 4 amis | Un jeu qui a l'air publiable |
| 6 déc | Tests sur mobile, vitesse de chargement, vérification des règles Devvit, 2 ou 3 journées déjà jouées pour la démo | Aucun bug bloquant |
| 7 déc | Faire vivre le subreddit de démo, page Devpost (texte, captures, courte vidéo), **soumettre** | Soumission envoyée |
| 8 déc | Marge : correctifs uniquement, sondage de retours (prix de 200 $) | Rien de nouveau |

---

## 5. Ce qu'il faut rendre sur Devpost

- [ ] Le lien de l'app sur developers.reddit.com
- [ ] Le lien d'un post de démo **public** dans le subreddit de test (moins de 200 membres). Il doit s'expliquer tout seul, car les juges notent à partir de lui.
- [ ] Une description, des captures d'écran et une courte vidéo
- [ ] En option, le sondage de retours des développeurs

## 6. Risques et parades

| Risque | Parade |
|---|---|
| Le jeu est vu comme un simple sondage | Mettre en avant la mise en scène 3D, les plaidoyers, les profils de juge et le débat dans les commentaires |
| Des affaires trop faciles (95 % coupable) | Tester chaque affaire sur 2 ou 3 amis et viser autour de 50/50 |
| Le juge du hackathon teste seul | Tout se joue seul. Le post de démo montre déjà les pourcentages et des commentaires d'autres joueurs |
| La 3D est lente sur téléphone | Remplacer la scène par une image fixe, le jeu reste identique |
| Des affaires ou commentaires problématiques | Des affaires inventées, racontées sans détails choquants, les propositions validées par le modérateur, et la modération normale de Reddit sur les commentaires |
| Le commentaire automatique n'est pas permis par Devvit | Le bouton ouvre simplement les commentaires |

## 7. Après le hackathon

- Les audiences en direct à plusieurs, avec de vrais avocats
- Le pari sur la majorité, avec des points
- Le jeu de devinettes en emojis

## Sources

- Page officielle du hackathon : https://redditgameofday2026.devpost.com/
- Résumé du règlement : https://www.startupgrantsindia.com/reddit-game-of-the-day-hackathon-2026
