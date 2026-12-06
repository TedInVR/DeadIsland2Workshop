# Dead Island 2 Workshop — Guide français

Workshop est un éditeur amateur gratuit pour les sauvegardes de la version PS4 de Dead Island 2. Il fonctionne sur Mac et Windows. Les sauvegardes natives du jeu PC ou PS5 ne sont pas prises en charge par ce parcours PS4. Conservez toujours une copie de secours d’origine. Gardez les parties modifiées hors ligne.

## Langue

Choisissez Français ou English dans « Language / Langue » en haut de l’application. Le choix est mémorisé. L’interface change immédiatement sans effacer vos modifications. Sur Windows, redémarrez Workshop pour actualiser également les menus natifs. Les armes, mods et avantages ont des noms d’affichage français. La recherche accepte le nom anglais ou français ; survolez un nom de catalogue pour voir la référence anglaise. Il s’agit de traductions de Workshop, avec certains noms confirmés par l’éditeur, et non d’une copie entièrement vérifiée de la traduction officielle du jeu. Les chemins, identifiants et noms personnalisés sont conservés. Les sites externes, les erreurs détaillées des services tiers et les textes originaux des licences peuvent rester dans leur langue d’origine. Les traductions ne sont pas un catalogue officiel de terminologie française du jeu.

## Installation Windows

Téléchargez le ZIP Windows depuis https://github.com/TedInVR/DeadIsland2Workshop/releases/latest. Dans l’Explorateur, clic droit sur le ZIP → Extraire tout. Dans le dossier extrait, lancez Install-Windows.cmd (le premier « Install-Windows » si les extensions sont masquées). Le raccourci Bureau ouvre l’application ; GitHub et GarlicSaves sont des sites distincts. Python est inclus. Le paquet n’est pas signé : SmartScreen peut demander confirmation. Vérifiez la provenance avant de continuer, sans désactiver globalement la sécurité.

L’installateur retire les marques de téléchargement uniquement des fichiers copiés de Workshop. Le démarrage prépare ses DLL et teste le chargement .NET. En cas d’échec, un message indique le fichier windows-startup.log dans les données locales de Workshop. Ce journal de diagnostic peut contenir le chemin de l’installation ; il n’enregistre pas les sauvegardes ni les clés. Une erreur Python.Runtime ne prouve pas à elle seule que WebView2 manque. Si le journal indique un problème WebView2, installez le runtime officiel Microsoft correspondant.

## Premier lancement et compte GarlicSaves

Acceptez l’accord après lecture. « Me guider » propose le parcours GarlicSaves ou celui de Save Wizard. Le guide se rouvre depuis le bouton principal ou Aide. L’acceptation est conservée sur cet ordinateur ; les utilisateurs existants ne sont pas interrompus au démarrage.

GarlicSaves déchiffre et rechiffre en ligne ; Workshop modifie les données sur votre ordinateur. Créez votre propre compte sur https://garlicsaves.com/ et connectez-vous avec votre nom d’utilisateur/mot de passe GarlicSaves. Aucun nouveau compte Google n’est requis par ce parcours.

Sur le site, ouvrez Contribute. Dans Key name, donnez un libellé à la clé, par exemple « Dead Island 2 Workshop », puis Generate. Copiez la clé et revenez DANS L’APPLICATION Workshop. Ouvrez PS4 Déchiffrer / Chiffrer → Clé et paramètres de connexion ; collez la clé et choisissez Enregistrer la clé puis Tester la connexion. Le guide de configuration propose aussi Enregistrer et tester la clé. Ne partagez jamais la clé, le mot de passe ou les codes de vérification dans une capture ou un message.

La clé est conservée dans le Trousseau macOS ou le Gestionnaire d’informations d’identification Windows. Le test n’envoie aucune sauvegarde. Une clé acceptée ne prouve pas le droit de soumettre des tâches : GarlicSaves peut exiger l’activation de « general save-job API access » par ses administrateurs pour les nouvelles clés. Les envois par le site utilisent un parcours distinct ; Workshop ne prétend pas l’automatiser.

## Ouvrir et déchiffrer

Copiez la sauvegarde PS4 depuis la console sur USB, puis branchez ce support à l’ordinateur. Le dossier normal est PS4/SAVEDATA/identifiant-compte/CUSA… ; conservez ensemble le fichier de sauvegarde chiffré et son .bin.

Choisissez Sauvegardes USB, sélectionnez votre sauvegarde et Déchiffrer la sauvegarde sélectionnée. Confirmez l’envoi. Les originaux sont sauvegardés avant traitement. Gardez Workshop ouvert et attendez le résultat. Le service distant peut être occupé même si l’application répond. Le message indique l’attente et la dernière réponse ; une animation n’est pas une estimation de fin. En cas de délai dépassé ou d’erreur HTTP, vérifiez la tâche sur GarlicSaves avant de soumettre de nouveau. Rouvrir le dernier déchiffrement récupère un résultat local valide.

Avec Save Wizard, ouvrez son export déchiffré dans Workshop. Vous devrez ensuite réimporter la copie modifiée via Save Wizard pour la rechiffrer. L’application n’effectue pas cette étape externe pour vous.

## Modifier les armes

Choisissez un personnage ou emplacement à gauche, puis une arme. Le nombre à côté du modèle indique les exemplaires dans la destination choisie, en tenant compte des ajouts et suppressions en attente. Les silhouettes sont indicatives.

Mods et avantages : cochez les améliorations voulues, recherchez ou filtrez celles installées. Survolez une entrée pour lire son effet. Copier/Coller les avantages transfère un ensemble. Un préréglage nommé conserve cet ensemble après redémarrage ; appliquer un préréglage remplace la sélection de l’arme. Supprimer un préréglage ne retire pas ses effets des armes déjà modifiées. Les types de dégâts/niveaux peuvent être incompatibles en jeu. Tout sélectionner les mods inclut le catalogue entier, pas seulement les résultats visibles. Les doublons d’améliorations ne sont pas ajoutés.

Niveau et rareté : modifiez les valeurs de l’arme. Les valeurs hors de la plage normale sont expérimentales. Le niveau du personnage se règle séparément.

Pour modifier un groupe, choisissez un personnage/emplacement, cochez des armes ou Tout sélectionner, puis Modifier la sélection. Vous pouvez appliquer/retirer un avantage, appliquer un préréglage ou régler niveau/rareté. Seules les armes cochées et modifiables sont concernées. Les attaques non modifiables et les suppressions sont exclues. Le bouton Appliquer / Retirer à côté d’un avantage permet aussi un traitement par portée explicitement choisie.

Créer une arme : choisissez le modèle, la destination, le niveau, la rareté et les avantages. Les casiers et objets non réclamés partagés existent séparément en mode normal et Nouvelle partie +. Limites : inventaire 16, casier 64 ; capacité des objets non réclamés non vérifiée. Limite de l’éditeur : 256 nouvelles armes par exportation. Le contenu DLC correspondant peut être nécessaire.

Dupliquer copie l’état complet avec de nouveaux identifiants. Remplacer change le modèle dans le même emplacement. Supprimer l’arme prépare sa suppression ; Annuler la suppression la restaure avant exportation. Copier/Coller l’arme remplace l’arme de destination dans l’éditeur. Ces actions ne sont enregistrées qu’à l’exportation ou finalisation.

## Personnage, ressources, munitions et durabilité

Personnage et ressources règle le niveau/XP et l’argent séparément. Les remplissages utilisent les limites normales : 99 matériaux/morceaux de zombies, 5 trousses, 3 fusibles. Remplir à 50 % règle les matériaux et morceaux à 50, les trousses et fusibles à leur maximum normal ; argent inchangé.

Munitions de réserve : Rétablir le maximum normal ajoute les types absents et regroupe les doublons. Maximums : cartouches 30, balles lourdes 30, pistolet 75, fusil 90, clous 60, carreaux 15, disques 24. Les champs personnalisés peuvent dépasser ces valeurs, mais le jeu peut limiter ou réinterpréter les nombres. Des essais à 9999 ont produit des piles incohérentes ; testez un seul type à la fois. Cela ne change pas la capacité des chargeurs.

Durabilité : les valeurs élevées ne garantissent pas une usure plus lente. Les essais précédents à 9999 n’ont pas démontré cet effet. Pour restaurer un état normal, réparez l’arme dans le jeu, sauvegardez, déchiffrez et enregistrez la référence d’état maximal. Les armes sans référence correspondante sont ignorées ; changer leurs statistiques invalide leur référence.

## Recommencer l’histoire après le prologue

Dans Personnage et ressources → Réinitialiser l’histoire, sélectionnez le personnage. Le point de départ est près de la benne avant le manoir d’Emma, avec le prologue terminé et une progression à 1/39. Niveau/XP, identité, inventaire, armes, ressources et autres propriétés du personnage sont conservés. Les missions secondaires, objets perdus et DLC sont réinitialisés dans le mode actuel.

Workshop doit d’abord mémoriser localement un point de départ vérifié pour la version du jeu et le mode, en ouvrant une sauvegarde correspondante une seule fois. Ce personnage peut ensuite progresser normalement ; inutile de garder un personnage inutilisé. Aucun point de départ personnel n’est distribué avec l’application. Les essais sur console sont distincts des contrôles de fichier.

## Enregistrer et remettre sur la console

Les modifications restent en mémoire. Vérifier et exporter valide et écrit une copie déchiffrée distincte ; cela ne signifie pas encore que le support USB est prêt. Avec Save Wizard, importez cette copie dans la sauvegarde d’origine, puis appliquez/rechiffrez.

Avec GarlicSaves, Finaliser et rechiffrer valide, envoie, rechiffre pour le même compte PSN, vérifie le résultat par un nouveau déchiffrement, crée une copie de secours de la destination puis écrit au bon emplacement USB. Gardez le support connecté et Workshop ouvert. Attendez le message explicite d’enregistrement USB vérifié.

Éjectez le support en sécurité, branchez-le à la console, connectez-vous au bon compte PSN et copiez les données PS4 depuis USB vers le stockage système. Lancez le jeu et vérifiez. Ne remplacez jamais aveuglément un seul fichier d’une paire chiffrée.

## Copies de secours, profils et mises à jour

Créer une copie de secours permet un nom explicite ; les anciennes copies ne sont pas remplacées. Les sauvegardes chiffrées se restaurent sur USB ; les copies déchiffrées Dead Island 2 s’ouvrent dans l’éditeur. Retrouvez les copies depuis Aide. Les noms des profils sont des libellés locaux : renommer un libellé ne change pas l’identifiant PSN et ne réattribue pas une sauvegarde.

Les outils supplémentaires peuvent réattribuer vers un autre profil choisi, avec confirmation et copies de secours des destinations. Ils dépendent de la prise en charge du service pour chaque jeu. Ne les utilisez que pour les comptes et fichiers autorisés.

Mac : Aide → Rechercher des mises à jour ; l’installation peut quitter puis rouvrir Workshop. Windows : la commande ouvre les publications ; téléchargez et extrayez le nouveau ZIP, fermez Workshop puis lancez l’installateur pour mettre à jour le même raccourci. Vos données locales restent conservées.
