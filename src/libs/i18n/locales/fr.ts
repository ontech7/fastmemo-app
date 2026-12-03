const fr = {
  languageCode: "fr",
  languageName: "Français",

  date: {
    mon: "Lun",
    tue: "Mar",
    wed: "Mer",
    thu: "Jeu",
    fri: "Ven",
    sat: "Sam",
    sun: "Dim",
  },
  changelog: {
    title: "Quoi de neuf?",
    updated_to: "Mise à jour vers la {{version}}",
    whats_new: "Nouveautés",
    new_in: "Nouveautés de la {{version}}",
    new_in_hint: "Merci d'utiliser Fast Memo",
    show_more: "Afficher plus",
    show_less: "Afficher moins",
    more_count: "{{count}} de plus",
    previous: "Versions précédentes",

    web: {
      description_2_2_1: `• 30 nouvelles icônes de catégories pour le quotidien : famille, repas, santé, voyages, animaux, factures et plus, suggérées pendant que vous tapez le nom.
• « Tous » est toujours en premier dans la barre des catégories, et sur la page Organiser il a sa propre icône et un cadenas.
• Créer une catégorie : le bouton de confirmation est désormais en haut et ne cache plus les icônes.`,
      description_2_2_0: `• Éditeur repensé : titres, citations, cases à cocher, blocs de code, surligneur et Markdown, et images collées ou glissées.
• Liens entre notes : tapez [[ pour lier une autre note, et ouvrez-la d'un clic.
• Rappels : créez-le depuis une note, il sonne sur vos téléphones.
• Recherche unique : trouve un mot dans toutes les notes et catégories, et ouvre la note au bon endroit.
• Historique : revenez à une version précédente d'une note.
• Clavier : les flèches parcourent les notes, Entrée en ouvre une, Suppr la met à la corbeille.
• Clic droit et sélection : un menu sur les notes, et la sélection avec Ctrl/Cmd + clic et Maj + clic.
• Impression et PDF : depuis la boîte de dialogue du système, avec du vrai texte et non plus une image.
• Zoom de la fenêtre : Ctrl/Cmd + et −, mémorisé à la réouverture.
• Glisser pour réorganiser : tableaux, listes et catégories, plus fluide.
• Listes : Entrée crée l'élément suivant, et les éléments terminés se masquent ou se suppriment.
• Notes de code : rechercher et remplacer.
• Copies : dupliquez une note depuis son menu.
• Diverses corrections et améliorations.`,

      description_2_1_0: `• L'assistant IA aussi sur l'ordinateur : corrigez, raccourcissez, traduisez et résumez, le tout sur votre appareil.
• Connectez des agents IA comme Claude ou Cursor à vos notes via MCP : désactivé par défaut, et les notes verrouillées ou masquées restent hors de portée.
• Une fenêtre digne d'une app : barre de titre sombre, sans menus ni raccourcis du navigateur.
• Diverses corrections et améliorations.`,

      description_2_0_0: `• Synchronisez avec votre propre FastMemo Server, à la place de Firebase.
• Synchronisation en temps réel entre vos appareils.
• Raccourcis clavier et, sur Mac, une barre de menus.
• Cliquez sur une image pour la redimensionner, la faire pivoter ou l'enregistrer.
• Une app plus rapide et diverses corrections.`,

      description_1_2_0: `• Synchronisation cloud chiffrée de bout en bout : vos notes sont protégées avec votre propre clé.
• Nouvelle barre de « note rapide » pour saisir une note instantanément depuis l'accueil.
• Section d'aide repensée avec recherche intelligente par IA.
• Diverses corrections et améliorations.`,

      description_1_1_1: `• Ajout des notes hors ligne : conservez une note uniquement sur cet appareil, sans la synchroniser sur le cloud.
• Reconnaissance vocale 2.0 : dictee vocale amelioree avec nettoyage automatique par IA.
• L'Assistant IA peut desormais suggerer une categorie a partir du titre de la note.
• Ajout d'annuler/retablir et du barre dans l'editeur de texte.
• Le deverrouillage sur ordinateur prend desormais en charge Touch ID et Windows Hello.
• Corrections diverses.`,

      description_1_0_0: `• Premiere version stable de Fast Memo Desktop (hors BETA).
• Nouveau design moderne dans toute l'app, avec la nouvelle police Geist, des surfaces glass et des degrades.
• Onboarding repense avec de nouvelles etapes d'introduction.
• Ajout des parametres de creation de note pour personnaliser les valeurs par defaut.
• Ajout du mode par etapes pour les notes To-Do.
• Corrections diverses.`,

      description_0_3_0: `• Ajout d'un nouveau type de note : Code, avec editeur integre, coloration syntaxique, onglets multiples et detection automatique du langage.
• Ajout de la fonction rechercher et remplacer dans les notes texte.
• Ajout de l'exportation de notes.
• Corrections diverses.`,

      description_0_2_0: `• Possibilite de deplacer les colonnes kanban.
• Animations ameliorees.
• Corrections diverses.`,

      description_0_1_1: `• Synchronisation Cloud corrigée au démarrage de l'application.
• Les notes sont désormais correctement triées après chaque synchronisation.`,

      description_0_1_0: `• Première version de Fast Memo Desktop (BETA) avec toutes les fonctionnalités mobiles.`,
    },

    mobile: {
      description_4_1_0: `• Éditeur repensé : titres, citations, cases à cocher, blocs de code, surligneur et Markdown.
• Liens entre notes : tapez [[ pour lier une autre note, et ouvrez-la d'un toucher.
• Rappels : une notification à l'heure choisie, depuis une note.
• Recherche unique : trouve un mot dans toutes les notes et catégories, et ouvre la note au bon endroit.
• Widgets : une nouvelle note depuis l'écran d'accueil, ou une note toujours en vue.
• Historique : revenez à une version précédente d'une note.
• Partager vers Fast Memo : texte, liens et photos d'autres apps deviennent une note.
• Glisser pour réorganiser : tableaux, listes et catégories, plus fluide.
• Listes : Entrée crée l'élément suivant, et les éléments terminés se masquent ou se suppriment.
• Notes de code : rechercher et remplacer.
• Photos et copies : prenez une photo directement dans une note de texte, ou dupliquez une note.
• Raccourcis sur l'icône : nouvelle note, nouvelle liste et dictée.
• Une app plus rapide et diverses corrections.`,

      description_4_0_0: `• Synchronisez avec votre propre FastMemo Server, à la place de Firebase.
• Synchronisation en temps réel entre vos appareils.
• Assistant IA avec les nouveaux modèles Qwen3.5 : corrigez, raccourcissez, traduisez et résumez.
• Touchez une image pour la redimensionner, la faire pivoter ou la partager.
• Une app plus rapide et diverses corrections.`,

      description_3_2_0: `• Synchronisation cloud chiffrée de bout en bout : vos notes sont protégées avec votre propre clé.
• Nouvelle barre de « note rapide » pour saisir une note instantanément depuis l'accueil.
• Section d'aide repensée avec recherche intelligente par IA.
• Diverses corrections et améliorations.`,

      description_3_1_1: `• Ajout des notes hors ligne : conservez une note uniquement sur cet appareil, sans la synchroniser sur le cloud.
• Reconnaissance vocale 2.0 : dictee vocale amelioree avec nettoyage automatique par IA.
• L'Assistant IA peut desormais suggerer une categorie a partir du titre de la note.
• Ajout d'annuler/retablir et du barre dans l'editeur de texte.
• Corrections diverses.`,

      description_3_0_0: `• Nouveau design moderne dans toute l'app, avec la nouvelle police Geist, des surfaces glass et des degrades.
• Onboarding repense avec de nouvelles etapes d'introduction.
• Ajout des parametres de creation de note pour personnaliser les valeurs par defaut.
• Ajout du mode par etapes pour les notes To-Do.
• Icone de l'app et ecran de demarrage renouveles.
• Corrections diverses.`,

      description_2_9_1: `• Ajout d'un nouveau type de note : Code, avec editeur integre, coloration syntaxique, onglets multiples et detection automatique du langage.
• Ajout du modele Qwen 2.5 7B avec detection de la RAM de l'appareil. Nouvelles actions AI pour le code : Expliquer le code et Ajouter des commentaires.
• Ajout de la fonction rechercher et remplacer dans les notes texte.
• Ajout de l'exportation de notes.
• Corrections diverses.`,

      description_2_8_0: `• Assistant IA self-hosted (Qwen 2.5) avec des fonctions intelligentes pour les notes. Configurez-le dans Parametres -> Assistant IA.
• Possibilite de deplacer les colonnes kanban.
• Animations ameliorees.
• Corrections diverses.`,

      description_2_7_1: `• Synchronisation Cloud corrigée au démarrage de l'application.
• Les notes sont désormais correctement triées après chaque synchronisation.`,

      description_2_7_0: `• Correction du glisser-déposer Kanban sur mobile, tablette et bureau.
• Alignement des applications mobile et bureau.
• Lancement officiel de l'application de bureau.`,

      description_2_6_2: `• Ajout d’une note de type Kanban.
• Refonte de l’écran d’accueil lors de l’appui sur « + ».
• Le type de note est désormais affiché comme un badge en haut.
• Corrections diverses.`,

      description_2_5_3: `• Corrections diverses.`,

      description_2_5_2: `• Ajout de la possibilité de réorganiser les notes par date de création et date de mise à jour.
• Ajout de la possibilité de changer de langue directement depuis les paramètres.
• Refonte des modales.
• Corrections diverses.`,

      description_2_4_2: `• Structure interne de l’application revue et améliorée pour plus de rapidité et de stabilité.
• Ajout de la reconnaissance vocale pour la transcription des notes (texte et listes).
• Ajout de la fonctionnalité de recherche approfondie (texte et listes).
• Corrections diverses.`,

      description_2_3_0: `• Ajout de la langue japonaise.
• Mise à jour des webhooks à la version BETA 2.0.
• Corrections diverses.`,

      description_2_2_1: `• Ajout de la possibilité de masquer les notes.
• Ajout de la possibilité de signaler un problème dans Paramètres → Commentaires et Assistance.
• Corrections diverses.`,

      description_2_1_0: `• Ajout du nombre de lettres de note et de la taille maximale des notes.
• Ajout du nombre d'éléments dans la note ToDo.
• Ajout d'une limite maximale pour les appareils cloud (3).
• Corrections diverses.`,

      description_2_0_0: `• Ajout de Cloud Sync avec Google Firebase.
• Ajout de la gestion des Webhooks (pour utilisateur expert).
• Ajout d'options d'alignement à gauche et au centre pour les notes textuelles.
• Ajout d'un code secret pour certaines options.
• Modification de la taille de tous les éléments.
• Conception modifiée pour l'écran de code secret.
• Modification du style de la note To-Do.
• Corrections diverses.`,

      description_1_4_0: `• Ajout d'une note de type To-Do.
• Corrections diverses.`,

      description_1_3_0: `• Ajout de traductions pour l'italien, l'espagnol, le français, l'allemand et le chinois.
• Ajout de nouvelles icônes pour les catégories.
• Corrections diverses.`,

      description_1_2_1: `• Sortie en production.
• Notes ajoutées, notes temporaires, catégories, etc.
• Code secret ajouté.
• Corrections diverses.`,
    },
  },
  intro: {
    step1: "Ajoutez vos notes en un clic.",
    step2: "Enrichissez votre texte en utilisant la barre d'outils du bas.",
    step3: "Créer une liste de tâches pour gérer vos tâches.",
    step4: "Visualisez vos idées avec des tableaux Kanban.",
    step5: "Prenez note de vos snippets.",
    step6: "Créez votre propre catégorie selon vos besoins.",
    step7: "Insérez un code secret pour masquer vos notes.",
    step8: "Synchronisez vos notes entre vos appareils : sur votre Firebase ou votre propre serveur.",
    title: "Qu'est-ce que Fast Memo?",
    continue: "Continuer",
  },
  setupcode: {
    title: "Code Secret",
    firstCode_1: "Créez un code secret pour cacher vos notes.",
    firstCode_2: "Vous pourrez passer à l'empreinte digitale à partir des paramètres.",
    repeatCode: "Répétez votre code secret.",
    savedCode: "Votre code secret a été enregistré!",
    error: "Le code saisi ne correspond pas. Essayer à nouveau.",
  },
  secretcode: {
    title: "Code secret",
    oldCode: "Mettez votre ancien code secret.",
    newCode: "Mettez maintenant votre nouveau code secret.",
    repeatCode: "Répétez votre nouveau code secret.",
    savedCode: "Votre nouveau code secret a été enregistré !",
    unlockCode: "Insérez votre code secret",
    error: "Le code que vous avez entré ne correspond pas. Essayer à nouveau.",
  },
  tour: {
    step: "{{current}} sur {{total}}",
    skip: "Passer",
    got_it: "Compris",
    create_title: "Votre première note",
    create_text: "Touchez + pour commencer à écrire. La flèche à côté ouvre les autres types : Liste, Kanban et Code.",
    write_title: "Écrivez, c'est tout",
    write_text: "Tout est enregistré pendant que vous écrivez. Quand vous avez fini, touchez la flèche en haut à gauche.",
    explore_title: "Un dernier conseil",
    explore_text:
      "Appuyez longuement sur une note pour la sélectionner : vous pouvez la marquer comme importante, la verrouiller, la masquer ou la supprimer. Les catégories, la corbeille et les réglages sont dans la barre de gauche.",
  },
  home: {
    notes: "Notes",
    search: "Chercher quelque chose...",
    search_in: "Dans {{category}}",
    search_elsewhere: "Autres catégories",
    tags_title: "Tags dans vos notes",
    quickNote: "Note rapide…",
    selected_count: "{{count}} sélectionnées",

    filters: {
      orderBy: "Trier par:",
      createdAt: "Date de création",
      updatedAt: "Date de mise à jour",
    },
  },
  note: {
    photo_denied: "Fast Memo ne peut pas utiliser l'appareil photo : autorisez-le dans les réglages du système",
    photo_failed: "L'appareil photo n'a pas pu être ouvert",
    not_found: "Note introuvable",
    format: {
      undo: "Annuler",
      redo: "Rétablir",
      style: "Style de ligne",
      bold: "Gras",
      italic: "Italique",
      underline: "Souligné",
      lists: "Listes",
      insert: "Insérer",
      more: "Plus",
      normal: "Normal",
      h1: "Titre 1",
      h2: "Titre 2",
      quote: "Citation",
      code_block: "Bloc de code",
      bullets: "Liste à puces",
      numbers: "Liste numérotée",
      checks: "Cases à cocher",
      image: "Image",
      photo: "Photo",
      link: "Lien",
      note_link: "Lien vers une note",
      rule: "Ligne",
      inline_code: "Code en ligne",
      highlight: "Surligné",
      strike: "Barré",
      align_left: "Aligner à gauche",
      center: "Centrer",
      sub: "Indice",
      sup: "Exposant",
    },
    link: {
      title: "Lien",
      text: "Texte",
      address: "Adresse",
      invalid: "Seules les adresses web, les adresses e-mail et les numéros de téléphone peuvent être liés.",
      open: "Ouvrir",
      edit: "Modifier",
      remove: "Supprimer le lien",
      search_notes: "Rechercher une note…",
    },
    update_to_open: "Mettez à jour Fast Memo pour ouvrir cette note",
    duplicated: "Note dupliquée",
    duplicate_failed: "La note n'a pas pu être dupliquée",
    title_placeholder: "Titre",
    description_placeholder: "Écrivez quelque chose ici...",
    characters: "caractères",
    progress: "<hl>{{done}}</hl> sur {{total}} terminés",
    mode_free: "Liste",
    mode_steps: "Étapes",
    hide_done: "Masquer les terminées",
    show_done: "Afficher les terminées",
    delete_done: "Supprimer les terminées",
    delete_done_title: "Supprimer les éléments terminés ?",
    delete_done_text: "Les éléments terminés de cette liste seront supprimés.",
    hidden_done: "Terminées masquées : {{count}}",
    emptied_to_trash: "La note vide a été placée dans la corbeille",
    show: "Afficher",
    ongoing: "En cours",
    created: "Créé: ",
    updated: "Modifié: ",
    type: {
      todo: "Liste",
      kanban: "Kanban",
      text: "Texte",
      code: "Code",
    },
    settings: {
      reminder: "Rappel",
      widget_show: "Afficher dans le widget",
      widget_remove: "Retirer du widget",
      open: "Ouvrir",
      move_to_trash: "Mettre à la corbeille",
      delete: "Supprimer",
      important: "Important",
      protect: "Protéger",
      readonly: "Lecture seulement",
      hide: "Cacher",
      make_offline: "Rendre hors ligne",
      sync_to_cloud: "Synchroniser avec le cloud",
      made_offline: "La note est maintenant hors ligne",
      synced_as_duplicate: "Synchronisée dans le cloud en tant que copie",
      duplicate: "Dupliquer",
      history: "Historique",
      changecategory: "Changer de catégorie",
      share: "Partager",
      export: "Exporter",
      export_description: "Choisissez le format d'exportation",
      export_print: "Imprimer ou enregistrer en PDF",
      export_txt: "Texte brut (.txt)",
      info: "Informations",
    },
    info: {
      title: "Informations",
      type: "Type",
      category: "Catégorie",
      created: "Créée",
      updated: "Modifiée",
      flags: "Indicateurs",
      no_flags: "Aucun",
      offline: "Hors ligne",
      close: "Fermer",
    },
    find_replace: {
      search_placeholder: "Rechercher...",
      replace_placeholder: "Remplacer par...",
      replace_short: "Rempl.",
      replace_one: "Remplacer",
      replace_all: "Tout",
    },
    image: {
      size: "Taille",
      size_s: "S",
      size_m: "M",
      size_l: "L",
      size_full: "Pleine",
      align: "Alignement",
      view: "Afficher",
      rotate: "Pivoter",
      share: "Partager",
      save: "Enregistrer",
      delete: "Supprimer",
      failed: "Cette image ne peut être ni modifiée ni partagée",
      not_added: "Impossible d'ajouter l'image",
    },
  },
  kanban: {
    add_column: "Ajouter une colonne",
    add_card: "Ajouter une carte",
    column_name_placeholder: "Nom de la colonne",
    delete_column: "Supprimer la colonne",
    move_to: "Déplacer vers",
    no_columns: "Aucune colonne.\nAjoutez-en une pour commencer.",
    no_cards: "Aucune carte",
    columns_count: "colonnes",
    cards_count: "cartes",
    delete_column_confirm: "Supprimer la colonne « {{name}} » avec toutes ses cartes ({{count}}) ?",
    unnamed_column: "Sans nom",
  },
  code: {
    add_tab: "Ajouter un onglet",
    tab_title_placeholder: "Nom du fichier",
    code_placeholder: "Écrivez votre code ici...",
    max_tabs_reached: "Maximum de 6 onglets atteint",
    delete_tab: "Supprimer l'onglet",
    delete_tab_confirm: "Voulez-vous vraiment supprimer cet onglet ? Cette action est irréversible.",
    language: "Langage",
    plain_text: "texte brut",
  },
  changecategory: {
    title: "Changer de Catégorie",
  },
  cloudsync: {
    conflict_suffix: "(conflit)",
    note_too_large:
      "« {{title}} » est trop volumineuse pour ce cloud : elle est maintenant hors ligne, sur cet appareil uniquement.",
    notes_too_large:
      "{{count}} notes sont trop volumineuses pour ce cloud : elles sont maintenant hors ligne, sur cet appareil uniquement.",
    unreachable_server: "Serveur injoignable",
    unreachable_firebase: "Firebase injoignable",
    unreachable_pending: "{{count}} en attente",
    unreachable_body: "Vos modifications restent sur cet appareil et partent d'elles-mêmes dès qu'il est de nouveau joignable.",
    unreachable_pending_notes: "Notes en attente d'envoi : {{count}}.",
    unreachable_last: "Dernière synchronisation : {{time}}.",
    unreachable_vpn: "Si vous vous connectez via un VPN (WireGuard, par exemple), vérifiez qu'il est activé.",
    reachable_server: "Serveur joignable",
    reachable_firebase: "Firebase joignable",
    unreachable_check_server: "Vérifiez que votre FastMemo Server est allumé.",
    unreachable_check_firebase: "Vérifiez votre connexion, puis réessayez.",
    conflict_copies:
      "Modifiée sur deux appareils avant la synchronisation : les deux versions ont été gardées (l'une en copie)",
    open_on: "Ouverte sur {{devices}}",
    note_deleted_elsewhere: "Cette note a été mise à la corbeille. La modifier la restaure.",
    title: "Cloud Sync",
    syncing_1: "Synchronisation en cours...",
    syncing_2: "Attendre la fin",
    enable: "Activer Cloud sync",
    save: "Enregistrer les paramètres",
    edit: "Modifier les paramètres",
    resync: "Resynchroniser les données",
    resync_confirm_title: "Resynchroniser les données ?",
    resync_confirm_desc:
      "Cela envoie vos notes et catégories vers le cloud et télécharge celles qui y sont déjà stockées, en fusionnant les deux. Voulez-vous continuer ?",
    deleteDevices: "Gérer les appareils",
    handshakeFailed: "Échec de la tentative de connexion",
    handshakeFailedDesc: "Impossible de se connecter au serveur Firebase.",
    example: "ex. : {{value}}",
    provider: {
      title: "Synchroniser avec",
      firebase: "Google Firebase",
      firebase_desc: "Votre propre projet Firebase : gratuit et rapide à configurer, hébergé par Google.",
      server: "FastMemo Server",
      server_desc: "Votre propre serveur (PC, NAS, Raspberry Pi, VPS) : vos notes restent sous votre contrôle.",
    },
    server: {
      url: "Adresse du serveur",
      key: "Clé d'accès",
      http_warning: "HTTP n'est pas chiffré : sans souci via Tailscale ou un VPN comme WireGuard. Sinon, préférez HTTPS.",
      http_blocked:
        "Dans le navigateur, FastMemo ne joint que des adresses HTTPS. Pour HTTP, utilisez l'app Android ou de bureau.",
      http_confirm_title: "Se connecter en HTTP ?",
      http_confirm_desc:
        "HTTP n'est pas chiffré. Avec Tailscale ou un VPN comme WireGuard, aucun souci : le tunnel chiffre déjà le trafic. Sur un réseau ouvert, quiconque voit le trafic pourrait lire les titres de vos notes et les identifiants de votre appareil ; le contenu de vos notes reste chiffré de bout en bout.",
      http_confirm_ok: "Utiliser HTTP",
      handshake_failed_desc:
        "Impossible de joindre le serveur, ou la clé d'accès est incorrecte. Vérifiez l'adresse (par ex. https://notes.exemple.fr), la clé, et que le serveur est allumé. Pour un serveur sans HTTPS, tapez http:// devant l'adresse. L'application web exige une adresse HTTPS.",
    },
    vault: {
      setup_title: "Protégez vos notes",
      setup_desc:
        "Vous activez le chiffrement de bout en bout pour la synchronisation cloud. Choisissez un mot de passe de chiffrement : c'est la clé qui garde vos notes privées.",
      migrate_title: "Activer le chiffrement",
      migrate_desc:
        "Nous faisons passer votre synchronisation cloud au chiffrement de bout en bout. Choisissez un mot de passe de chiffrement : les notes déjà présentes dans votre cloud seront rechiffrées avec celui-ci, et vous le saisirez une fois sur chaque appareil.",
      point_private:
        "Vous seul pouvez lire vos notes — ni nous, ni celui qui les héberge. Elles sont chiffrées sur votre appareil avant d'être envoyées.",
      point_password:
        "Vos notes sont protégées par un mot de passe de chiffrement que vous choisissez et que vous seul connaissez.",
      point_devices: "Vous saisirez ce mot de passe une fois sur chaque appareil que vous synchronisez.",
      point_norecover:
        "Nous ne pouvons pas le réinitialiser pour vous. Si vous l'oubliez, vous aurez besoin de la clé de récupération que nous vous montrons ensuite — conservez-la donc en lieu sûr.",
      unlock_title: "Déverrouillez vos notes",
      unlock_desc: "Saisissez votre mot de passe de chiffrement pour lire et synchroniser vos notes sur cet appareil.",
      unlock_action: "Déverrouiller",
      recover_title: "Récupérez votre accès",
      recover_desc:
        "Mot de passe perdu ? Saisissez votre clé de récupération et choisissez un nouveau mot de passe de chiffrement.",
      recovery_title: "Clé de récupération",
      recovery_desc:
        "Notez-la et conservez-la en lieu sûr. C'est le seul moyen de retrouver vos notes si vous oubliez un jour votre mot de passe — et nous ne l'afficherons plus.",
      recovery_saved: "Je l'ai enregistrée",
      change_title: "Changer le mot de passe",
      change_desc:
        "Saisissez votre mot de passe actuel et choisissez-en un nouveau. Vos notes restent chiffrées et ne sont pas modifiées, et les appareils déjà déverrouillés continuent de fonctionner — seul le mot de passe change. Désormais, tout nouvel appareil aura besoin du nouveau mot de passe pour se déverrouiller.",
      change_action: "Changer le mot de passe",
      change_success: "Mot de passe de chiffrement modifié",
      changePassphrase: "Changer le mot de passe",
      reset_title: "Réinitialiser le chiffrement",
      reset_desc:
        "À n'utiliser que si vous avez perdu à la fois votre mot de passe et votre clé de récupération. Cela supprime les notes chiffrées du cloud et repart de zéro. Les notes de cet appareil sont conservées et renvoyées avec un nouveau mot de passe.",
      reset_action: "Réinitialiser le chiffrement",
      resetVault: "Réinitialiser le chiffrement",
      passphrase_placeholder: "Mot de passe de chiffrement",
      passphrase_confirm_placeholder: "Confirmer le mot de passe",
      current_passphrase_placeholder: "Mot de passe actuel",
      new_passphrase_placeholder: "Nouveau mot de passe",
      recovery_key_placeholder: "Clé de récupération",
      passphrase_too_short: "Utilisez au moins 8 caractères",
      passphrase_mismatch: "Les mots de passe ne correspondent pas",
      wrong_passphrase: "Mot de passe incorrect, réessayez",
      wrong_recovery_key: "Cette clé de récupération n'est pas valide",
      forgot_passphrase: "Mot de passe oublié ?",
      continue: "Continuer",
      creating: "Configuration du chiffrement…",
      migrating: "Chiffrement de vos notes…",
      unlocking: "Déverrouillage…",
      saving: "Enregistrement…",
      finishing: "Finalisation…",
      uploading: "Chiffrement et envoi de vos notes…",
      resetting: "Réinitialisation…",
      error_generic: "Une erreur s'est produite. Veuillez réessayer.",
      verify_failed: "Impossible de vérifier l'état du chiffrement. Vérifiez votre connexion et réessayez.",
      locked_prompt: "Vos notes sont verrouillées — déverrouillez-les dans les paramètres Cloud pour synchroniser.",
      setup_prompt:
        "Configurez le chiffrement de bout en bout dans les paramètres Cloud pour protéger et synchroniser vos notes.",
      setup_action: "Activer le chiffrement",
      setup_cta_hint:
        "Vos notes ne sont pas encore chiffrées. Activez le chiffrement de bout en bout pour les protéger — cela ne prend qu'un instant.",
      locked_cta_title: "La synchronisation est en pause",
      locked_cta_hint:
        "Vos notes sont chiffrées et verrouillées sur cet appareil, la synchronisation cloud est donc suspendue. Saisissez votre mot de passe de chiffrement pour les déverrouiller et reprendre la synchronisation.",
      enable_hint:
        "La synchronisation cloud est chiffrée de bout en bout — vous seul pouvez lire vos notes, ni nous ni celui qui les héberge.",
      prompt_title: "Synchronisation en pause",
      prompt_desc:
        "Vos notes ne sont pas encore synchronisées. Terminez la configuration du chiffrement dans les paramètres Cloud pour réactiver la synchronisation.",
      prompt_close: "Fermer",
      prompt_go: "Aller à Cloud Sync",
      backup_hint:
        "Conseil : exportez une sauvegarde chiffrée de vos notes avant de continuer. C'est facultatif, mais c'est une solution de repli sûre en cas de problème.",
      backup_action: "Sauvegarde rapide",
    },
  },
  synceddevices: {
    title: "Des appareils connectés",
    lastSync: "Dernière synch.: ",
    error_fetching: "Impossible de charger les appareils",
    error_body: "Un problème est survenu lors de la lecture. Réessayez dans un instant.",
    offline_body: "Vos appareils s'afficheront ici dès que vous serez de nouveau en ligne.",
    upToDate: "À jour",
    pending: "{{count}} en attente",
    mostRecent: "Plus récent",
    count: "({{count}}/{{limit}}) appareils",
    remove_title: "Retirer cet appareil ?",
    remove_description:
      "{{name}} sera déconnecté de la synchronisation. Ses notes restent sur cet appareil, mais elles ne seront plus synchronisées tant que vous ne le reconnecterez pas.",
    remove_confirm: "Retirer",
  },
  createcategory: {
    title_create: "Créer une Catégorie",
    title_update: "Mettre à jour la Catégorie",
    name_title: "Nom",
    name_placeholder: "Entrez le nom de la catégorie ici...",
    icon_title: "Icône",
    suggested_title: "Suggérés",
    notes_num: "Notes: ",
  },
  organizecategory: {
    title: "Organiser",
  },
  trashednotes: {
    title: "Notes supprimées",
    countdown: "Supprimer en: {{days}} jours, {{hours}} heures e {{minutes}} minutes",
    settings: {
      delete_all: "Supprimer tout",
      restore_all: "Restaurer tout",
      delete_selected: "Supprimer sélectionnéee",
      restore_selected: "Restaurer sélectionnée",
    },
  },
  webhooks: {
    title: "Webhooks",
    addTextNote: "Ajouter une note textuelle",
    addTodoNote: "Ajouter une note de tâche",
    addKanbanNote: "Ajouter une note Kanban",
    addCodeNote: "Ajouter une note Code",
    updateNote: "Mettre à jour la note",
    temporaryDeleteNote: "Note de suppression temporaire",
    deleteNote: "Supprimer la note",
    restoreNote: "Restaurer la note",
    createCategory: "Créer une catégorie",
    deleteCategory: "Supprimer la catégorie",
    updateCategory: "Mettre à jour la catégorie",
    exportData: "Exporter des données",
    exporData: "Exporter des données",
    importData: "Importer des données",
    wipeData: "Effacer les données",
  },
  mcp: {
    title: "Serveur MCP",
    enable_label: "Autoriser les agents IA à utiliser Fast Memo",
    enable_line: "Les agents IA de cet ordinateur, comme Claude Code, peuvent chercher, lire et ajouter des notes.",
    provider_warning: "Ce qu'un agent lit est envoyé au fournisseur du modèle qu'il utilise.",
    tools_section: "Outils",
    tools: {
      fastmemo_create_note: "Créer des notes",
      fastmemo_list_categories: "Lister les catégories",
      fastmemo_search_notes: "Rechercher des notes",
      fastmemo_read_note: "Lire des notes",
      fastmemo_set_note_flags: "Modifier les indicateurs d'une note",
      fastmemo_help: "Lire l'aide",
      fastmemo_check_update: "Rechercher des mises à jour",
      fastmemo_edit_note: "Modifier des notes",
      fastmemo_trash_note: "Mettre des notes à la corbeille",
    },
    tool_lines: {
      fastmemo_create_note: "Ajoute une note de texte, de tâches, kanban ou de code.",
      fastmemo_list_categories: "Affiche les noms de vos catégories.",
      fastmemo_search_notes:
        "Trouve des notes par titre ou contenu. Les notes verrouillées et masquées ne sont jamais trouvées.",
      fastmemo_read_note: "Lit le contenu d'une note. Les notes verrouillées et masquées ne peuvent pas être lues.",
      fastmemo_set_note_flags: "Marque une note comme importante, en lecture seule ou verrouillée.",
      fastmemo_help: "Lit les sujets de l'aide de Fast Memo.",
      fastmemo_check_update: "Indique si une version plus récente existe. N'installe rien.",
      fastmemo_trash_note: "Met une note dans la corbeille temporaire, d'où vous pouvez la restaurer.",
    },
    edit_note_line: "Si désactivé, un agent ne peut modifier que les notes créées dans la même session.",
    background_label: "Rester actif en arrière-plan",
    background_line:
      "Activé : en fermant la fenêtre, Fast Memo reste en cours d'exécution avec une icône dans la zone de notification. Désactivé : la fermeture quitte l'application, et les agents ne l'atteignent que fenêtre ouverte.",
    connect_section: "Connecter un agent",
    connect_intro: "Ajoutez Fast Memo à votre agent avec le texte ci-dessous. Cela fonctionne quand MCP est activé.",
    client_claude_code: "Claude Code",
    client_codex: "Codex",
    client_json: "Claude Desktop et Cursor",
    json_files:
      "Enregistrez ce JSON dans claude_desktop_config.json pour Claude Desktop (Paramètres, Développeur, Modifier la configuration), ou dans ~/.cursor/mcp.json pour Cursor. Si le fichier contient déjà d'autres serveurs, ajoutez seulement l'entrée fastmemo dans mcpServers.",
    copy: "Copier",
    copied: "Copié",
    copy_failed: "Copie impossible. Sélectionnez le texte et copiez-le à la main.",
    copy_label: "Copier le texte pour {{client}}",
    moved_warning:
      "Fast Memo n'est pas dans le dossier Applications. Si vous le déplacez, la connexion cesse de fonctionner : placez-le dans Applications, puis copiez à nouveau le texte.",
    save_failed: "Impossible d'appliquer la modification : {{error}}",
    load_failed: "Impossible de lire les réglages : {{error}}",
  },
  generalsettings: {
    zoom_value: "Zoom : {{percent}} %",
    title: "Paramètres",
    basic: "Basique",
    cloudsync: "Cloud Sync",
    temporary_trash_lifespan: "Durée de la corbeille temporaire",
    days: "jours",
    change_secret_code: "Changez votre code secret",
    enable_fingerprint: "Activer l'empreinte digitale",
    fingerprint_reason: "Déverrouillez vos notes",
    advanced: "Avancé",
    show_hidden: "Afficher les notes masquées",
    export_import_data: "Exporter/Importer des données",
    export_import_popup_title: "Mot de passe secret",
    export_import_placeholder_input: "Entrez le code secret...",
    export_popup_description:
      "Écrivez votre mot de passe secret ici. Pensez à le sauvegarder sinon vous ne pourrez pas récupérer vos notes.",
    import_popup_description: "Écrivez votre mot de passe secret ici pour importer vos notes.",
    webhooks: "Webhooks",
    mcp: "MCP",
    voice_recognition: "Reconnaissance vocale",
    ai_assistant: "Assistant IA",
    note_creation: "Création de note",
    wipe_data: "Effacer les données",
    developer_options: "Options développeur",
    about: "À propos",
    about_the_app: "À propos de l'application",
    about_the_developer: "À propos du développeur",
    check_updates: "Vérifier les mises à jour",
    checking_updates: "Vérification...",
    update_available: "Mise à jour disponible",
    update_confirm: "Voulez-vous l'installer maintenant?",
    update_installing: "Téléchargement de la mise à jour : l'app redémarre une fois installée.",
    update_install: "Installer",
    update_downloading: "Téléchargement de la v{{version}}",
    update_download_hint: "Vous pouvez continuer à utiliser l'app : l'installation démarre à la fin du téléchargement.",
    update_hide: "Masquer",
    update_check_failed: "Impossible de vérifier les mises à jour : réessayez plus tard.",
    update_not_allowed: "Sans cette autorisation, Fast Memo ne peut pas installer la mise à jour.",
    update_download_failed: "Impossible de télécharger la mise à jour : réessayez plus tard.",
    update_not_verified:
      "Le fichier téléchargé n'est pas une mise à jour de Fast Memo signée comme cette app : il n'a pas été installé.",
    update_size: "Téléchargement : {{size}} Mo",
    no_updates: "Vous utilisez la dernière version.",
    feedback_and_help: "Commentaires et Aide",
    help: "Aider",
    changelog: "Journal des modifications",
    report: "Signaler un problème",
    suggest: "Recommander à un ami",
  },
  info: {
    title: "Information",
    fastmemo: "Fast Memo",
    app: "App",
    version: "Version",
    libraries: "Bibliothèques",
  },
  note_creation: {
    title: "Création de note",
    mode_section: "Mode",
    default_type_section: "Type de note par défaut",
    quick_note_section: "Note rapide",
    quick_note_label: "Barre de note rapide",
    quick_note_description:
      "Affiche une barre en bas de l'accueil pour écrire et enregistrer une note texte à la volée, sans ouvrir l'éditeur complet. Touchez, écrivez et envoyez.",
    mode: {
      simple: "Simple",
      simple_description: "Appuyer crée une note texte. Utilisez le menu pour les autres types.",
      smart: "Smart",
      smart_description: "Appuyer crée toujours le type choisi ci-dessous.",
      adaptive: "Adaptatif",
      adaptive_description: "Appuyer crée le même type que votre dernière note.",
    },
  },
  aboutdeveloper: {
    title: "Sur moi",
    role: "Senior Software Engineer",
    information: "Information",
    developer: "Développeur",
    website: "Site Internet",
    openLink: "Ouvrir le lien",
  },
  ai: {
    title: "Assistant IA",
    model: "Modèle",
    status: "Statut",
    settings: "Paramètres",
    enabled: "Activé",
    downloaded: "Téléchargé",
    not_downloaded: "Non téléchargé",
    downloading: "Téléchargement...",
    download_model: "Télécharger le modèle",
    download_notification: "Modèle d'IA pour FastMemo",
    download_waiting: "En attente du réseau...",
    download_failed: "Le téléchargement a échoué : réessayez.",
    download_no_space: "Pas assez d'espace pour le modèle : libérez-en un peu et réessayez.",
    download_background:
      "Vous pouvez quitter cet écran ou l'éteindre : le téléchargement continue, avec sa progression dans les notifications.",
    download_background_desktop:
      "Vous pouvez quitter cette page : le téléchargement continue. Si vous fermez l'application, cliquez à nouveau sur Télécharger le modèle : il reprend là où il s'était arrêté.",
    cancel: "Annuler",
    delete_model: "Supprimer le modèle",
    info: "L'assistant IA fonctionne entièrement sur votre appareil. Aucune donnée n'est envoyée à des serveurs externes. Le modèle se télécharge une fois (à partir de ~530 Mo) et reste stocké sur l'appareil.",
    model_light: "Rapide, qualité de base. 3Go+ RAM requis.",
    model_powerful: "Bon équilibre vitesse/qualité. 4Go+ RAM requis.",
    model_advanced: "Qualité maximale. 6Go+ RAM requis.",
    model_unavailable: "RAM insuffisante sur cet appareil",
    recommended: "Recommandé",
    old_models_title: "Anciens modèles IA : {{size}}",
    old_models_desc:
      "FastMemo utilise désormais les modèles Qwen3.5 : plus rapides et plus intelligents. Les anciens fichiers ne servent plus : supprimez-les maintenant, ou téléchargez un nouveau modèle et ils partiront d'eux-mêmes.",
    old_models_delete: "Supprimer les anciens modèles",
    old_models_confirm: "Supprimer les anciens modèles IA ({{size}}) ? FastMemo ne les utilise plus.",
    old_models_deleted: "Anciens modèles supprimés : {{size}} libérés",
    capabilities_title: "Que puis-je faire ?",
    cap: {
      generate_title: "Générer un titre à partir du contenu",
      summarize: "Résumer une note en quelques phrases",
      fix_grammar: "Corriger l'orthographe et la grammaire",
      shorten: "Rendre un texte plus court et concis",
      translate: "Traduire une note dans la langue de votre choix",
      suggest_items: "Suggérer de nouveaux éléments pour une liste",
      suggest_category: "Suggérer la meilleure catégorie pour une note",
      voice_cleanup: "Nettoyer le texte dicté avec la ponctuation",
    },
    unavailable_web: "L'Assistant IA n'est disponible que sur les appareils mobiles.",
    native_rebuild_needed: "L'Assistant IA nécessite une reconstruction native.\nExécutez : npx expo run:android",
    unavailable_computer: "L'IA n'est pas disponible sur cet ordinateur.",
    voice_only: "Voix uniquement",
    voice_only_hint: "Interagir avec l'assistant en utilisant uniquement votre voix",
    listening: "J'écoute...",
    tap_to_speak: "Appuyez sur le micro pour parler",
    sending_soon: "Envoi...",
    placeholder: "Que souhaitez-vous faire ?",
    processing: "Réflexion...",
    feedback: {
      note_created: 'Note "{{title}}" créée',
      property_toggled: "{{count}} note(s) mise(s) à jour",
      note_deleted: "{{count}} note(s) déplacée(s) vers la corbeille",
      category_changed: "{{count}} note(s) déplacée(s)",
      done: "Terminé",
      note_renamed: 'Note renommée en "{{title}}"',
      items_added: "{{count}} élément(s) ajouté(s)",
      category_created: 'Catégorie "{{name}}" créée',
      note_restored: "{{count}} note(s) restaurée(s)",
      category_switched: 'Passé à "{{name}}"',
      no_notes_found: "Aucune note correspondante trouvée",
      category_not_found: "Catégorie non trouvée",
      not_todo_note: "Cette note n'est pas une liste",
      category_exists: "La catégorie existe déjà",
      setting_changed: "Paramètre mis à jour",
      help_message:
        'Je peux créer des notes, listes et tableaux, supprimer, renommer, convertir et fusionner des notes.\nEssayez : "Fais une liste de courses avec lait et pain"\nVoir tout dans Paramètres > Assistant IA.',
      not_understood: "Je ne peux aider qu'avec les notes",
      error: "Un problème est survenu, réessayez",
      voice_unavailable: "Voix non disponible",
    },
    editor: {
      generate_title: "Générer un titre",
      summarize: "Résumer",
      suggest_items: "Suggérer des éléments",
      suggest_category: "Suggérer une catégorie",
      fix_grammar: "Corriger la grammaire",
      shorten: "Raccourcir",
      translate: "Traduire",
      translate_to: "Traduire en",
      app_language: "Langue de l'app",
      min_model: "Minimum",
      before: "Avant",
      after: "Après",
      apply: "Appliquer",
      content_changed: "La note a changé pendant que l'IA travaillait : relancez-la.",
      no_content: "Écrivez quelque chose d'abord",
      no_category_match: "Aucune catégorie correspondante",
      category_unchanged: "La note est déjà dans « {{name}} »",
      category_unsure: "L'IA hésite entre ces deux : choisissez-en une.",
      no_improvement: "L'IA n'a pas pu améliorer ce texte : il n'a pas changé.",
      too_long: "Le texte est trop long pour l'IA : essayez avec une partie plus courte.",
      note_too_long: "Note trop longue pour ce modèle",
      progress: "Partie {{current}} sur {{total}}",
      summary_label: "Résumé",
      summary_on_top: "Il s'ajoute en haut de la note ; en dessous, la note reste telle quelle.",
      summary_replaces: "Il s'ajoute en haut de la note, à la place du résumé précédent.",
      error: "Impossible de générer, réessayez",
    },
  },
  voicerecognition: {
    title: "Reconnaissance vocale",
    enabled: "Activé",
    interimResults: "Transcription en temps réel",
    continuous: "Arrêt manuel",
    silence: "Arrêt après une pause",
    silence_hint: "Durée de silence qui termine la dictée",
    silence_value: "{{count}} s",
    not_available: "La reconnaissance vocale n'est pas disponible sur cet appareil",
    language: "Langue",
    language_default: "Par défaut (système)",
    dictation: {
      listening: "À l'écoute…",
      paused: "En pause",
      hint: 'Parlez maintenant. Dites "virgule", "point", "point d\'interrogation" ou "à la ligne" pour ponctuer.',
      insert: "Insérer",
      cancel: "Annuler",
      ai_cleanup: "Nettoyer avec l'IA",
      processing: "Traitement…",
    },
  },
  help: {
    title: "Aide",
    search_placeholder: "Comment pouvons-nous vous aider ?",
    no_results: "Aucun résultat. Essayez un autre mot.",
    search_placeholders: [
      "Cherchez ou décrivez ce dont vous avez besoin…",
      "Comment créer une note ?",
      "À quoi sert la barre d'outils ?",
      "Comment fonctionne la synchronisation cloud ?",
      "Comment récupérer une note supprimée ?",
    ],
    ai_thinking: "Recherche avec l'IA…",
    ai_results: "Résultats IA · appuyez pour réinitialiser",
    ai_invite_title: "Vous ne trouvez pas ce que vous cherchez ?",
    ai_invite_subtitle: "Décrivez-le avec vos mots et laissez l'assistant IA trouver le bon sujet.",
    cat_notes: "Notes",
    cat_editor: "Éditeur et mise en forme",
    cat_categories: "Catégories",
    cat_trash: "Corbeille",
    cat_cloud: "Synchronisation cloud et chiffrement",
    cat_data: "Sécurité et données",
    cat_settings: "Paramètres",
    cat_more: "Plus et infos",
    cat_ai: "Assistant IA",
    how_to_create_note: {
      title: "Comment créer une note ?",
      text_1_0: "Appuyez sur le bouton",
      text_1_1: "dans le coin inférieur droit de la page d'accueil.",
      text_2_0: "Une nouvelle page s'ouvre où vous pouvez ajouter un titre et rédiger votre note.",
      text_3_0: "Pour l'enregistrer, il suffit de revenir à la page d'accueil.",
    },
    how_to_create_todo_note: {
      title: "Comment créer une liste de tâches ?",
      text_1_0: "Appuyez sur le bouton",
      text_1_1: "à côté de [+], dans le coin inférieur droit de la page d'accueil, et choisissez 'Liste'.",
      text_2_0: "Une nouvelle page s'ouvre où vous pouvez ajouter un titre et vos tâches à faire.",
      text_3_0: "Faites glisser les six points à droite d'un élément pour le déplacer vers le haut ou le bas.",
      text_4_0: "Appuyez sur la croix à droite pour supprimer un élément.",
      text_5_0: "Les boutons en bas vous permettent de :",
      text_6_0: "• Ajouter — ajouter un nouvel élément à la liste.",
      text_7_0:
        "• Changer de mode — basculez entre Liste (une liste de tâches classique) et Étapes (une liste numérotée et séquentielle à compléter dans l'ordre).",
      text_8_0: "• Tout supprimer — supprimer tous les éléments de la liste.",
      text_9_0: "Pour l'enregistrer, il suffit de revenir à la page d'accueil.",
    },
    how_to_create_kanban_note: {
      title: "Comment créer un tableau Kanban ?",
      text_1_0: "Appuyez sur le bouton",
      text_1_1: "à côté de [+], dans le coin inférieur droit de la page d'accueil, et choisissez 'Kanban'.",
      text_2_0: "Un tableau s'ouvre avec une colonne prête à l'emploi.",
      text_3_0: "• Ajouter une colonne — appuyez sur 'Ajouter une colonne' à droite (jusqu'à 10).",
      text_4_0: "• Renommer une colonne — modifiez le texte dans son en-tête.",
      text_5_0: "• Changer la couleur d'une colonne — appuyez sur le carré coloré dans son en-tête.",
      text_6_0: "• Ajouter une carte — appuyez sur 'Ajouter une carte' en bas d'une colonne.",
      text_7_0: "• Déplacer une carte — appuyez longuement dessus, puis faites-la glisser vers une autre colonne.",
      text_8_0: "• Supprimer une carte — appuyez sur l'icône de corbeille sur la carte.",
      text_9_0: "• Supprimer une colonne — appuyez sur l'icône de corbeille dans son en-tête.",
      text_10_0: "Pour enregistrer le tableau, il suffit de revenir à la page d'accueil.",
    },
    how_to_create_code_note: {
      title: "Comment créer une note de code ?",
      text_1_0: "Appuyez sur le bouton",
      text_1_1: "à côté de [+], dans le coin inférieur droit de la page d'accueil, et choisissez 'Code'.",
      text_2_0: "Vous obtenez un véritable éditeur de code avec coloration syntaxique.",
      text_3_0:
        "• Onglets — gardez plusieurs extraits dans une seule note ; ajoutez-les, renommez-les, supprimez-les ou faites-les glisser pour les réorganiser (jusqu'à 6).",
      text_4_0: "• Langage — appuyez sur la barre de langage pour en choisir un, ou laissez-le être détecté automatiquement.",
      text_6_0: "Pour l'enregistrer, il suffit de revenir à la page d'accueil.",
    },
    what_quick_note: {
      title: "Qu'est-ce que la barre de note rapide ?",
      text_1_0: "C'est le champ 'Note rapide…' en bas de la page d'accueil. Appuyez dessus, écrivez, puis appuyez sur",
      text_1_1: "pour enregistrer aussitôt une note texte, sans ouvrir l'éditeur.",
      text_2_0: "La note va dans la catégorie affichée, et son titre reprend ses premiers mots.",
      text_3_0: "Pour ajouter une mise en forme ou des images, appuyez plutôt sur",
      text_3_1: "et votre texte s'ouvre dans l'éditeur complet.",
      text_4_0: "Sur ordinateur, Ctrl/⌘+Entrée enregistre la note et Entrée passe à la ligne.",
      text_5_0: "Vous pouvez désactiver la barre dans Paramètres → Création de note.",
    },
    how_to_edit_note: {
      title: "Comment modifier une note ?",
      text_1_0: "Appuyez simplement sur la note dans la page d'accueil pour l'ouvrir et apporter vos modifications.",
    },
    how_to_delete_note: {
      title: "Comment supprimer une note ?",
      text_1_0: "Lors de l'affichage d'une note, appuyez sur",
      text_1_1: "dans le coin supérieur droit.",
      text_2_0: "Un menu s'ouvre — 'Supprimer' est la première option.",
    },
    how_to_select_notes: {
      title: "Comment sélectionner plusieurs notes à la fois ?",
      text_1_0: "Appuyez longuement sur n'importe quelle note pour commencer la sélection.",
      text_2_0:
        "Cela active le mode sélection, où vous pouvez agir sur plusieurs notes en même temps — les supprimer, ou les marquer comme importantes, en lecture seule ou verrouillées.",
    },
    what_are_hidden_notes: {
      title: "Comment fonctionnent les notes masquées ?",
      text_1_0: "Ouvrez le menu d'options d'une note et appuyez sur 'Masquer' pour la dissimuler sur la page d'accueil.",
      text_2_0:
        "Pour revoir les notes masquées, activez 'Afficher les notes masquées' dans les paramètres avancés — votre code secret vous sera demandé.",
    },
    what_toolbar_below: {
      title: "Qu'est-ce que la barre d'outils en bas ?",
      text_1_0: "Elle vous permet de mettre en forme et d'enrichir votre texte. Voici ce que font les boutons :",
      text_2_0: "• Annuler / Rétablir — revenir en arrière ou en avant dans vos dernières modifications.",
      text_3_0: "• Image — insérer une image depuis votre galerie.",
      text_heading: "• Titre — transformer la ligne actuelle en titre.",
      text_4_0: "• Gras — mettre le texte sélectionné en gras.",
      text_5_0: "• Italique — mettre le texte sélectionné en italique.",
      text_6_0: "• Barré — barrer le texte sélectionné.",
      text_7_0: "• Souligné — souligner le texte sélectionné.",
      text_align: "• Aligner à gauche / au centre — aligner le paragraphe à gauche ou au centre.",
      text_8_0: "• Indice — abaisser légèrement le texte sous la ligne.",
      text_9_0: "• Exposant — élever légèrement le texte au-dessus de la ligne.",
      text_10_0: "• Liste à puces — démarrer une liste à puces.",
      text_11_0: "• Liste numérotée — démarrer une liste numérotée.",
      text_12_0: "• Code — entourer le texte d'un bloc de code formaté.",
    },
    what_text_notes: {
      title: "Notes texte",
      text_1_0:
        "La barre propose les styles de ligne (Normal, titres, citation), les listes avec cases à cocher, un menu pour insérer images, liens, liens vers d'autres notes et lignes, et sous ··· blocs de code, code en ligne, surligné et plus. Normal retire tous les styles.",
      text_2_0: "Vous pouvez aussi écrire en Markdown : voir Markdown plus bas.",
    },
    what_markdown: {
      title: "Markdown",
      text_1_0:
        "En début de ligne : # titre, ## sous-titre, - ou * puces, 1. liste numérotée, [] case à cocher, > citation, puis une espace ; --- puis Entrée trace une ligne.",
      text_2_0:
        "Dans le texte : **gras**, *italique* ou _italique_, __souligné__, ~~barré~~, ==surligné==, `code`. Le style s'applique quand vous tapez les signes de fermeture ; Annuler remet les signes.",
      text_3_0:
        "Une adresse qui commence par http:// ou https:// devient un lien quand vous tapez une espace ou appuyez sur Entrée.",
      text_4_0:
        "Si vous collez du Markdown, ses titres, listes, cases, citations, lignes, blocs de code entre ``` et liens [texte](adresse) deviennent des lignes de la note. Un seul Annuler retire tout.",
    },
    what_note_links: {
      title: "Lier une note",
      text_1_0: "Tapez [[ dans une note texte et choisissez une note. Un appui sur le lien l'ouvre.",
    },
    what_lists: {
      title: "Listes",
      text_1_0: "Entrée ajoute l'élément suivant. Le bouton en bas à gauche masque ou supprime les éléments terminés.",
    },
    what_history: {
      title: "Historique",
      text_1_0: "Depuis le menu d'une note, vous pouvez voir et restaurer ses versions précédentes.",
      text_2_0:
        "Fast Memo en garde une avant que l'IA, un agent, une synchronisation ou une modification importante ne réécrive la note. Elles restent sur cet appareil.",
    },
    what_reminders: {
      title: "Rappels",
      text_1_0:
        "Depuis le menu d'une note, choisissez un jour et une heure. L'alerte arrive sur les téléphones qui ont la note ; un rappel réglé sur un autre appareil arrive sur un téléphone à la prochaine ouverture de Fast Memo.",
    },
    what_from_outside: {
      title: "Depuis l'extérieur de l'app",
      text_1_0:
        "Appuyez longuement sur l'icône de Fast Memo pour Nouvelle note, Nouvelle liste et Dicter une note ; ajoutez ses widgets à l'écran d'accueil ; partagez du texte, des liens et des images avec Fast Memo depuis d'autres apps.",
    },
    what_find_replace: {
      title: "Comment rechercher et remplacer du texte ?",
      text_1_0:
        "Pendant que vous modifiez une note texte ou une note de code, appuyez sur l'icône de recherche en haut à droite.",
      text_2_0: "Saisissez ce que vous cherchez : les flèches passent d'une occurrence à l'autre et indiquent leur nombre.",
      text_3_0: "Activez 'Remplacer' pour remplacer l'occurrence actuelle, ou remplacez toutes les occurrences d'un coup.",
    },
    what_voice_dictation: {
      title: "Comment dicter une note ?",
      text_1_0: "Dans une note texte ou une liste de tâches, appuyez sur le bouton du micro et parlez.",
      text_2_0: 'Dites "virgule", "point", "point d\'interrogation" ou "à la ligne" pour ponctuer.',
      text_3_0:
        "Appuyez sur 'Insérer' pour ajouter le texte à l'emplacement du curseur. Dans une liste de tâches, chaque ligne devient un élément.",
      text_4_0:
        "Si l'Assistant IA est configuré, 'Nettoyer avec l'IA' corrige le texte (ponctuation, majuscules, mots de remplissage) avant de l'insérer ; dans une liste de tâches, il transforme plutôt ce que vous avez dit en éléments.",
      text_5_0: "Vous pouvez changer la langue ou désactiver la dictée dans Paramètres → Reconnaissance vocale.",
    },
    what_are_settings_note: {
      title: "Quelles sont les options d'une note ?",
      text_1_0: "Ouvrez une note et appuyez sur le menu ⋮ dans le coin supérieur droit. De là, vous pouvez :",
      text_2_0: "• Supprimer — déplacer la note vers la corbeille.",
      text_3_0: "• Important — marquer la note pour qu'elle ressorte en haut.",
      text_4_0: "• Protéger — verrouiller la note derrière votre code secret ou votre empreinte digitale.",
      text_5_0: "• Lecture seule — empêcher la note d'être modifiée par accident.",
      text_6_0:
        "• Masquer — garder la note hors de la page d'accueil jusqu'à ce que vous choisissiez d'afficher les notes masquées.",
      text_7_0:
        "• Rendre hors ligne — garder la note uniquement sur cet appareil, jamais synchronisée vers le cloud. 'Synchroniser avec le cloud' la renvoie comme une nouvelle note, avec \"(2)\" à la fin du titre.",
      text_8_0: "• Changer de catégorie — déplacer la note vers une autre catégorie.",
      text_9_0: "• Exporter (notes de texte) — enregistrer la note sous forme de fichier .txt, Markdown ou PDF.",
      text_10_0: "• Informations — voir le type, la catégorie et les dates de la note.",
    },
    how_create_category: {
      title: "Comment créer une catégorie ?",
      text_1_0: "Sur la page d'accueil, appuyez sur",
      text_1_1: "dans le coin supérieur gauche.",
      text_2_0: "Cela ouvre la page 'Organiser'. Là, appuyez sur",
      text_2_1: "dans le coin inférieur droit.",
      text_3_0: "Sur la page 'Créer une catégorie', donnez-lui un nom et choisissez une icône qui n'est pas déjà utilisée.",
      text_4_0: "Quand vous avez terminé, appuyez sur",
      text_4_1: "dans le coin inférieur droit pour l'enregistrer.",
    },
    how_edit_category: {
      title: "Comment modifier une catégorie ?",
      text_1_0: "Sur la page d'accueil, appuyez sur",
      text_1_1: "dans le coin supérieur gauche.",
      text_2_0:
        "Sur la page 'Organiser', appuyez sur la catégorie que vous souhaitez modifier — sa page d'édition s'ouvre, où vous pouvez la renommer ou choisir une nouvelle icône.",
    },
    how_organize_categories: {
      title: "Comment réorganiser mes catégories ?",
      text_1_0: "Sur la page d'accueil, appuyez sur",
      text_1_1: "dans le coin supérieur gauche.",
      text_2_0: "Faites glisser une catégorie par sa poignée jusqu'à sa nouvelle place : l'ordre est enregistré aussitôt.",
    },
    how_delete_category: {
      title: "Comment supprimer une catégorie ?",
      text_1_0: "Sur la page d'accueil, appuyez longuement sur une catégorie pour passer en mode sélection.",
      text_2_0: "Puis appuyez sur",
      text_2_1:
        "et choisissez de supprimer la catégorie avec ses notes, ou de conserver les notes en les déplaçant vers 'Toutes'.",
    },
    what_are_trashed_notes: {
      title: "Qu'est-ce que la corbeille ?",
      text_1_0: "Lorsque vous supprimez une note, elle n'est pas perdue tout de suite — elle va d'abord dans la corbeille.",
      text_2_0:
        "Les notes y restent 30 jours, puis sont définitivement supprimées. Dans les paramètres de base, vous pouvez les garder 3, 7, 15 ou 30 jours.",
    },
    how_restore_trashed_notes: {
      title: "Comment restaurer des notes supprimées ?",
      text_1_0: "Ouvrez la page 'Corbeille' et appuyez sur une note — il vous sera demandé si vous souhaitez la restaurer.",
      text_2_0:
        "Pour en restaurer plusieurs à la fois, appuyez longuement sur une note, sélectionnez celles que vous voulez, puis appuyez sur",
      text_2_1: "dans le coin supérieur droit.",
      text_3_0: "Dans le menu qui apparaît, choisissez 'Restaurer'.",
      text_4_0: "Pour tout récupérer d'un coup, appuyez sur",
      text_4_1: "dans le coin supérieur droit.",
      text_5_0: "Dans le menu qui apparaît, choisissez 'Tout restaurer'.",
    },
    how_restore_delete_notes: {
      title: "Comment supprimer définitivement des notes de la corbeille ?",
      text_1_0:
        "Ouvrez la page 'Corbeille', appuyez longuement sur une note pour passer en mode sélection, puis choisissez celles à supprimer.",
      text_2_0: "Appuyez sur",
      text_2_1: "dans le coin supérieur droit.",
      text_3_0: "Dans le menu qui apparaît, choisissez 'Supprimer'.",
      text_4_0: "Pour vider toute la corbeille d'un coup, appuyez sur",
      text_4_1: "dans le coin supérieur droit.",
      text_5_0: "Dans le menu qui apparaît, choisissez 'Tout supprimer'.",
    },
    what_cloud_sync: {
      title: "Qu'est-ce que la synchronisation cloud ?",
      text_1_0:
        "Vous pouvez synchroniser vos notes entre appareils en connectant votre propre projet Google Firebase ou votre propre FastMemo Server (sur un PC, un NAS, un Raspberry Pi ou un VPS) et en activant la synchronisation. Il n'y a pas de serveur central Fast Memo — vos données vivent uniquement là où vous le choisissez.",
      text_2_0:
        "Vos notes sont chiffrées de bout en bout sur votre appareil avant d'être envoyées, de sorte que personne d'autre que vous ne peut les lire.",
      text_link: "Lire le guide pas à pas pour configurer Google Firebase →",
      text_link_server: "Lire le guide pour configurer votre propre FastMemo Server →",
    },
    what_conflict_copy: {
      title: 'Pourquoi une note est-elle marquée "(conflit)" ?',
      text_1_0:
        "Si la même note est modifiée sur deux appareils avant leur synchronisation, Fast Memo garde les deux versions au lieu d'en choisir une : rien de ce que vous avez écrit n'est perdu.",
      text_2_0:
        "L'une d'elles devient une copie avec \"(conflit)\" à la fin du titre : comparez-les, gardez ce dont vous avez besoin et supprimez l'autre.",
    },
    what_encryption: {
      title: "Comment mes notes sont-elles chiffrées ?",
      text_1_0:
        "La synchronisation cloud utilise le chiffrement de bout en bout. Lors de la première configuration, vous choisissez un mot de passe de chiffrement, et votre appareil en dérive la clé qui protège vos notes.",
      text_2_0:
        "La clé ne quitte jamais votre appareil et n'est jamais stockée dans le cloud : même une personne ayant accès à votre Firebase ou à votre serveur ne peut pas lire le contenu de vos notes sans votre mot de passe.",
      text_3_0:
        "Le contenu des notes est chiffré ; les titres et les dates restent lisibles pour que l'application puisse les trier et les synchroniser.",
    },
    how_unlock_device: {
      title: "Pourquoi dois-je déverrouiller sur chaque appareil ?",
      text_1_0:
        "Chaque appareil déverrouille le chiffrement une fois en saisissant votre mot de passe. Ensuite, la clé est stockée en toute sécurité sur l'appareil (Keychain / Keystore), vous n'avez donc pas à la ressaisir à chaque lancement.",
      text_2_0:
        "Si un appareil reste verrouillé, la synchronisation y est suspendue jusqu'à ce que vous le déverrouilliez — cela empêche vos notes d'être enregistrées de façon illisible.",
    },
    forgot_password: {
      title: "J'ai oublié mon mot de passe de chiffrement",
      text_1_0:
        "Lorsque vous configurez le chiffrement, une clé de récupération vous est présentée une seule fois. Conservez-la en lieu sûr.",
      text_2_0:
        "Sur l'écran de déverrouillage, choisissez 'Mot de passe oublié', saisissez votre clé de récupération et définissez un nouveau mot de passe. Aucune note n'est perdue.",
      text_3_0:
        "Si vous perdez à la fois le mot de passe et la clé de récupération, vos notes dans le cloud ne peuvent être déchiffrées par personne — c'est tout l'intérêt du chiffrement de bout en bout.",
    },
    reset_encryption: {
      title: "Que fait la réinitialisation du chiffrement ?",
      text_1_0:
        "La réinitialisation est le dernier recours, lorsque le mot de passe et la clé de récupération sont tous deux perdus.",
      text_2_0:
        "Elle crée une nouvelle configuration de chiffrement à partir des notes actuellement présentes sur cet appareil et remplace la copie du cloud. Les anciennes notes du cloud qui ne peuvent plus être déchiffrées sont supprimées.",
      text_3_0:
        "Vos notes locales sont conservées et renvoyées, donc cet appareil ne perd rien — mais vos autres appareils devront se déverrouiller à nouveau avec le nouveau mot de passe.",
    },
    quick_backup: {
      title: "Qu'est-ce que la sauvegarde rapide ?",
      text_1_0:
        "Sur les écrans de configuration, de déverrouillage et de réinitialisation du chiffrement, vous trouverez un bouton facultatif 'Sauvegarde rapide'.",
      text_2_0:
        "Il exporte un fichier de vos notes protégé par une phrase secrète directement depuis cet appareil, indépendamment du cloud — un filet de sécurité avant une synchronisation importante ou une réinitialisation. Vos notes restent de toute façon toujours sur cet appareil.",
    },
    what_secret_code: {
      title: "Qu'est-ce que le code secret ?",
      text_1_0:
        "C'est le code que vous avez défini la première fois que vous avez ouvert l'application, et il vous sera nécessaire pour ouvrir toute note que vous avez verrouillée.",
      text_2_0: "Vous pouvez le modifier à tout moment depuis les paramètres de base.",
    },
    what_import_export: {
      title: "Qu'est-ce que l'import et l'export ?",
      text_1_0:
        "Ils vous permettent d'enregistrer une copie de vos données, ou de les restaurer, directement sur votre appareil.",
      text_2_0: "Lorsque vous exportez, un fichier est enregistré dans le dossier que vous choisissez.",
      text_3_0:
        "Le fichier est toujours chiffré — vous aurez besoin de la phrase secrète que vous avez définie pour l'importer à nouveau.",
    },
    how_export_note: {
      title: "Comment exporter une seule note ?",
      text_1_0: "Ouvrez une note de texte, appuyez sur le menu d'options et choisissez 'Exporter'.",
      text_2_0: "Puis choisissez le format souhaité :",
      text_3_0: "• Texte brut (.txt) — uniquement le texte, sans mise en forme.",
      text_4_0: "• Markdown (.md) — conserve les titres et la mise en forme de base.",
      text_5_0: "• PDF — un document soigné, prêt à partager.",
      text_6_0: "Le fichier est partagé via votre appareil, vous pouvez donc l'enregistrer ou l'envoyer où vous voulez.",
    },
    what_wipe_data: {
      title: "Que fait l'effacement des données ?",
      text_1_0: "Il supprime toutes vos notes et catégories de cet appareil d'un seul coup.",
      text_2_0: "Une confirmation vous sera d'abord demandée, car cette action est irréversible.",
      text_3_0: "Une fois confirmé, tout est supprimé définitivement.",
    },
    what_note_creation: {
      title: "Que fait le paramètre de création de note ?",
      text_1_0:
        "Il détermine ce qui se passe lorsque vous appuyez sur le bouton [+] de la page d'accueil. Dans Paramètres → Création de note, vous pouvez choisir :",
      text_2_0: "• Simple — [+] crée une note de texte ; utilisez le menu pour les autres types.",
      text_3_0: "• Intelligent — [+] crée toujours le type que vous avez choisi comme favori.",
      text_4_0: "• Adaptatif — [+] crée le même type que la dernière note sur laquelle vous avez travaillé.",
      text_5_0: "• Barre de note rapide — afficher ou masquer la barre des notes rapides en bas de la page d'accueil.",
    },
    what_home_filters: {
      title: "Comment fonctionnent les filtres de l'accueil ?",
      text_1_0:
        "Appuyez sur l'icône de filtre en haut de la page d'accueil pour changer la façon dont vos notes sont affichées.",
      text_2_0: "• Trier par — trier par date de création ou dernière mise à jour, par ordre croissant ou décroissant.",
      text_3_0:
        "• Recherche : tapez dans le champ en haut de l'accueil. Elle cherche dans les titres et dans chaque type de note, dans toutes les catégories, sans tenir compte des majuscules ni des accents. Tapez plusieurs mots pour trouver les notes qui les contiennent tous. Les notes protégées ne se trouvent que par leur titre.",
      text_4_0:
        "• Tags : écrivez un mot précédé de # (#travail) n'importe où dans une note. Tapez # dans le champ de recherche pour voir vos tags, et appuyez sur l'un d'eux pour trouver ses notes.",
    },
    what_language: {
      title: "Comment changer la langue ?",
      text_1_0: "Ouvrez les paramètres de base et appuyez sur 'Langue' pour en changer.",
      text_2_0:
        "Vous pouvez suivre automatiquement la langue de votre appareil, ou en choisir une parmi les sept disponibles : anglais, italien, espagnol, français, allemand, chinois et japonais.",
    },
    what_version_check: {
      title: "L'application vérifie-t-elle les mises à jour ?",
      text_1_0: "Oui — quand vous ouvrez Fast Memo, elle vérifie discrètement si une nouvelle version est disponible.",
      text_2_0:
        "Lorsqu'une mise à jour est disponible, un écran 'Quoi de neuf ?' montre les changements. Vous pouvez aussi vérifier à tout moment depuis les paramètres.",
      text_3_0:
        "Dans l'application de bureau, cliquez sur 'Installer' : la mise à jour se télécharge et s'installe toute seule, puis l'application redémarre. Sur le téléphone, les petites corrections peuvent aussi arriver d'elles-mêmes et s'appliquent à la prochaine ouverture de l'application.",
    },
    what_report_problem: {
      title: "Comment signaler un problème ?",
      text_1_0: "Allez dans Paramètres → Signaler un problème.",
      text_2_0:
        "Choisissez un sujet, décrivez ce qui s'est passé, et joignez éventuellement quelques captures d'écran et les infos de votre appareil pour nous aider à examiner le problème.",
      text_3_0: "Vous pouvez envoyer un signalement par jour.",
    },
    what_webhooks: {
      title: "Qu'est-ce que les webhooks ?",
      text_1_0:
        "Les webhooks sont destinés aux utilisateurs avancés : ils permettent à Fast Memo de notifier un autre service chaque fois qu'un événement se produit — une note créée, mise à jour ou supprimée, une catégorie modifiée, des données exportées, et ainsi de suite.",
      text_2_0: "Chaque action peut appeler une adresse web de votre choix. Vous les configurez dans Paramètres → Webhooks.",
      text_link: "Lire le guide des webhooks →",
    },
    what_platforms: {
      title: "Où puis-je utiliser Fast Memo ?",
      text_1_0:
        "Fast Memo fonctionne à la fois sur mobile et sur ordinateur (Windows, macOS et Linux), ainsi qu'en version web.",
      text_2_0:
        "Connectez chaque appareil au même projet Google Firebase ou au même FastMemo Server et vos notes restent synchronisées partout.",
    },
    what_mcp: {
      title: "Y a-t-il un serveur MCP ?",
      text_1_0:
        "Uniquement dans l'app de bureau : il permet aux agents IA de cet ordinateur, comme Claude Code, Codex, Claude Desktop ou Cursor, de rechercher, lire et ajouter des notes.",
      text_2_0:
        "Il est désactivé tant que vous ne l'activez pas dans Paramètres → MCP. Vous y trouvez aussi le texte à copier pour connecter votre agent et un interrupteur pour chaque outil.",
      text_3_0: "Les notes verrouillées et masquées restent hors de portée des agents : elles ne sont jamais trouvées ni lues.",
      text_4_0: "Avec « Rester actif en arrière-plan », les agents atteignent Fast Memo même fenêtre fermée.",
      text_5_0: "Ce qu'un agent lit est envoyé au fournisseur du modèle qu'il utilise.",
    },
    what_desktop_shortcuts: {
      title: "Y a-t-il des raccourcis clavier sur ordinateur ?",
      text_1_0: "Oui, dans l'application de bureau :",
      text_2_0: "• Ctrl/⌘+N — nouvelle note.",
      text_3_0: "• Ctrl/⌘+F — rechercher dans vos notes, ou trouver du texte dans une note texte ouverte.",
      text_4_0: "• Échap — revenir en arrière ; dans un champ de texte, le premier Échap quitte seulement le champ.",
      text_5_0: "• Ctrl/⌘+Entrée — enregistrer la note rapide.",
      text_8_0:
        "Parcourez les notes avec les flèches, ouvrez-en une avec Entrée, faites un clic droit sur une note pour son menu, Ctrl/⌘ + clic pour en sélectionner plusieurs. Ctrl/⌘ + P imprime une note texte, Ctrl/⌘ avec + et - change le zoom. Vous pouvez coller et déposer des images dans une note texte.",
      text_6_0:
        "Sur Mac, les mêmes commandes se trouvent dans la barre des menus, avec les autres types de note et Exporter/Importer des données. Fermer la fenêtre laisse Fast Memo ouvert : cliquez sur son icône dans le Dock pour le retrouver, ou quittez-le avec ⌘Q.",
      text_7_0: "Sous Windows et Linux, fermer la fenêtre quitte Fast Memo.",
    },
    what_ai_assistant: {
      title: "Qu'est-ce que l'Assistant IA ?",
      text_1_0:
        "Fast Memo inclut un Assistant IA auto-hébergé qui fonctionne entièrement sur votre appareil. Aucune donnée n'est envoyée à des serveurs externes.",
      text_2_0: "Pour le configurer, allez dans Paramètres → Assistant IA, choisissez un modèle et téléchargez-le.",
      text_3_0:
        "Une fois activé, un bouton étincelle apparaît dans l'éditeur de note. Selon le type de note, appuyez dessus pour générer un titre, résumer (le résumé se place en haut de la note), corriger la grammaire, raccourcir le texte, le traduire dans la langue de votre choix, suggérer des éléments de liste ou suggérer une catégorie.",
      text_4_0:
        "Certaines actions demandent un modèle plus grand : Paramètres → Assistant IA indique ce que chaque modèle sait faire.",
      text_5_0:
        "Il peut aussi nettoyer votre dictée vocale et, ici dans l'Aide, trouver le bon sujet à partir de vos propres mots.",
      text_6_0: "L'IA fonctionne hors ligne et prend en charge plusieurs langues.",
      text_link: "Lire le guide de l'Assistant IA →",
    },
  },
  report: {
    title: "Signaler un Problème",
    question: "Quel est le sujet du problème ?",
    topic: {
      crash: "Crash",
      notes: "Notes",
      categories: "Catégories",
      cloud: "Nuage",
      webhooks: "Webhooks",
      export_import: "Exporter/Importer",
      translations: "Traductions",
      suggestions: "Suggestions",
      other: "Autre",
    },
    descriptionPlaceholder: "Veuillez décrire le problème en détail (obligatoire)",
    deviceInfoCheckbox: "Ajouter les informations sur l'appareil",
    attachments: "Ajouter des images",
    sendReport: "Envoyer le Rapport",

    sent_message_1: "Merci d'avoir soumis le rapport.",
    sent_message_2: "Vous pourrez en envoyer un autre à partir du :",

    attachments_limit: "Limite d'attachments :",
    loading: "Chargement...",

    alwaysSent: "Toujours envoyés",
    deviceInfoText: "Marque, modèle, type de cloud, icône de l'app. Jamais le contenu de vos notes.",
    seeWhatIsSent: "Voir ce qui est envoyé",
    whatIsSent: "Ce qui est envoyé",
    shortDescription: "Ajoutez ce que vous faisiez et ce que vous attendiez : en quelques mots, c'est difficile à comprendre.",
    email: "E-mail (facultatif, pour vous répondre)",
    installCode: "Code de cette installation : {{code}}",

    sent: {
      appVersion: "App",
      os: "Système",
      osVersion: "Version du système",
      appLanguage: "Langue de l'app",
      installId: "Code d'installation",
      brand: "Marque",
      modelName: "Modèle",
      deviceType: "Type",
      cloud: "Cloud",
      appIcon: "Icône de l'app",
      topics: "Sujet",
      descriptionLength: "Description (caractères)",
      images: "Images",
      email: "E-mail",
    },

    messages: {
      email_invalid: {
        title: "Vérifiez l'e-mail",
        text: "L'adresse e-mail ne semble pas correcte.",
      },
      fileNotFound: "Le fichier n'a pas pu être lu.",
      invalidType: "Seules des images peuvent être jointes.",
      size: {
        title: "Fichier trop volumineux !",
        text: "Les images ensemble sont trop lourdes. Retirez-en une.",
      },
      success: {
        title: "Succès !",
        text: "Le rapport a été envoyé avec succès.",
      },
      error: {
        title: "Erreur !",
        text: "Le rapport n'a pas pu être envoyé.",
      },
      missing: {
        title: "Données Manquantes !",
        text: "Veuillez remplir le sujet et la description du problème.",
      },
    },
  },

  /* popup */
  popup: {
    delete_category: "Voulez-vous supprimer cette catégorie?\nVous pouvez déplacer les notes vers la catégorie 'TOUTES'",
    restore_single_note: "Voulez-vous restaurer cette note?",
    restore_notes: "Voulez-vous restaurer ces notes?",
    delete_notes: "Voulez-vous supprimer ces notes?",
    delete_note: "Voulez-vous supprimer cette note ?",
    delete_notes_perma: "Voulez-vous supprimer définitivement ces notes?",
    restore_all_notes: "Voulez-vous restaurer TOUTES les notes?",
    delete_all_notes_perma: "Voulez-vous supprimer TOUTES les notes définitivement?",
    select_one_option: "Veuillez sélectionner une option",
    passphrase_wrong: "La phrase de passe que vous avez saisie est erronée.",
    are_you_sure_wipe: "Voulez-vous vraiment effacer vos données?\nVous perdrez toutes les notes et catégories créées.",
    generic_success_description: "L'opération a réussi.",
  },

  // The macOS menu bar (Apple's own wording in each language).
  menu: {
    about: "À propos de {{name}}",
    settings: "Réglages…",
    services: "Services",
    hide: "Masquer {{name}}",
    hide_others: "Masquer les autres",
    show_all: "Tout afficher",
    quit: "Quitter {{name}}",
    file: "Fichier",
    new_note: "Nouvelle note",
    new_text: "Nouvelle note texte",
    new_todo: "Nouvelle liste",
    new_kanban: "Nouveau tableau Kanban",
    new_code: "Nouvelle note de code",
    export_import: "Exporter/Importer des données…",
    close_window: "Fermer la fenêtre",
    edit: "Édition",
    undo: "Annuler",
    redo: "Rétablir",
    cut: "Couper",
    copy: "Copier",
    paste: "Coller",
    select_all: "Tout sélectionner",
    find: "Rechercher…",
    view: "Présentation",
    zoom_in: "Zoom avant",
    zoom_out: "Zoom arrière",
    actual_size: "Taille réelle",
    fullscreen: "Activer le mode plein écran",
    window: "Fenêtre",
    minimize: "Minimiser",
    zoom: "Réduire/agrandir",
    help: "Aide",
    help_item: "Aide {{name}}",
    tray_open: "Ouvrir Fast Memo",
    tray_quit: "Quitter",
  },

  a11y: {
    whats_new: "Nouveautés de cette version",
    prev_month: "Mois précédent",
    next_month: "Mois suivant",
    back: "Retour",
    close: "Fermer",
    save: "Enregistrer",
    previous: "Précédent",
    next: "Suivant",
    previous_match: "Résultat précédent",
    next_match: "Résultat suivant",
    sync_device: "Synchroniser cet appareil",
    remove_device: "Supprimer l'appareil",
    remove_attachment: "Retirer la pièce jointe",
    start_over: "Recommencer",
    delete_digit: "Effacer le chiffre",
    new_note: "Nouvelle note",
    exit_selection: "Quitter la sélection",
    note_types: "Choisir le type de note",
    organize_categories: "Organiser les catégories",
    delete_category: "Supprimer la catégorie",
    dictate: "Dicter",
    start_listening: "Commencer l'écoute",
    stop_listening: "Arrêter l'écoute",
    clear_search: "Effacer la recherche",
    tag_row: "Tag {{tag}}, notes : {{count}}",
    delete_item: "Supprimer l'élément",
    change_column_color: "Changer la couleur de la colonne",
    move_column_left: "Déplacer la colonne à gauche",
    move_column_right: "Déplacer la colonne à droite",
    reorder: "Réorganiser",
    move_up: "Monter",
    move_down: "Descendre",
    search_in_note: "Rechercher dans la note",
    add_item: "Ajouter un élément",
    open_full_note: "Ouvrir en note complète",
    save_note: "Enregistrer la note",
    list_menu: "Options de la liste",
    more_options: "Plus d'options",
    sort_filter: "Trier et filtrer",
    hide_keyboard: "Masquer le clavier",
    open_guide: "Ouvrir le guide",
    page: "Page {{page}}",
    item: "Élément",
    image: {
      picture: "Image",
      small: "Petite",
      medium: "Moyenne",
      large: "Grande",
      full: "Pleine largeur",
      align_left: "Aligner à gauche",
      align_center: "Centrer",
      align_right: "Aligner à droite",
    },
  },

  /* generic */
  All: "Tous",
  delete_and_move: "Supprimer et Déplacer",
  delete_with_notes: "Supprimer avec des Notes",
  ok: "Ok",
  confirm: "Confirmation",
  cancel: "Annuler",
  delete: "Supprimer",
  restore: "Restaurer",
  warning: "Avertissement",
  error: "Erreur",
  import: "Importer",
  export: "Exporter",
  retry: "Recommencez",
  wipe: "Essuyez tout",
  wipeWithCloud: "Essuyez + Cloud",

  developeroptions: {
    title: "Options développeur",
    warning:
      "Ces options peuvent compromettre la synchronisation Cloud de certaines notes ou affecter les performances de l'app.",
    unlimited_text_space: "Espace texte illimité",
    unlimited_text_space_desc: "Limite actuelle : 1 Mo",
    unlimited_kanban_columns: "Colonnes Kanban illimitées",
    unlimited_kanban_columns_desc: "Limite actuelle : 10 colonnes",
    unlimited_trash_time: "Durée de corbeille illimitée",
    unlimited_trash_time_desc: "Limite actuelle : 30 jours",
    change_app_icon: "Changer l'icône de l'app",
    change_app_icon_desc: "Icônes de saison pour l'écran d'accueil",
    ai_eval: "Évaluation de l'IA",
    ai_eval_desc: "Exécute des textes fixes sur le modèle choisi : temps et réponses",
  },

  appicon: {
    title: "Icône de l'app",
    default: "Par défaut",
    halloween: "Halloween",
    christmas: "Noël",
    easter: "Pâques",
    summer: "Été",
    close_title: "Changer d'icône",
    close_description: "Pour appliquer la nouvelle icône, Fast Memo se ferme. Rouvrez-la depuis l'écran d'accueil.",
    close_confirm: "Changer et fermer",
    failed: "Impossible de changer l'icône.",
    unavailable: "Non disponible sur cet appareil",
  },

  aieval: {
    title: "Évaluation de l'IA",
    run: "Tout exécuter",
    stop: "Arrêter",
    share: "Partager les résultats",
    progress: "{{done}} / {{total}} terminés",
    load: "Modèle chargé en {{ms}} ms",
    no_model: "Téléchargez d'abord ce modèle dans Assistant IA.",
    unavailable: "L'IA sur l'appareil n'est pas disponible ici.",
    failed: "Le modèle ne s'est pas chargé.",
  },

  /* toast */
  disconnected: "Vous avez été déconnecté du Cloud",
  loading: "Chargement...",
  dataSynced: "Données synchronisées",
  noInternetConnection: "Pas de connexion Internet",
  devicesLimitReached: "Limite de périphériques dépassée",
  noteLimitReached: "Limite de notes atteinte",
  developerModeActivated: "Mode développeur activé !",
  developerModeAlready: "Le mode développeur est déjà actif",
  developerModeTaps: "Encore {{remaining}} appui(s) pour activer le mode développeur",

  crash: {
    title: "Un problème est survenu",
    text: "Vos notes enregistrées sont toujours sur l'appareil. Rouvrez l'app ; si cela se reproduit, envoyez-nous un signalement.",
    reopen: "Rouvrir Fast Memo",
    report: "Envoyer un signalement",
    what: "Que faisiez-vous ?",
    send: "Envoyer",
    sending: "Envoi en cours…",
    sent: "Signalement envoyé",
    failed: "Impossible de l'envoyer. Vérifiez la connexion et réessayez.",
    code: "Code : {{code}}",
  },

  history: {
    current: "Version actuelle",
    today: "Aujourd'hui",
    yesterday: "Hier",
    reason: {
      ai: "Avant l'assistant IA",
      agent: "Avant un agent IA",
      sync: "Avant la synchronisation",
      edit: "Avant vos modifications",
      replace: "Avant « Tout remplacer »",
      cleanup: "Avant de supprimer les terminées",
      restore: "Avant une restauration",
    },
    footer: "Versions conservées : {{count}}. Elles restent sur cet appareil.",
    empty_title: "Aucune version précédente",
    empty_text:
      "Fast Memo en garde une avant que l'IA, un agent, une synchronisation ou une modification importante ne réécrive cette note.",
    restore: "Restaurer",
    close: "Fermer",
    restored: "Version restaurée",
  },

  launch: {
    dictation_off: "La reconnaissance vocale est désactivée : activez-la dans les réglages",
  },
  widget: {
    new_list: "Nouvelle liste",
    dictate: "Dicter",
    set: "Cette note est maintenant dans le widget",
    removed: "Retirée du widget",
    new_note: "Nouvelle note…",
    empty_title: "Aucune note choisie",
    empty_text: "Ouvrez une note et choisissez « Afficher dans le widget »",
  },
  reminder: {
    channel: "Rappels",
    notification_body: "Rappel",
    notification_title: "Rappel",
    notification_private: "Vous avez un rappel sur une note protégée",
    ask_sync_title: "Une note a un rappel",
    ask_sync_text: "Être averti aussi sur ce téléphone ?",
    not_now: "Pas maintenant",
    denied_title: "Ce téléphone n'avertira pas",
    denied_text:
      "Les notifications de Fast Memo sont désactivées. Le rappel reste sur la note et peut sonner sur vos autres téléphones.",
    open_settings: "Ouvrir les réglages",
    exact_title: "Être à l'heure",
    exact_text:
      "Pour sonner à l'heure exacte, Fast Memo a besoin de l'accès « Alarmes et rappels ». Sans lui, Android peut délivrer l'alerte en retard, jusqu'à une heure.",
    late_note: "Sans l'accès « Alarmes et rappels », l'alerte peut arriver en retard.",
    in_hour: "Dans une heure",
    tonight: "Ce soir",
    tomorrow: "Demain matin",
    monday: "Lundi",
    choose: "Choisir le jour et l'heure…",
    hours_field: "Heures",
    minutes_field: "Minutes",
    set: "Définir",
    remove: "Supprimer le rappel",
    current: "Prévu pour {{when}}",
    past: "Choisissez un moment qui n'est pas passé",
    card: "Rappel : {{when}}",
    set_toast: "Rappel défini",
    removed_toast: "Rappel supprimé",
    desktop_note: "L'alerte arrive sur les téléphones qui ont cette note.",
  },
  share: {
    nothing: "Fast Memo peut garder du texte, des liens et des images",
    saved: "Ce que tu as partagé est dans une nouvelle note",
  },
  empty: {
    notes_title: "Pas encore de notes",
    notes_text: "Touchez + pour écrire la première, ou utilisez la note rapide ci-dessous.",
    notes_text_no_quick: "Touchez + pour écrire la première.",
    category_title: "Rien ici pour l'instant",
    category_text: "Les notes que vous créez dans cette catégorie apparaissent ici.",
    search_title: "Aucune note trouvée",
    search_text: "Essayez d'autres mots.",
    trash_title: "La corbeille est vide",
    trash_text: "Les notes supprimées restent ici {{days}} jours.",
    trash_text_unlimited: "Les notes supprimées restent ici jusqu'à ce que vous les retiriez.",
    categories_title: "Pas encore de catégorie",
    categories_text: "Touchez + pour créer la première.",
    list_title: "Pas encore d'éléments",
    list_text: "Touchez + pour ajouter le premier.",
    list_text_read_only: "Cette liste n'a aucun élément.",
  },

  empty_title: "(Pas de titre)",
};

export default fr;
