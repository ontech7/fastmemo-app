const it = {
  languageCode: "it",
  languageName: "Italiano",

  date: {
    mon: "Lun",
    tue: "Mar",
    wed: "Mer",
    thu: "Gio",
    fri: "Ven",
    sat: "Sab",
    sun: "Dom",
  },
  changelog: {
    title: "Cosa c'è di nuovo?",
    updated_to: "Aggiornata alla {{version}}",
    whats_new: "Novità",
    new_in: "Novità della {{version}}",
    new_in_hint: "Grazie per usare Fast Memo",
    show_more: "Mostra di più",
    show_less: "Mostra meno",
    more_count: "altre {{count}}",
    previous: "Versioni precedenti",

    web: {
      description_2_2_1: `• 30 nuove icone per le categorie di tutti i giorni: famiglia, cibo, salute, viaggi, animali, bollette e altre, suggerite mentre scrivi il nome.
• "Tutte" è sempre la prima nella barra delle categorie, e nella pagina Organizza ha la sua icona e un lucchetto.
• Creare una categoria: il pulsante di conferma ora è in alto e non copre più le icone.`,
      description_2_2_0: `• Editor rinnovato: titoli, citazioni, caselle, blocchi di codice, evidenziatore e Markdown, e immagini incollate o trascinate.
• Link tra note: scrivi [[ per collegare un'altra nota e aprila con un clic.
• Promemoria: impostalo da una nota e suona sui tuoi telefoni.
• Ricerca unica: trova una parola in ogni nota e categoria, e apre la nota proprio lì.
• Cronologia: torna a una versione precedente di una nota.
• Tastiera: frecce per scorrere le note, Invio per aprirle, Canc per cestinarle.
• Clic destro e selezione: un menu sulle note, e selezione con Ctrl/Cmd + clic e Maiusc + clic.
• Stampa e PDF: dal dialogo di sistema, con testo vero e non più un'immagine.
• Zoom della finestra: con Ctrl/Cmd + e −, ricordato alla riapertura.
• Trascina per riordinare: schede, liste e categorie, più fluido.
• Liste: Invio crea la voce successiva, e le voci completate si nascondono o si eliminano.
• Note di codice: trova e sostituisci.
• Copie: duplica una nota dal suo menu.
• Varie correzioni e miglioramenti.`,

      description_2_1_0: `• L'assistente AI anche sul computer: correggi, accorcia, traduci e riassumi, tutto sul tuo dispositivo.
• Collega alle tue note agenti AI come Claude o Cursor tramite MCP: disattivato di default, e le note bloccate o nascoste restano fuori portata.
• Una finestra da app: barra del titolo scura, niente menu o scorciatoie del browser.
• Varie correzioni e miglioramenti.`,

      description_2_0_0: `• Sincronizza con il tuo FastMemo Server, in alternativa a Firebase.
• Sincronizzazione in tempo reale tra i tuoi dispositivi.
• Scorciatoie da tastiera e, su Mac, la barra dei menu.
• Fai clic su un'immagine per ridimensionarla, ruotarla o salvarla.
• App più veloce e varie correzioni.`,

      description_1_2_0: `• Sincronizzazione cloud con crittografia end-to-end: le tue note sono protette con una chiave solo tua.
• Nuova barra "nota rapida" per scrivere al volo una nota dalla home.
• Sezione Aiuto rinnovata con ricerca intelligente basata su AI.
• Varie correzioni e miglioramenti.`,

      description_1_1_1: `• Aggiunte le note offline: mantieni una nota solo su questo dispositivo, senza sincronizzarla sul cloud.
• Riconoscimento vocale 2.0: dettatura vocale migliorata con pulizia automatica tramite AI.
• L'Assistente AI ora può suggerire una categoria a partire dal titolo della nota.
• Aggiunti annulla/ripeti e barrato nell'editor di testo.
• Lo sblocco desktop ora supporta Touch ID e Windows Hello.
• Fix varie.`,

      description_1_0_0: `• Prima versione stabile di Fast Memo Desktop (fuori dalla BETA).
• Nuovo design moderno in tutta l'app, con il nuovo font Geist, superfici glass e gradienti.
• Onboarding ridisegnato con nuovi step introduttivi.
• Aggiunte impostazioni di creazione nota per personalizzare i valori predefiniti.
• Aggiunta modalità a step per le note To-Do.
• Fix varie.`,

      description_0_3_0: `• Aggiunta nuova tipologia di nota: Codice, con editor integrato, syntax highlighting, tab multiple e rilevamento automatico del linguaggio.
• Aggiunta funzione trova e sostituisci nelle note di testo.
• Aggiunta esportazione note.
• Fix varie.`,

      description_0_2_0: `• Aggiunta possibilità di spostare le colonne kanban.
• Migliorate animazioni.
• Fix varie.`,

      description_0_1_1: `• Sistemata sincronizzazione Cloud all'avvio dell'app.
• Ora le note vengono ordinate correttamente dopo ogni sincronizzazione.`,

      description_0_1_0: `• Prima versione di Fast Memo Desktop (BETA) con tutte le funzionalità disponibili finora.`,
    },

    mobile: {
      description_4_1_0: `• Editor rinnovato: titoli, citazioni, caselle, blocchi di codice, evidenziatore e Markdown.
• Link tra note: scrivi [[ per collegare un'altra nota e aprila con un tocco.
• Promemoria: un avviso all'ora che scegli, da una nota.
• Ricerca unica: trova una parola in ogni nota e categoria, e apre la nota proprio lì.
• Widget: una nuova nota dalla Home, o una nota sempre in vista.
• Cronologia: torna a una versione precedente di una nota.
• Condividi in Fast Memo: testo, link e foto da altre app diventano una nota.
• Trascina per riordinare: schede, liste e categorie, più fluido.
• Liste: Invio crea la voce successiva, e le voci completate si nascondono o si eliminano.
• Note di codice: trova e sostituisci.
• Foto e copie: scatta una foto dentro una nota di testo, o duplica una nota.
• Scorciatoie sull'icona: nuova nota, nuova lista e dettatura.
• App più veloce e varie correzioni.`,

      description_4_0_0: `• Sincronizza con il tuo FastMemo Server, in alternativa a Firebase.
• Sincronizzazione in tempo reale tra i tuoi dispositivi.
• Assistente AI con i nuovi modelli Qwen3.5: correggi, accorcia, traduci e riassumi.
• Tocca un'immagine per ridimensionarla, ruotarla o condividerla.
• App più veloce e varie correzioni.`,

      description_3_2_0: `• Sincronizzazione cloud con crittografia end-to-end: le tue note sono protette con una chiave solo tua.
• Nuova barra "nota rapida" per scrivere al volo una nota dalla home.
• Sezione Aiuto rinnovata con ricerca intelligente basata su AI.
• Varie correzioni e miglioramenti.`,

      description_3_1_1: `• Aggiunte le note offline: mantieni una nota solo su questo dispositivo, senza sincronizzarla sul cloud.
• Riconoscimento vocale 2.0: dettatura vocale migliorata con pulizia automatica tramite AI.
• L'Assistente AI ora può suggerire una categoria a partire dal titolo della nota.
• Aggiunti annulla/ripeti e barrato nell'editor di testo.
• Fix varie.`,

      description_3_0_0: `• Nuovo design moderno in tutta l'app, con il nuovo font Geist, superfici glass e gradienti.
• Onboarding ridisegnato con nuovi step introduttivi.
• Aggiunte impostazioni di creazione nota per personalizzare i valori predefiniti.
• Aggiunta modalità a step per le note To-Do.
• Rinnovate icona dell'app e schermata di avvio.
• Fix varie.`,

      description_2_9_1: `• Aggiunta nuova tipologia di nota: Codice, con editor integrato, syntax highlighting, tab multiple e rilevamento automatico del linguaggio.
• Aggiunto modello Qwen 2.5 7B con rilevamento RAM del dispositivo. Nuove azioni AI per il codice: Spiega il codice e Aggiungi commenti.
• Aggiunta funzione trova e sostituisci nelle note di testo.
• Aggiunta esportazione note.
• Fix varie.`,

      description_2_8_0: `• Aggiunta AI Assistant self-hosted nel cellulare (Qwen 2.5) con funzionalità smart per le note. Configuralo in Impostazioni -> Assistente AI.
• Aggiunta possibilità di spostare le colonne kanban.
• Migliorate animazioni.
• Fix varie.`,

      description_2_7_1: `• Sistemata sincronizzazione Cloud all'avvio dell'app.
• Ora le note vengono ordinate correttamente dopo ogni sincronizzazione.`,

      description_2_7_0: `• Sistemato il trascinamento Kanban su mobile, tablet e desktop.
• Allineata l'app tra Mobile e Desktop.
• Rilascio ufficiale dell'app Desktop.`,

      description_2_6_2: `• Aggiunta nota di tipo Kanban.
• Rivisitato il design della Home quando si clicca “+”.
• Rivisitato il tipo di nota: ora è un badge in alto.
• Correzioni varie.`,

      description_2_5_3: `• Correzioni varie.`,

      description_2_5_2: `• Aggiunta la possibilità di riordinare le note per data di creazione e data di aggiornamento.
• Aggiunta la possibilità di cambiare lingua direttamente dalle impostazioni.
• Rifacimento delle modali.
• Correzioni varie.`,

      description_2_4_2: `• Rivista e migliorata la struttura interna dell’app per renderla più veloce e stabile.
• Aggiunto il riconoscimento vocale per la trascrizione delle note (testo e liste).
• Aggiunta la possibilità di fare ricerche approfondite (testo e liste).
• Correzioni varie.`,

      description_2_3_0: `• Aggiunta la lingua Giapponese.
• Aggiornati webhooks alla versione BETA 2.0.
• Correzioni varie.`,

      description_2_2_1: `• Aggiunta la possibilità di nascondere le note.
• Aggiunta la possibilità di segnalare un problema in Impostazioni → Feedback e Assistenza.
• Aggiornati webhooks.
• Correzioni varie.`,

      description_2_1_0: `• Aggiunto numero lettere nota e dimensione massima nota.
• Aggiunto numero elementi in nota ToDo.
• Aggiunto limite massimo dispositivi su cloud (3).
• Correzioni varie.`,

      description_2_0_0: `• Aggiunto sincronizzazione Cloud con Google Firebase.
• Aggiunta gestione Webhook (per utenti esperti).
• Aggiunto allineamento a sinistra e centro nelle opzioni delle note di testo.
• Aggiunto codice segreto per alcune opzioni.
• Modificata grandezza di tutti gli elementi.
• Modificato design per schermata codice segreto.
• Modificato lo stile della nota To-Do.
• Correzioni varie.`,

      description_1_4_0: `• Aggiunta nota di tipo To-Do.
• Correzioni varie.`,

      description_1_3_0: `• Aggiunte traduzioni per italiano, spagnolo, francese, tedesco e cinese.
• Aggiunte nuove icone per le categorie.
• Correzioni varie.`,

      description_1_2_1: `• Rilascio in produzione.
• Aggiunte note, note temporanee, categorie, ecc.
• Aggiunto codice segreto.
• Correzioni varie.`,
    },
  },
  intro: {
    step1: "Aggiungi le tue note con un clic.",
    step2: "Arricchisci il tuo testo utilizzando la barra degli strumenti in basso.",
    step3: "Crea un elenco di cose da fare per gestire le tue attività.",
    step4: "Visualizza le tue idee con le bacheche Kanban.",
    step5: "Prendi nota dei tuoi snippets.",
    step6: "Crea la tua categoria in base alle tue esigenze.",
    step7: "Inserisci un codice segreto per nascondere le tue note.",
    step8: "Sincronizza le note tra i tuoi dispositivi: sul tuo Firebase o sul tuo server.",
    title: "Cos'è Fast Memo?",
    continue: "Continua",
  },
  setupcode: {
    title: "Codice Segreto",
    firstCode_1: "Crea un codice segreto per nascondere le tue note.",
    firstCode_2: "Sarai in grado di passare all'impronta digitale dalle impostazioni.",
    repeatCode: "Ripeti il tuo codice segreto.",
    savedCode: "Il tuo codice segreto è stato salvato!",
    error: "Il codice inserito non corrisponde. Riprova.",
  },
  secretcode: {
    title: "Codice Segreto",
    oldCode: "Metti il tuo vecchio codice segreto.",
    newCode: "Ora inserisci il tuo nuovo codice segreto.",
    repeatCode: "Ripeti il tuo nuovo codice segreto.",
    savedCode: "Il tuo nuovo codice segreto è stato salvato!",
    unlockCode: "Inserisci il tuo codice segreto",
    error: "Il codice inserito non corrisponde. Riprova.",
  },
  tour: {
    step: "{{current}} di {{total}}",
    skip: "Salta",
    got_it: "Ho capito",
    create_title: "La tua prima nota",
    create_text: "Tocca + per iniziare a scrivere. La freccia accanto apre gli altri tipi: Lista, Kanban e Codice.",
    write_title: "Scrivi e basta",
    write_text: "Tutto si salva mentre scrivi. Quando hai finito, tocca la freccia in alto a sinistra.",
    explore_title: "Un ultimo consiglio",
    explore_text:
      "Tieni premuta una nota per selezionarla: puoi renderla importante, bloccarla, nasconderla o eliminarla. Categorie, cestino e impostazioni sono nella barra a sinistra.",
  },
  home: {
    notes: "Note",
    search: "Cerca qualcosa…",
    search_in: "In {{category}}",
    search_elsewhere: "Altre categorie",
    tags_title: "Tag nelle tue note",
    quickNote: "Nota rapida…",
    selected_count: "{{count}} selezionate",

    filters: {
      orderBy: "Ordina per:",
      createdAt: "Data di creazione",
      updatedAt: "Data di modifica",
    },
  },
  note: {
    photo_denied: "Fast Memo non può usare la fotocamera: consentila nelle impostazioni di sistema",
    photo_failed: "Non è stato possibile aprire la fotocamera",
    not_found: "Nota non trovata",
    format: {
      undo: "Annulla",
      redo: "Ripeti",
      style: "Stile della riga",
      bold: "Grassetto",
      italic: "Corsivo",
      underline: "Sottolineato",
      lists: "Elenchi",
      insert: "Inserisci",
      more: "Altro",
      normal: "Normale",
      h1: "Titolo 1",
      h2: "Titolo 2",
      quote: "Citazione",
      code_block: "Blocco di codice",
      bullets: "Elenco puntato",
      numbers: "Elenco numerato",
      checks: "Caselle di spunta",
      image: "Immagine",
      photo: "Foto",
      link: "Link",
      note_link: "Link a una nota",
      rule: "Linea",
      inline_code: "Codice in linea",
      highlight: "Evidenziato",
      strike: "Barrato",
      align_left: "Allinea a sinistra",
      center: "Centra",
      sub: "Pedice",
      sup: "Apice",
    },
    link: {
      title: "Link",
      text: "Testo",
      address: "Indirizzo",
      invalid: "Si possono collegare solo indirizzi web, indirizzi email e numeri di telefono.",
      open: "Apri",
      edit: "Modifica",
      remove: "Rimuovi link",
      search_notes: "Cerca una nota…",
    },
    update_to_open: "Aggiorna Fast Memo per aprire questa nota",
    duplicated: "Nota duplicata",
    duplicate_failed: "Non è stato possibile duplicare la nota",
    title_placeholder: "Titolo",
    description_placeholder: "Scrivi qualcosa qui…",
    characters: "caratteri",
    progress: "<hl>{{done}}</hl> su {{total}} completati",
    mode_free: "Lista",
    mode_steps: "Step",
    hide_done: "Nascondi completate",
    show_done: "Mostra completate",
    delete_done: "Elimina completate",
    delete_done_title: "Eliminare le voci completate?",
    delete_done_text: "Le voci completate di questa lista saranno eliminate.",
    hidden_done: "Completate nascoste: {{count}}",
    emptied_to_trash: "La nota vuota è stata spostata nel cestino",
    show: "Mostra",
    ongoing: "In corso",
    created: "Creato: ",
    updated: "Modificato: ",
    type: {
      todo: "Lista",
      kanban: "Kanban",
      text: "Testo",
      code: "Codice",
    },
    settings: {
      reminder: "Promemoria",
      widget_show: "Mostra nel widget",
      widget_remove: "Togli dal widget",
      open: "Apri",
      move_to_trash: "Sposta nel cestino",
      delete: "Cancella",
      important: "Importante",
      protect: "Proteggi",
      readonly: "Solo lettura",
      hide: "Nascondi",
      make_offline: "Rendi offline",
      sync_to_cloud: "Sincronizza nel cloud",
      made_offline: "La nota è ora offline",
      synced_as_duplicate: "Sincronizzata nel cloud come copia",
      duplicate: "Duplica",
      history: "Cronologia",
      changecategory: "Cambia Categoria",
      share: "Condividi",
      export: "Esporta",
      export_description: "Scegli il formato di esportazione",
      export_print: "Stampa o salva come PDF",
      export_txt: "Testo semplice (.txt)",
      info: "Informazioni",
    },
    info: {
      title: "Informazioni",
      type: "Tipo",
      category: "Categoria",
      created: "Creata",
      updated: "Modificata",
      flags: "Contrassegni",
      no_flags: "Nessuno",
      offline: "Offline",
      close: "Chiudi",
    },
    find_replace: {
      search_placeholder: "Cerca...",
      replace_placeholder: "Sostituisci con...",
      replace_short: "Sost.",
      replace_one: "Sostituisci",
      replace_all: "Tutti",
    },
    image: {
      size: "Dimensione",
      size_s: "S",
      size_m: "M",
      size_l: "L",
      size_full: "Intera",
      align: "Allineamento",
      view: "Visualizza",
      rotate: "Ruota",
      share: "Condividi",
      save: "Salva",
      delete: "Cancella",
      failed: "Questa immagine non si può modificare né condividere",
      not_added: "Non è stato possibile aggiungere l'immagine",
    },
  },
  kanban: {
    add_column: "Aggiungi colonna",
    add_card: "Aggiungi card",
    column_name_placeholder: "Nome colonna",
    delete_column: "Elimina colonna",
    move_to: "Sposta in",
    no_columns: "Nessuna colonna.\nAggiungine una per iniziare.",
    no_cards: "Nessuna card",
    columns_count: "colonne",
    cards_count: "card",
    delete_column_confirm: "Eliminare la colonna «{{name}}» con tutte le sue card ({{count}})?",
    unnamed_column: "Senza nome",
  },
  code: {
    add_tab: "Aggiungi tab",
    tab_title_placeholder: "Nome file",
    code_placeholder: "Scrivi il tuo codice qui...",
    max_tabs_reached: "Massimo 6 tab raggiunto",
    delete_tab: "Elimina tab",
    delete_tab_confirm: "Sei sicuro di voler eliminare questa tab? L'azione è irreversibile.",
    language: "Linguaggio",
    plain_text: "testo semplice",
  },
  changecategory: {
    title: "Cambia Categoria",
  },
  cloudsync: {
    conflict_suffix: "(conflitto)",
    note_too_large: "«{{title}}» è troppo grande per questo cloud: ora è offline, solo su questo dispositivo.",
    notes_too_large: "{{count}} note sono troppo grandi per questo cloud: ora sono offline, solo su questo dispositivo.",
    unreachable_server: "Server non raggiungibile",
    unreachable_firebase: "Firebase non raggiungibile",
    unreachable_pending: "{{count}} in attesa",
    unreachable_body: "Le modifiche restano su questo dispositivo e partono da sole appena torna raggiungibile.",
    unreachable_pending_notes: "Note in attesa di invio: {{count}}.",
    unreachable_last: "Ultima sincronizzazione: {{time}}.",
    unreachable_vpn: "Se ti colleghi con una VPN (per esempio WireGuard), controlla che sia attiva.",
    reachable_server: "Server raggiungibile",
    reachable_firebase: "Firebase raggiungibile",
    unreachable_check_server: "Controlla che il tuo FastMemo Server sia acceso.",
    unreachable_check_firebase: "Controlla la connessione e riprova.",
    conflict_copies:
      "Modificata su due dispositivi prima della sincronizzazione: sono state tenute entrambe le versioni (una come copia)",
    open_on: "Aperta su {{devices}}",
    note_deleted_elsewhere: "Questa nota è stata spostata nel cestino. Modificarla la ripristina.",
    title: "Sincronizzazione Cloud",
    syncing_1: "Sincronizzazione in corso…",
    syncing_2: "Aspetta fino al termine",
    enable: "Abilita sincronizzazione Cloud",
    save: "Salva impostazioni",
    edit: "Modifica impostazioni",
    resync: "Risincronizza i dati",
    resync_confirm_title: "Risincronizzare i dati?",
    resync_confirm_desc:
      "Questa operazione carica le tue note e categorie nel cloud e scarica quelle già presenti, unendole. Vuoi continuare?",
    deleteDevices: "Gestisci dispositivi",
    handshakeFailed: "Tentativo di connessione fallito",
    handshakeFailedDesc: "Non è stato possibile connettersi al server di Firebase.",
    example: "es.: {{value}}",
    provider: {
      title: "Sincronizza con",
      firebase: "Google Firebase",
      firebase_desc: "Il tuo progetto Firebase: gratuito e veloce da configurare, ospitato da Google.",
      server: "FastMemo Server",
      server_desc: "Il tuo server (PC, NAS, Raspberry Pi, VPS): le note restano sotto il tuo controllo.",
    },
    server: {
      url: "Indirizzo del server",
      key: "Chiave di accesso",
      http_warning:
        "HTTP non è cifrato: va bene con Tailscale o una VPN come WireGuard, che lo cifrano. Altrimenti meglio HTTPS.",
      http_blocked: "Nel browser FastMemo raggiunge solo indirizzi HTTPS. Per HTTP usa l'app Android o desktop.",
      http_confirm_title: "Collegarsi in HTTP?",
      http_confirm_desc:
        "HTTP non è cifrato. Con Tailscale o una VPN come WireGuard va bene: il tunnel cifra già il traffico. Su una rete aperta, chi vede il traffico potrebbe leggere i titoli delle note e le credenziali del dispositivo; il contenuto delle note resta cifrato end-to-end.",
      http_confirm_ok: "Usa HTTP",
      handshake_failed_desc:
        "Server non raggiungibile, o chiave di accesso errata. Controlla l'indirizzo (es. https://note.esempio.it), la chiave e che il server sia acceso. Per un server senza HTTPS scrivi http:// prima dell'indirizzo. La web app richiede un indirizzo HTTPS.",
    },
    vault: {
      setup_title: "Proteggi le tue note",
      setup_desc:
        "Stai attivando la crittografia end-to-end per la sincronizzazione cloud. Scegli una password di crittografia: è la chiave che mantiene private le tue note.",
      migrate_title: "Attiva la crittografia",
      migrate_desc:
        "Stiamo aggiornando la sincronizzazione cloud alla crittografia end-to-end. Scegli una password di crittografia: le note già nel tuo cloud verranno ricifrate con essa, e la inserirai una volta su ogni dispositivo.",
      point_private:
        "Solo tu puoi leggere le tue note — non noi, né chi le conserva. Vengono cifrate sul tuo dispositivo prima di essere caricate.",
      point_password: "Le tue note sono protette da una password di crittografia che scegli tu e che conosci solo tu.",
      point_devices: "Inserirai questa password una volta su ogni dispositivo che sincronizzi.",
      point_norecover:
        "Non possiamo reimpostarla per te. Se la dimentichi, ti servirà la chiave di recupero che ti mostriamo subito dopo — quindi conservala al sicuro.",
      unlock_title: "Sblocca le tue note",
      unlock_desc: "Inserisci la tua password di crittografia per leggere e sincronizzare le note su questo dispositivo.",
      unlock_action: "Sblocca",
      recover_title: "Recupera l'accesso",
      recover_desc: "Hai perso la password? Inserisci la chiave di recupero e scegli una nuova password di crittografia.",
      recovery_title: "Chiave di recupero",
      recovery_desc:
        "Annotala e conservala in un posto sicuro. È l'unico modo per rientrare nelle tue note se dimentichi la password — e non te la mostreremo di nuovo.",
      recovery_saved: "L'ho salvata",
      change_title: "Cambia password",
      change_desc:
        "Inserisci la password attuale e scegline una nuova. Le tue note restano cifrate e non vengono toccate, e i dispositivi già sbloccati continuano a funzionare — cambia solo la password. D'ora in poi ogni nuovo dispositivo userà la nuova password per sbloccare.",
      change_action: "Cambia password",
      change_success: "Password di crittografia cambiata",
      changePassphrase: "Cambia password",
      reset_title: "Reimposta la crittografia",
      reset_desc:
        "Usalo solo se hai perso sia la password sia la chiave di recupero. Elimina le note cifrate nel cloud e ricomincia da capo. Le note su questo dispositivo vengono mantenute e ricaricate con una nuova password.",
      reset_action: "Reimposta crittografia",
      resetVault: "Reimposta crittografia",
      passphrase_placeholder: "Password di crittografia",
      passphrase_confirm_placeholder: "Conferma password",
      current_passphrase_placeholder: "Password attuale",
      new_passphrase_placeholder: "Nuova password",
      recovery_key_placeholder: "Chiave di recupero",
      passphrase_too_short: "Usa almeno 8 caratteri",
      passphrase_mismatch: "Le password non coincidono",
      wrong_passphrase: "Password errata, riprova",
      wrong_recovery_key: "Chiave di recupero non valida",
      forgot_passphrase: "Hai dimenticato la password?",
      continue: "Continua",
      creating: "Attivazione della crittografia…",
      migrating: "Cifratura delle note…",
      unlocking: "Sblocco…",
      saving: "Salvataggio…",
      finishing: "Completamento…",
      uploading: "Cifratura e caricamento delle note…",
      resetting: "Reimpostazione…",
      error_generic: "Qualcosa è andato storto. Riprova.",
      verify_failed: "Impossibile verificare lo stato della crittografia. Controlla la connessione e riprova.",
      locked_prompt: "Le tue note sono bloccate — sbloccale nelle impostazioni Cloud per sincronizzare.",
      setup_prompt: "Configura la crittografia end-to-end nelle impostazioni Cloud per proteggere e sincronizzare le tue note.",
      setup_action: "Attiva la crittografia",
      setup_cta_hint:
        "Le tue note non sono ancora cifrate. Attiva la crittografia end-to-end per proteggerle — basta un momento.",
      locked_cta_title: "Sincronizzazione in pausa",
      locked_cta_hint:
        "Le tue note sono cifrate e bloccate su questo dispositivo, quindi la sincronizzazione cloud è sospesa. Inserisci la tua password di crittografia per sbloccarle e riprendere la sincronizzazione.",
      enable_hint:
        "La sincronizzazione cloud è cifrata end-to-end — solo tu puoi leggere le tue note, non noi né chi le conserva.",
      prompt_title: "Sincronizzazione in pausa",
      prompt_desc:
        "Le tue note non si stanno sincronizzando. Completa la crittografia nelle impostazioni Cloud per riattivare il sync.",
      prompt_close: "Chiudi",
      prompt_go: "Vai a Cloud sync",
      backup_hint:
        "Consiglio: esporta un backup cifrato delle tue note prima di continuare. È facoltativo, ma è una rete di sicurezza nel caso qualcosa vada storto.",
      backup_action: "Backup rapido",
    },
  },
  synceddevices: {
    title: "Dispositivi Connessi",
    lastSync: "Ultima sincr.: ",
    error_fetching: "Impossibile caricare i dispositivi",
    error_body: "Qualcosa è andato storto durante la lettura. Riprova tra poco.",
    offline_body: "I tuoi dispositivi compariranno qui appena torni online.",
    upToDate: "Aggiornato",
    pending: "{{count}} in attesa",
    mostRecent: "Più recente",
    count: "({{count}}/{{limit}}) dispositivi",
    remove_title: "Rimuovere il dispositivo?",
    remove_description:
      "{{name}} verrà scollegato dalla sincronizzazione. Le sue note restano su quel dispositivo, ma non si sincronizzeranno più finché non lo ricolleghi.",
    remove_confirm: "Rimuovi",
  },
  createcategory: {
    title_create: "Crea Categoria",
    title_update: "Aggiorna Categoria",
    name_title: "Nome",
    name_placeholder: "Inserisci qui il nome della categoria...",
    icon_title: "Icona",
    suggested_title: "Suggeriti",
    notes_num: "Note: ",
  },
  organizecategory: {
    title: "Organizza",
  },
  trashednotes: {
    title: "Note Cestinate",
    countdown: "Cancella in: {{days}} giorno/i, {{hours}} ora/e e {{minutes}} minuto/i",
    settings: {
      delete_all: "Cancella tutte",
      restore_all: "Ripristina tutte",
      delete_selected: "Cancella selezionate",
      restore_selected: "Ripristina selezionate",
    },
  },
  webhooks: {
    title: "Webhooks",
    addTextNote: "Aggiungi nota di testo",
    addTodoNote: "Aggiungi nota To-Do",
    addKanbanNote: "Aggiungi nota Kanban",
    addCodeNote: "Aggiungi nota Codice",
    updateNote: "Aggiorna nota",
    temporaryDeleteNote: "Elimina nota (temporanea)",
    deleteNote: "Elimina nota (definitiva)",
    restoreNote: "Ripristina nota",
    createCategory: "Crea categoria",
    deleteCategory: "Elimina categoria",
    updateCategory: "Aggiorna categoria",
    exportData: "Esporta dati",
    exporData: "Esporta dati",
    importData: "Importa dati",
    wipeData: "Cancella dati",
  },
  mcp: {
    title: "Server MCP",
    enable_label: "Permetti agli agenti AI di usare Fast Memo",
    enable_line: "Gli agenti AI su questo computer, come Claude Code, possono cercare, leggere e aggiungere note.",
    provider_warning: "Quello che un agente legge viene inviato al provider del modello che usa.",
    tools_section: "Strumenti",
    tools: {
      fastmemo_create_note: "Crea note",
      fastmemo_list_categories: "Elenca le categorie",
      fastmemo_search_notes: "Cerca note",
      fastmemo_read_note: "Leggi note",
      fastmemo_set_note_flags: "Imposta i flag di una nota",
      fastmemo_help: "Leggi la guida",
      fastmemo_check_update: "Controlla gli aggiornamenti",
      fastmemo_edit_note: "Modifica note",
      fastmemo_trash_note: "Sposta note nel cestino",
    },
    tool_lines: {
      fastmemo_create_note: "Aggiunge una nota di testo, todo, kanban o codice.",
      fastmemo_list_categories: "Mostra i nomi delle tue categorie.",
      fastmemo_search_notes: "Trova note per titolo o contenuto. Le note bloccate e nascoste non vengono mai trovate.",
      fastmemo_read_note: "Legge il contenuto di una nota. Le note bloccate e nascoste non si possono leggere.",
      fastmemo_set_note_flags: "Segna una nota come importante, di sola lettura o bloccata.",
      fastmemo_help: "Legge gli argomenti della guida di Fast Memo.",
      fastmemo_check_update: "Dice se esiste una versione più recente. Non installa nulla.",
      fastmemo_trash_note: "Sposta una nota nel cestino temporaneo, da cui puoi ripristinarla.",
    },
    edit_note_line: "Da spento, un agente può modificare solo le note create nella stessa sessione.",
    background_label: "Resta attivo in background",
    background_line:
      "Attivo: chiudendo la finestra Fast Memo resta in esecuzione, con un'icona nell'area di notifica. Spento: la chiusura esce dall'app e gli agenti la raggiungono solo con la finestra aperta.",
    connect_section: "Collega un agente",
    connect_intro: "Aggiungi Fast Memo al tuo agente con il testo qui sotto. Funziona con MCP attivo.",
    client_claude_code: "Claude Code",
    client_codex: "Codex",
    client_json: "Claude Desktop e Cursor",
    json_files:
      "Salva questo JSON in claude_desktop_config.json per Claude Desktop (Impostazioni, Sviluppatore, Modifica configurazione), oppure in ~/.cursor/mcp.json per Cursor. Se il file ha già altri server, aggiungi solo la voce fastmemo dentro mcpServers.",
    copy: "Copia",
    copied: "Copiato",
    copy_failed: "Impossibile copiare. Seleziona il testo e copialo a mano.",
    copy_label: "Copia il testo per {{client}}",
    moved_warning:
      "Fast Memo non è nella cartella Applicazioni. Se lo sposti, il collegamento smette di funzionare: mettilo in Applicazioni e copia di nuovo il testo.",
    save_failed: "Impossibile applicare la modifica: {{error}}",
    load_failed: "Impossibile leggere le impostazioni: {{error}}",
  },
  generalsettings: {
    zoom_value: "Zoom: {{percent}}%",
    title: "Impostazioni",
    basic: "Base",
    cloudsync: "Sincronizzazione Cloud",
    temporary_trash_lifespan: "Durata cestino temporaneo",
    days: "giorni",
    change_secret_code: "Cambia il codice segreto",
    enable_fingerprint: "Abilita impronta digitale",
    fingerprint_reason: "Sblocca le tue note",
    advanced: "Avanzate",
    show_hidden: "Mostra note nascoste",
    export_import_data: "Esporta/Importa dati",
    export_import_popup_title: "Frase segreta",
    export_import_placeholder_input: "Inserisci codice segreto...",
    export_popup_description:
      "Scrivi qui la tua frase segreta. Ricordati di salvarlo altrimenti non sarai in grado di recuperare le tue note.",
    import_popup_description: "Scrivi qui la tua frase segreta per importare le tue note.",
    webhooks: "Webhooks",
    mcp: "MCP",
    voice_recognition: "Riconoscimento vocale",
    ai_assistant: "Assistente AI",
    note_creation: "Creazione nota",
    wipe_data: "Cancella dati",
    developer_options: "Opzioni sviluppatore",
    about: "Info",
    about_the_app: "Informazioni sull'app",
    about_the_developer: "Informazioni sullo sviluppatore",
    check_updates: "Controlla aggiornamenti",
    checking_updates: "Controllo...",
    update_available: "Aggiornamento disponibile",
    update_confirm: "Vuoi installarlo adesso?",
    update_installing: "Download dell'aggiornamento: l'app si riavvia appena è installato.",
    update_install: "Installa",
    update_downloading: "Download della v{{version}}",
    update_download_hint: "Puoi continuare a usare l'app: l'installazione parte a download finito.",
    update_hide: "Nascondi",
    update_check_failed: "Impossibile controllare gli aggiornamenti: riprova più tardi.",
    update_not_allowed: "Senza quel permesso Fast Memo non può installare l'aggiornamento.",
    update_download_failed: "Impossibile scaricare l'aggiornamento: riprova più tardi.",
    update_not_verified:
      "Il file scaricato non è un aggiornamento di Fast Memo firmato come questa app: non è stato installato.",
    update_size: "Download: {{size}} MB",
    no_updates: "Stai utilizzando l'ultima versione.",
    feedback_and_help: "Feedback e Assistenza",
    help: "Aiuto",
    changelog: "Registro delle modifiche",
    report: "Segnala un problema",
    suggest: "Consiglia a un amico",
  },
  info: {
    title: "Informazioni",
    fastmemo: "Fast Memo",
    app: "App",
    version: "Versione",
    libraries: "Librerie",
  },
  note_creation: {
    title: "Creazione nota",
    mode_section: "Modalità",
    default_type_section: "Tipo di nota predefinito",
    quick_note_section: "Nota rapida",
    quick_note_label: "Barra nota rapida",
    quick_note_description:
      "Mostra in fondo alla home una barra per scrivere e salvare al volo una nota di testo, senza aprire l'editor completo. Tocca, scrivi e invia.",
    mode: {
      simple: "Semplice",
      simple_description: "Il tap crea una nota di testo. Usa il menù per gli altri tipi.",
      smart: "Smart",
      smart_description: "Il tap crea sempre il tipo che scegli qui sotto.",
      adaptive: "Adattiva",
      adaptive_description: "Il tap crea lo stesso tipo dell'ultima nota.",
    },
  },
  aboutdeveloper: {
    title: "Su di me",
    role: "Senior Software Engineer",
    information: "Informazioni",
    developer: "Sviluppatore",
    website: "Sito web",
    openLink: "Apri link",
  },
  ai: {
    title: "Assistente AI",
    model: "Modello",
    status: "Stato",
    settings: "Impostazioni",
    enabled: "Abilitato",
    downloaded: "Scaricato",
    not_downloaded: "Non scaricato",
    downloading: "Download in corso...",
    download_model: "Scarica modello",
    download_notification: "Modello AI per FastMemo",
    download_waiting: "In attesa della rete...",
    download_failed: "Il download non è riuscito: riprova.",
    download_no_space: "Spazio insufficiente per il modello: liberane un po' e riprova.",
    download_background:
      "Puoi uscire da questa pagina o spegnere lo schermo: il download continua, con il progresso nelle notifiche.",
    download_background_desktop:
      "Puoi uscire da questa pagina: il download continua. Se chiudi l'app, premi di nuovo Scarica modello: riprende da dove era rimasto.",
    cancel: "Annulla",
    delete_model: "Elimina modello",
    info: "L'assistente AI funziona interamente sul tuo dispositivo. Nessun dato viene inviato a server esterni. Il modello si scarica una volta (da ~530 MB) e resta salvato sul dispositivo.",
    model_light: "Veloce, qualità base. 3GB+ RAM richiesti.",
    model_powerful: "Buon equilibrio tra velocità e qualità. 4GB+ RAM richiesti.",
    model_advanced: "Qualità massima. 6GB+ RAM richiesti.",
    model_unavailable: "RAM insufficiente su questo dispositivo",
    recommended: "Consigliato",
    old_models_title: "Vecchi modelli AI: {{size}}",
    old_models_desc:
      "FastMemo ora usa i modelli Qwen3.5: più veloci e più bravi. I vecchi file non servono più: eliminali ora, oppure scarica un nuovo modello e se ne vanno da soli.",
    old_models_delete: "Elimina i vecchi modelli",
    old_models_confirm: "Eliminare i vecchi modelli AI ({{size}})? FastMemo non li usa più.",
    old_models_deleted: "Vecchi modelli eliminati: {{size}} liberati",
    capabilities_title: "Cosa posso fare?",
    cap: {
      generate_title: "Genera un titolo dal contenuto della nota",
      summarize: "Riassumi una nota di testo in poche frasi",
      fix_grammar: "Correggi ortografia e grammatica",
      shorten: "Rendi un testo più breve e conciso",
      translate: "Traduci una nota nella lingua che scegli",
      suggest_items: "Suggerisci nuovi elementi per una checklist",
      suggest_category: "Suggerisci la categoria migliore per una nota",
      voice_cleanup: "Sistema il testo dettato con la punteggiatura",
    },
    unavailable_web: "L'Assistente AI è disponibile solo su dispositivi mobili.",
    native_rebuild_needed: "L'Assistente AI richiede una rebuild nativa.\nEsegui: npx expo run:android",
    unavailable_computer: "L'AI non è disponibile su questo computer.",
    voice_only: "Solo voce",
    voice_only_hint: "Interagisci con l'assistente usando solo la voce",
    listening: "Sto ascoltando...",
    tap_to_speak: "Tocca il microfono per parlare",
    sending_soon: "Invio in corso...",
    placeholder: "Cosa vorresti fare?",
    processing: "Sto pensando...",
    feedback: {
      note_created: 'Nota "{{title}}" creata',
      property_toggled: "{{count}} nota/e aggiornata/e",
      note_deleted: "{{count}} nota/e spostata/e nel cestino",
      category_changed: "{{count}} nota/e spostata/e",
      done: "Fatto",
      note_renamed: 'Nota rinominata in "{{title}}"',
      items_added: "{{count}} elemento/i aggiunto/i",
      category_created: 'Categoria "{{name}}" creata',
      note_restored: "{{count}} nota/e ripristinata/e",
      category_switched: 'Passato a "{{name}}"',
      no_notes_found: "Nessuna nota trovata",
      category_not_found: "Categoria non trovata",
      not_todo_note: "Quella nota non è una lista",
      category_exists: "La categoria esiste già",
      setting_changed: "Impostazione aggiornata",
      help_message:
        'Posso creare note, liste e board, eliminare, rinominare, convertire e unire note, e altro.\nProva: "Fammi una lista della spesa con latte e pane"\nVedi tutto in Impostazioni > Assistente AI.',
      not_understood: "Posso solo aiutarti con le note",
      error: "Qualcosa è andato storto, riprova",
      voice_unavailable: "Voce non disponibile",
    },
    editor: {
      generate_title: "Genera titolo",
      summarize: "Riassumi",
      suggest_items: "Suggerisci elementi",
      suggest_category: "Suggerisci categoria",
      fix_grammar: "Correggi grammatica",
      shorten: "Accorcia",
      translate: "Traduci",
      translate_to: "Traduci in",
      app_language: "Lingua dell'app",
      min_model: "Minimo",
      before: "Prima",
      after: "Dopo",
      apply: "Applica",
      content_changed: "La nota è cambiata mentre l'AI lavorava: riprova.",
      no_content: "Scrivi qualcosa prima",
      no_category_match: "Nessuna categoria corrispondente",
      category_unchanged: "La nota è già in «{{name}}»",
      category_unsure: "L'AI è indecisa tra queste due: scegli tu.",
      no_improvement: "L'AI non è riuscita a migliorare questo testo: è rimasto com'era.",
      too_long: "Il testo è troppo lungo per l'AI: prova con una parte più breve.",
      note_too_long: "Nota troppo lunga per questo modello",
      progress: "Parte {{current}} di {{total}}",
      summary_label: "Riassunto",
      summary_on_top: "Va in cima alla nota; sotto, la nota resta com'è.",
      summary_replaces: "Va in cima alla nota, al posto del riassunto di prima.",
      error: "Impossibile generare, riprova",
    },
  },
  voicerecognition: {
    title: "Riconoscimento vocale",
    enabled: "Abilitato",
    interimResults: "Trascrizione in tempo reale",
    continuous: "Interruzione manuale",
    silence: "Fermati dopo una pausa",
    silence_hint: "Quanto silenzio chiude la dettatura",
    silence_value: "{{count}} s",
    not_available: "Il riconoscimento vocale non è disponibile su questo dispositivo",
    language: "Lingua",
    language_default: "Predefinita (sistema)",
    dictation: {
      listening: "In ascolto…",
      paused: "In pausa",
      hint: 'Parla pure. Di\' "virgola", "punto", "punto interrogativo" o "a capo" per la punteggiatura.',
      insert: "Inserisci",
      cancel: "Annulla",
      ai_cleanup: "Sistema con AI",
      processing: "Sto sistemando…",
    },
  },
  help: {
    title: "Aiuto",
    search_placeholder: "Come possiamo aiutarti?",
    no_results: "Nessun risultato. Prova con un'altra parola.",
    search_placeholders: [
      "Cerca o descrivi cosa ti serve…",
      "Come creo una nota?",
      "A cosa serve la barra strumenti?",
      "Come funziona la sincronizzazione cloud?",
      "Come recupero una nota eliminata?",
    ],
    ai_thinking: "Ricerca con l'AI…",
    ai_results: "Risultati AI · tocca per azzerare",
    ai_invite_title: "Non trovi quello che cerchi?",
    ai_invite_subtitle: "Descrivilo a parole tue e lascia che l'assistente AI trovi l'argomento giusto.",
    cat_notes: "Note",
    cat_editor: "Editor e formattazione",
    cat_categories: "Categorie",
    cat_trash: "Cestino",
    cat_cloud: "Sincronizzazione e crittografia",
    cat_data: "Sicurezza e dati",
    cat_settings: "Impostazioni",
    cat_more: "Altro e info",
    cat_ai: "Assistente AI",
    how_to_create_note: {
      title: "Come creo una nota?",
      text_1_0: "Tocca il pulsante",
      text_1_1: "in basso a destra nella schermata principale.",
      text_2_0: "Si apre una nuova pagina dove puoi aggiungere un titolo e scrivere la tua nota.",
      text_3_0: "Per salvarla basta tornare alla schermata principale.",
    },
    how_to_create_todo_note: {
      title: "Come creo una lista di cose da fare?",
      text_1_0: "Tocca il pulsante",
      text_1_1: "accanto a [+] in basso a destra nella schermata principale e scegli 'Lista'.",
      text_2_0: "Si apre una nuova pagina dove puoi aggiungere un titolo e i tuoi elementi da fare.",
      text_3_0: "Trascina i sei puntini a destra di un elemento per spostarlo su o giù.",
      text_4_0: "Tocca la crocetta a destra per eliminare un elemento.",
      text_5_0: "I pulsanti in basso ti permettono di:",
      text_6_0: "• Aggiungi — aggiunge un nuovo elemento alla lista.",
      text_7_0:
        "• Cambia modalità — passa tra Lista (una classica checklist) e Step (un elenco numerato e sequenziale da completare in ordine).",
      text_8_0: "• Elimina tutto — rimuove tutti gli elementi della lista.",
      text_9_0: "Per salvarla basta tornare alla schermata principale.",
    },
    how_to_create_kanban_note: {
      title: "Come creo una bacheca Kanban?",
      text_1_0: "Tocca il pulsante",
      text_1_1: "accanto a [+] in basso a destra nella schermata principale e scegli 'Kanban'.",
      text_2_0: "Si apre una bacheca con una colonna già pronta.",
      text_3_0: "• Aggiungere una colonna — tocca 'Aggiungi colonna' a destra (fino a 10).",
      text_4_0: "• Rinominare una colonna — modifica il testo nella sua intestazione.",
      text_5_0: "• Cambiare colore a una colonna — tocca il quadratino colorato nell'intestazione.",
      text_6_0: "• Aggiungere una card — tocca 'Aggiungi card' in fondo alla colonna.",
      text_7_0: "• Spostare una card — tienila premuta e trascinala in un'altra colonna.",
      text_8_0: "• Eliminare una card — tocca l'icona del cestino sulla card.",
      text_9_0: "• Eliminare una colonna — tocca l'icona del cestino nella sua intestazione.",
      text_10_0: "Per salvare la bacheca basta tornare alla schermata principale.",
    },
    how_to_create_code_note: {
      title: "Come creo una nota di codice?",
      text_1_0: "Tocca il pulsante",
      text_1_1: "accanto a [+] in basso a destra nella schermata principale e scegli 'Codice'.",
      text_2_0: "Ottieni un vero editor di codice con evidenziazione della sintassi.",
      text_3_0:
        "• Schede — tieni più snippet in una sola nota; aggiungile, rinominale, eliminale o trascinale per riordinarle (fino a 6).",
      text_4_0:
        "• Linguaggio — tocca la barra del linguaggio per sceglierlo, oppure lascia che venga rilevato automaticamente.",
      text_6_0: "Per salvarla basta tornare alla schermata principale.",
    },
    what_quick_note: {
      title: "Cos'è la barra nota rapida?",
      text_1_0: "È il campo 'Nota rapida…' in fondo alla schermata principale. Toccalo, scrivi e poi tocca",
      text_1_1: "per salvare subito una nota di testo, senza aprire l'editor.",
      text_2_0: "La nota finisce nella categoria che stai guardando e il titolo viene preso dalle sue prime parole.",
      text_3_0: "Per aggiungere formattazione o immagini, tocca invece",
      text_3_1: "e quello che hai scritto si apre nell'editor completo.",
      text_4_0: "Al computer, Ctrl/⌘+Invio salva la nota e Invio va a capo.",
      text_5_0: "Puoi disattivare la barra in Impostazioni → Creazione nota.",
    },
    how_to_edit_note: {
      title: "Come modifico una nota?",
      text_1_0: "Tocca semplicemente la nota nella schermata principale per aprirla e modificarla.",
    },
    how_to_delete_note: {
      title: "Come elimino una nota?",
      text_1_0: "Mentre visualizzi una nota, tocca",
      text_1_1: "in alto a destra.",
      text_2_0: "Si apre un menu: 'Elimina' è la prima voce.",
    },
    how_to_select_notes: {
      title: "Come seleziono più note insieme?",
      text_1_0: "Tieni premuta una nota per iniziare a selezionare.",
      text_2_0:
        "Si attiva la modalità selezione, dove puoi agire su più note insieme: eliminarle, oppure contrassegnarle come importanti, di sola lettura o bloccate.",
    },
    what_are_hidden_notes: {
      title: "Come funzionano le note nascoste?",
      text_1_0: "Apri il menu opzioni di una nota e tocca 'Nascondi' per toglierla dalla vista nella schermata principale.",
      text_2_0:
        "Per rivedere le note nascoste, attiva 'Mostra note nascoste' nelle impostazioni avanzate: ti verrà chiesto il codice segreto.",
    },
    what_toolbar_below: {
      title: "A cosa serve la barra in basso?",
      text_1_0: "Serve a formattare e arricchire il testo. Ecco cosa fanno i pulsanti:",
      text_2_0: "• Annulla / Ripeti — torna indietro o avanti tra le ultime modifiche.",
      text_3_0: "• Immagine — inserisci una foto dalla galleria.",
      text_heading: "• Titolo — trasforma la riga in un titolo.",
      text_4_0: "• Grassetto — rende il testo in grassetto.",
      text_5_0: "• Corsivo — rende il testo in corsivo.",
      text_6_0: "• Barrato — barra il testo selezionato.",
      text_7_0: "• Sottolineato — sottolinea il testo.",
      text_align: "• Allinea a sinistra / al centro — allinea il paragrafo a sinistra o al centro.",
      text_8_0: "• Pedice — abbassa leggermente il testo sotto la riga.",
      text_9_0: "• Apice — alza leggermente il testo sopra la riga.",
      text_10_0: "• Elenco puntato — crea un elenco puntato.",
      text_11_0: "• Elenco numerato — crea un elenco numerato.",
      text_12_0: "• Codice — racchiude il testo in un blocco di codice formattato.",
    },
    what_text_notes: {
      title: "Note di testo",
      text_1_0:
        "La barra ha gli stili di riga (Normale, titoli, citazione), gli elenchi con caselle di spunta, un menu per inserire immagini, link, link ad altre note e linee, e sotto ··· blocchi di codice, codice in linea, evidenziato e altro. Normale toglie ogni stile.",
      text_2_0: "Puoi anche scrivere in Markdown: vedi Markdown più sotto.",
    },
    what_markdown: {
      title: "Markdown",
      text_1_0:
        "A inizio riga: # titolo, ## sottotitolo, - o * elenco puntato, 1. elenco numerato, [] casella di spunta, > citazione, poi uno spazio; --- e Invio disegnano una linea.",
      text_2_0:
        "Nel testo: **grassetto**, *corsivo* o _corsivo_, __sottolineato__, ~~barrato~~, ==evidenziato==, `codice`. Lo stile si applica quando scrivi i segni di chiusura; Annulla rimette i segni.",
      text_3_0: "Un indirizzo che inizia con http:// o https:// diventa un link quando scrivi uno spazio o vai a capo.",
      text_4_0:
        "Se incolli del Markdown, titoli, elenchi, caselle, citazioni, linee, blocchi di codice tra ``` e link [testo](indirizzo) diventano righe della nota. Un solo Annulla toglie tutto.",
    },
    what_note_links: {
      title: "Collega una nota",
      text_1_0: "Scrivi [[ in una nota di testo e scegli una nota. Un tocco sul link la apre.",
    },
    what_lists: {
      title: "Liste",
      text_1_0: "Invio aggiunge la voce successiva. Il pulsante in basso a sinistra nasconde o elimina quelle completate.",
    },
    what_history: {
      title: "Cronologia",
      text_1_0: "Dal menu di una nota puoi vedere e ripristinare le versioni precedenti.",
      text_2_0:
        "Fast Memo ne conserva una prima che l'AI, un agente, una sincronizzazione o una modifica importante riscrivano la nota. Restano su questo dispositivo.",
    },
    what_reminders: {
      title: "Promemoria",
      text_1_0:
        "Dal menu di una nota scegli un giorno e un'ora. L'avviso arriva sui telefoni che hanno la nota; uno impostato su un altro dispositivo arriva su un telefono alla prossima apertura di Fast Memo.",
    },
    what_from_outside: {
      title: "Da fuori dall'app",
      text_1_0:
        "Tieni premuta l'icona di Fast Memo per Nuova nota, Nuova lista e Dettatura; aggiungi i suoi widget alla schermata Home; condividi testo, link e immagini con Fast Memo dalle altre app.",
    },
    what_find_replace: {
      title: "Come trovo e sostituisco il testo?",
      text_1_0: "Mentre modifichi una nota di testo o di codice, tocca l'icona di ricerca in alto a destra.",
      text_2_0: "Scrivi cosa cerchi: le frecce ti spostano tra i risultati e ti mostrano quanti sono.",
      text_3_0: "Attiva 'Sostituisci' per cambiare il risultato corrente, oppure sostituiscili tutti in una volta.",
    },
    what_voice_dictation: {
      title: "Come faccio a dettare una nota?",
      text_1_0: "In una nota di testo o in una lista di cose da fare, tocca il pulsante del microfono e parla.",
      text_2_0: 'Di\' "virgola", "punto", "punto interrogativo" o "a capo" per la punteggiatura.',
      text_3_0:
        "Tocca 'Inserisci' per aggiungere il testo dove si trova il cursore. In una lista di cose da fare, ogni riga diventa un elemento.",
      text_4_0:
        "Con l'Assistente AI configurato, 'Sistema con AI' rifinisce il testo (punteggiatura, maiuscole, intercalari) prima di inserirlo; in una lista di cose da fare, invece, trasforma quello che hai detto in elementi.",
      text_5_0: "Puoi cambiare la lingua o disattivare la dettatura in Impostazioni → Riconoscimento vocale.",
    },
    what_are_settings_note: {
      title: "Quali sono le opzioni di una nota?",
      text_1_0: "Apri una nota e tocca il menu ⋮ in alto a destra. Da lì puoi:",
      text_2_0: "• Elimina — sposta la nota nel cestino.",
      text_3_0: "• Importante — contrassegna la nota così risalta in alto.",
      text_4_0: "• Proteggi — blocca la nota dietro il tuo codice segreto o l'impronta.",
      text_5_0: "• Sola lettura — evita modifiche accidentali alla nota.",
      text_6_0: "• Nascondi — tiene la nota fuori dalla schermata principale finché non mostri le note nascoste.",
      text_7_0:
        "• Rendi offline — tiene la nota solo su questo dispositivo, senza sincronizzarla sul cloud. Con 'Sincronizza nel cloud' viene caricata di nuovo come nuova nota, con \"(2)\" alla fine del titolo.",
      text_8_0: "• Cambia categoria — sposta la nota in un'altra categoria.",
      text_9_0: "• Esporta (note di testo) — salva la nota come file .txt, Markdown o PDF.",
      text_10_0: "• Informazioni — vedi tipo, categoria e date della nota.",
    },
    how_create_category: {
      title: "Come creo una categoria?",
      text_1_0: "Nella schermata principale, tocca",
      text_1_1: "in alto a sinistra.",
      text_2_0: "Si apre la pagina 'Organizza'. Lì tocca",
      text_2_1: "in basso a destra.",
      text_3_0: "Nella pagina 'Crea categoria' dai un nome e scegli un'icona non ancora in uso.",
      text_4_0: "Quando hai finito, tocca",
      text_4_1: "in basso a destra per salvarla.",
    },
    how_edit_category: {
      title: "Come modifico una categoria?",
      text_1_0: "Nella schermata principale, tocca",
      text_1_1: "in alto a sinistra.",
      text_2_0:
        "Nella pagina 'Organizza' tocca la categoria che vuoi modificare: si apre la sua pagina di modifica, dove puoi rinominarla o scegliere una nuova icona.",
    },
    how_organize_categories: {
      title: "Come riordino le categorie?",
      text_1_0: "Nella schermata principale, tocca",
      text_1_1: "in alto a sinistra.",
      text_2_0: "Trascina una categoria dalla sua maniglia fino al nuovo posto: l'ordine viene salvato subito.",
    },
    how_delete_category: {
      title: "Come elimino una categoria?",
      text_1_0: "Nella schermata principale, tieni premuta una categoria per entrare in modalità selezione.",
      text_2_0: "Poi tocca",
      text_2_1: "e scegli se eliminare la categoria insieme alle sue note, oppure conservare le note spostandole in 'Tutte'.",
    },
    what_are_trashed_notes: {
      title: "Cos'è il cestino?",
      text_1_0: "Quando elimini una nota non sparisce subito: prima finisce nel cestino.",
      text_2_0:
        "Le note vi restano 30 giorni, poi vengono eliminate definitivamente. Nelle impostazioni di base puoi tenerle 3, 7, 15 o 30 giorni.",
    },
    how_restore_trashed_notes: {
      title: "Come ripristino le note eliminate?",
      text_1_0: "Apri la pagina 'Cestino' e tocca una nota: ti verrà chiesto se vuoi ripristinarla.",
      text_2_0: "Per ripristinarne più di una, tieni premuta una nota, seleziona quelle che vuoi e tocca",
      text_2_1: "in alto a destra.",
      text_3_0: "Nel menu che appare, scegli 'Ripristina'.",
      text_4_0: "Per riportarle tutte indietro in una volta, tocca",
      text_4_1: "in alto a destra.",
      text_5_0: "Nel menu che appare, scegli 'Ripristina tutte'.",
    },
    how_restore_delete_notes: {
      title: "Come elimino definitivamente le note dal cestino?",
      text_1_0:
        "Apri la pagina 'Cestino', tieni premuta una nota per entrare in modalità selezione e scegli quelle da rimuovere.",
      text_2_0: "Tocca",
      text_2_1: "in alto a destra.",
      text_3_0: "Nel menu che appare, scegli 'Elimina'.",
      text_4_0: "Per svuotare tutto il cestino in una volta, tocca",
      text_4_1: "in alto a destra.",
      text_5_0: "Nel menu che appare, scegli 'Elimina tutte'.",
    },
    what_cloud_sync: {
      title: "Cos'è la sincronizzazione Cloud?",
      text_1_0:
        "Puoi sincronizzare le tue note tra i dispositivi collegando il tuo progetto Google Firebase o il tuo FastMemo Server (su PC, NAS, Raspberry Pi o VPS) e attivando la sincronizzazione. Non esiste un server centrale di Fast Memo: i tuoi dati vivono solo dove scegli tu.",
      text_2_0:
        "Le tue note vengono cifrate end-to-end sul dispositivo prima di essere caricate, così nessuno tranne te può leggerle.",
      text_link: "Leggi la guida passo passo per configurare Google Firebase →",
      text_link_server: "Leggi la guida per configurare il tuo FastMemo Server →",
    },
    what_conflict_copy: {
      title: 'Perché c\'è una nota con "(conflitto)"?',
      text_1_0:
        "Se la stessa nota viene modificata su due dispositivi prima che si sincronizzino, Fast Memo tiene entrambe le versioni invece di sceglierne una, così non perdi niente di quello che hai scritto.",
      text_2_0:
        'Una delle due diventa una copia con "(conflitto)" alla fine del titolo: confrontale, tieni quello che ti serve ed elimina l\'altra.',
    },
    what_encryption: {
      title: "Come vengono cifrate le mie note?",
      text_1_0:
        "Il Cloud Sync usa la crittografia end-to-end. Alla prima configurazione scegli una password di crittografia, e il dispositivo ne deriva la chiave che protegge le tue note.",
      text_2_0:
        "La chiave non lascia mai il dispositivo e non viene salvata nel cloud: anche chi avesse accesso al tuo Firebase o al tuo server non può leggere il contenuto delle note senza la tua password.",
      text_3_0:
        "Viene cifrato il contenuto delle note; titoli e date restano leggibili per permettere all'app di ordinarle e sincronizzarle.",
    },
    how_unlock_device: {
      title: "Perché devo sbloccare su ogni dispositivo?",
      text_1_0:
        "Ogni dispositivo sblocca la crittografia una volta inserendo la password. Dopodiché la chiave viene salvata in modo sicuro sul dispositivo (Keychain / Keystore), così non la reinserisci a ogni avvio.",
      text_2_0:
        "Se un dispositivo resta bloccato, la sincronizzazione su di esso è in pausa finché non sblocchi: questo evita che le note vengano salvate in modo illeggibile.",
    },
    forgot_password: {
      title: "Ho dimenticato la password di crittografia",
      text_1_0:
        "Quando configuri la crittografia ti viene mostrata una chiave di recupero, una sola volta. Conservala in un luogo sicuro.",
      text_2_0:
        "Nella schermata di sblocco scegli 'Password dimenticata', inserisci la chiave di recupero e imposta una nuova password. Nessuna nota viene persa.",
      text_3_0:
        "Se perdi sia la password sia la chiave di recupero, le note nel cloud non possono essere decifrate da nessuno: è il senso della crittografia end-to-end.",
    },
    reset_encryption: {
      title: "Cosa fa la reimpostazione della crittografia?",
      text_1_0: "La reimpostazione è l'ultima risorsa, per quando hai perso sia la password sia la chiave di recupero.",
      text_2_0:
        "Crea una nuova configurazione di crittografia dalle note presenti su questo dispositivo e sostituisce la copia nel cloud. Le vecchie note nel cloud non più decifrabili vengono rimosse.",
      text_3_0:
        "Le tue note locali vengono mantenute e ri-caricate, quindi questo dispositivo non perde nulla: ma gli altri dispositivi dovranno sbloccare di nuovo con la nuova password.",
    },
    quick_backup: {
      title: "Cos'è il Backup rapido?",
      text_1_0:
        "Nelle schermate di configurazione, sblocco e reimpostazione della crittografia trovi un pulsante opzionale 'Backup rapido'.",
      text_2_0:
        "Esporta un file delle tue note protetto da passphrase direttamente da questo dispositivo, indipendente dal cloud: una rete di sicurezza prima di una sincronizzazione importante o di una reimpostazione. Le note restano comunque sempre su questo dispositivo.",
    },
    what_secret_code: {
      title: "Cos'è il codice segreto?",
      text_1_0: "È il codice che hai impostato al primo avvio dell'app e ti serve per aprire le note che hai bloccato.",
      text_2_0: "Puoi cambiarlo quando vuoi dalle impostazioni di base.",
    },
    what_import_export: {
      title: "Cosa sono importa ed esporta?",
      text_1_0: "Ti permettono di salvare una copia dei tuoi dati, o di reimportarla, direttamente sul dispositivo.",
      text_2_0: "Quando esporti, viene creato un file nella cartella che scegli.",
      text_3_0: "Il file è sempre cifrato: per reimportarlo ti servirà la passphrase che hai impostato.",
    },
    how_export_note: {
      title: "Come esporto una singola nota?",
      text_1_0: "Apri una nota di testo, tocca il menu opzioni e scegli 'Esporta'.",
      text_2_0: "Poi scegli il formato che preferisci:",
      text_3_0: "• Testo semplice (.txt) — solo il testo, senza formattazione.",
      text_4_0: "• Markdown (.md) — mantiene titoli e formattazione di base.",
      text_5_0: "• PDF — un documento ordinato, pronto da condividere.",
      text_6_0: "Il file viene condiviso tramite il dispositivo, così puoi salvarlo o inviarlo dove vuoi.",
    },
    what_wipe_data: {
      title: "Cosa fa la cancellazione dei dati?",
      text_1_0: "Rimuove tutte le note e le categorie da questo dispositivo in un colpo solo.",
      text_2_0: "Ti verrà chiesta una conferma, perché l'operazione non è reversibile.",
      text_3_0: "Una volta confermata, tutto viene eliminato definitivamente.",
    },
    what_note_creation: {
      title: "A cosa serve l'impostazione di creazione nota?",
      text_1_0:
        "Decide cosa succede quando tocchi il pulsante [+] nella schermata principale. In Impostazioni → Creazione nota puoi scegliere:",
      text_2_0: "• Semplice — [+] crea una nota di testo; usa il menu per gli altri tipi.",
      text_3_0: "• Smart — [+] crea sempre il tipo che hai scelto come preferito.",
      text_4_0: "• Adattiva — [+] crea lo stesso tipo dell'ultima nota su cui hai lavorato.",
      text_5_0: "• Barra nota rapida — mostra o nasconde la barra per le note rapide in fondo alla schermata principale.",
    },
    what_home_filters: {
      title: "Come funzionano i filtri della Home?",
      text_1_0: "Tocca l'icona dei filtri in alto nella schermata principale per cambiare come vengono mostrate le note.",
      text_2_0: "• Ordina per — ordina per data di creazione o di ultima modifica, in ordine crescente o decrescente.",
      text_3_0:
        "• Ricerca: scrivi nel campo in alto nella home. Cerca nei titoli e dentro ogni tipo di nota, in tutte le categorie, senza badare a maiuscole e accenti. Scrivi più parole per trovare le note che le contengono tutte. Le note protette si trovano solo dal titolo.",
      text_4_0:
        "• Tag: scrivi una parola con # davanti (#lavoro) in qualsiasi punto di una nota. Scrivi # nel campo di ricerca per vedere i tuoi tag, e toccane uno per trovare le sue note.",
    },
    what_language: {
      title: "Come cambio la lingua?",
      text_1_0: "Apri le impostazioni di base e tocca 'Lingua' per cambiarla.",
      text_2_0:
        "Puoi seguire automaticamente la lingua del dispositivo, oppure scegliere una delle sette disponibili: inglese, italiano, spagnolo, francese, tedesco, cinese e giapponese.",
    },
    what_version_check: {
      title: "L'app controlla gli aggiornamenti?",
      text_1_0: "Sì: quando apri Fast Memo controlla in background se è disponibile una nuova versione.",
      text_2_0:
        "Quando c'è un aggiornamento, una schermata 'Cosa c'è di nuovo?' ti mostra le novità. Puoi comunque controllare quando vuoi dalle impostazioni.",
      text_3_0:
        "Nell'app desktop fai clic su 'Installa': l'aggiornamento si scarica e si installa da solo, poi l'app si riavvia. Sul telefono le piccole correzioni possono anche arrivare da sole e si applicano alla successiva apertura dell'app.",
    },
    what_report_problem: {
      title: "Come segnalo un problema?",
      text_1_0: "Vai in Impostazioni → Segnala un problema.",
      text_2_0:
        "Scegli un argomento, descrivi cosa è successo e, se vuoi, allega qualche screenshot e le info del dispositivo per aiutarci a capire.",
      text_3_0: "Puoi inviare una segnalazione al giorno.",
    },
    what_webhooks: {
      title: "Cosa sono i webhook?",
      text_1_0:
        "I webhook sono per utenti esperti: permettono a Fast Memo di avvisare un altro servizio ogni volta che succede qualcosa — una nota creata, modificata o eliminata, una categoria cambiata, dati esportati e così via.",
      text_2_0: "Ogni azione può richiamare un indirizzo web a tua scelta. Li configuri in Impostazioni → Webhook.",
      text_link: "Leggi la guida ai webhook →",
    },
    what_platforms: {
      title: "Dove posso usare Fast Memo?",
      text_1_0: "Fast Memo funziona sia su mobile sia su desktop (Windows, macOS e Linux), oltre che in versione web.",
      text_2_0:
        "Collega ogni dispositivo allo stesso progetto Google Firebase o allo stesso FastMemo Server e le tue note restano sincronizzate ovunque.",
    },
    what_mcp: {
      title: "C'è un server MCP?",
      text_1_0:
        "Solo nell'app desktop: permette agli agenti AI su questo computer, come Claude Code, Codex, Claude Desktop o Cursor, di cercare, leggere e aggiungere note.",
      text_2_0:
        "È spento finché non lo attivi da Impostazioni → MCP. Lì trovi anche il testo da copiare per collegare il tuo agente e un interruttore per ogni strumento.",
      text_3_0: "Le note bloccate e nascoste restano fuori dalla portata degli agenti: non vengono mai trovate né lette.",
      text_4_0: "Con «Resta attivo in background» gli agenti raggiungono Fast Memo anche a finestra chiusa.",
      text_5_0: "Quello che un agente legge viene inviato al provider del modello che usa.",
    },
    what_desktop_shortcuts: {
      title: "Ci sono scorciatoie da tastiera sul computer?",
      text_1_0: "Sì, nell'app desktop:",
      text_2_0: "• Ctrl/⌘+N — nuova nota.",
      text_3_0: "• Ctrl/⌘+F — cerca tra le note, o trova un testo in una nota di testo aperta.",
      text_4_0: "• Esc — torna indietro; in un campo di testo il primo Esc esce solo dal campo.",
      text_5_0: "• Ctrl/⌘+Invio — salva la nota rapida.",
      text_8_0:
        "Scorri le note con le frecce, aprine una con Invio, tasto destro su una nota per il suo menu, Ctrl/⌘ + clic per selezionarne più di una. Ctrl/⌘ + P stampa una nota di testo, Ctrl/⌘ con + e - cambia lo zoom. Puoi incollare e trascinare immagini in una nota di testo.",
      text_6_0:
        "Su Mac gli stessi comandi sono nella barra dei menu, insieme agli altri tipi di nota e a Esporta/Importa dati. Chiudere la finestra lascia Fast Memo aperto: fai clic sulla sua icona nel Dock per riaprirlo, o esci con ⌘Q.",
      text_7_0: "Su Windows e Linux, chiudere la finestra chiude Fast Memo.",
    },
    what_ai_assistant: {
      title: "Cos'è l'Assistente AI?",
      text_1_0:
        "Fast Memo include un Assistente AI self-hosted che funziona interamente sul tuo dispositivo. Nessun dato viene inviato a server esterni.",
      text_2_0: "Per configurarlo, vai in Impostazioni → Assistente AI, scegli un modello e scaricalo.",
      text_3_0:
        "Una volta attivato, nell'editor delle note compare un pulsante a forma di stella. A seconda del tipo di nota, toccalo per generare un titolo, riassumere (il riassunto va in cima alla nota), correggere la grammatica, accorciare il testo, tradurlo nella lingua che scegli, suggerire elementi per una checklist o suggerire una categoria.",
      text_4_0:
        "Alcune azioni richiedono un modello più grande: in Impostazioni → Assistente AI vedi cosa sa fare ciascun modello.",
      text_5_0:
        "Può anche sistemare la dettatura vocale e, qui nell'Aiuto, trovare l'argomento giusto a partire dalle tue parole.",
      text_6_0: "L'AI funziona offline e supporta più lingue.",
      text_link: "Leggi la guida all'Assistente AI →",
    },
  },
  report: {
    title: "Segnala un problema",
    question: "Qual è l'argomento del problema?",
    topic: {
      crash: "Crash",
      notes: "Note",
      categories: "Categorie",
      cloud: "Cloud",
      webhooks: "Webhooks",
      export_import: "Esporta/Importa",
      translations: "Traduzioni",
      suggestions: "Suggerimenti",
      other: "Altro",
    },
    descriptionPlaceholder: "Descrivi in maniera dettagliata il problema (obbligatorio)",
    deviceInfoCheckbox: "Aggiungi le informazioni sul dispositivo",
    attachments: "Aggiungi Immagini",
    sendReport: "Invia segnalazione",
    sent_message_1: "Grazie per aver inviato la segnalazione.",
    sent_message_2: "Potrai inviarne un'altra da:",

    attachments_limit: "Limite allegati:",
    loading: "Caricamento in corso...",

    alwaysSent: "Sempre inviati",
    deviceInfoText: "Marca, modello, tipo di cloud, icona dell'app. Mai il contenuto delle note.",
    seeWhatIsSent: "Vedi cosa viene inviato",
    whatIsSent: "Cosa viene inviato",
    shortDescription: "Aggiungi cosa stavi facendo e cosa ti aspettavi: con poche parole è difficile capire.",
    email: "Email (facoltativa, per risponderti)",
    installCode: "Codice di questa installazione: {{code}}",

    sent: {
      appVersion: "App",
      os: "Sistema",
      osVersion: "Versione del sistema",
      appLanguage: "Lingua dell'app",
      installId: "Codice installazione",
      brand: "Marca",
      modelName: "Modello",
      deviceType: "Tipo",
      cloud: "Cloud",
      appIcon: "Icona dell'app",
      topics: "Argomento",
      descriptionLength: "Descrizione (caratteri)",
      images: "Immagini",
      email: "Email",
    },

    messages: {
      email_invalid: {
        title: "Controlla l'email",
        text: "L'indirizzo email non sembra corretto.",
      },
      fileNotFound: "Non è stato possibile leggere il file.",
      invalidType: "Si possono allegare solo immagini.",
      size: {
        title: "File troppo grande!",
        text: "Le immagini insieme sono troppo grandi. Toglierne una.",
      },
      success: {
        title: "Successo!",
        text: "La segnalazione è stata inviata con successo.",
      },
      error: {
        title: "Errore!",
        text: "La segnalazione non è stata inviata.",
      },
      missing: {
        title: "Dati mancanti!",
        text: "Compilare gli argomenti e la descrizione del problema.",
      },
    },
  },

  /* popup */
  popup: {
    delete_category: "Vuoi eliminare questa categoria?\nPuoi SPOSTARE le note nella categoria 'TUTTE'.",
    restore_single_note: "Vuoi ripristinare questa nota?",
    restore_notes: "Vuoi ripristinare queste note?",
    delete_notes: "Vuoi eliminare queste note?",
    delete_note: "Vuoi eliminare questa nota?",
    delete_notes_perma: "Vuoi eliminare queste note in modo permanente?",
    restore_all_notes: "Vuoi ripristinare TUTTE le note?",
    delete_all_notes_perma: "Vuoi eliminare definitivamente TUTTE le note?",
    select_one_option: "Seleziona un'opzione",
    passphrase_wrong: "La frase segreta inserita è errata.",
    are_you_sure_wipe: "Sei sicuro di voler cancellare i tuoi dati?\nPerderai tutte le note e le categorie create.",
    generic_success_description: "L'operazione è andata a buon fine.",
  },

  // The macOS menu bar (Apple's own wording in each language).
  menu: {
    about: "Informazioni su {{name}}",
    settings: "Impostazioni…",
    services: "Servizi",
    hide: "Nascondi {{name}}",
    hide_others: "Nascondi altre",
    show_all: "Mostra tutte",
    quit: "Esci da {{name}}",
    file: "File",
    new_note: "Nuova nota",
    new_text: "Nuova nota di testo",
    new_todo: "Nuova lista",
    new_kanban: "Nuova bacheca Kanban",
    new_code: "Nuova nota di codice",
    export_import: "Esporta/Importa dati…",
    close_window: "Chiudi finestra",
    edit: "Composizione",
    undo: "Annulla",
    redo: "Ripristina",
    cut: "Taglia",
    copy: "Copia",
    paste: "Incolla",
    select_all: "Seleziona tutto",
    find: "Trova…",
    view: "Vista",
    zoom_in: "Ingrandisci",
    zoom_out: "Riduci",
    actual_size: "Dimensioni reali",
    fullscreen: "Attiva modalità a tutto schermo",
    window: "Finestra",
    minimize: "Contrai",
    zoom: "Ridimensiona",
    help: "Aiuto",
    help_item: "Aiuto di {{name}}",
    tray_open: "Apri Fast Memo",
    tray_quit: "Esci",
  },

  a11y: {
    whats_new: "Novità di questa versione",
    prev_month: "Mese precedente",
    next_month: "Mese successivo",
    back: "Indietro",
    close: "Chiudi",
    save: "Salva",
    previous: "Precedente",
    next: "Successivo",
    previous_match: "Risultato precedente",
    next_match: "Risultato successivo",
    sync_device: "Sincronizza questo dispositivo",
    remove_device: "Rimuovi dispositivo",
    remove_attachment: "Rimuovi allegato",
    start_over: "Ricomincia",
    delete_digit: "Cancella cifra",
    new_note: "Nuova nota",
    exit_selection: "Esci dalla selezione",
    note_types: "Scegli il tipo di nota",
    organize_categories: "Organizza categorie",
    delete_category: "Elimina categoria",
    dictate: "Detta",
    start_listening: "Avvia ascolto",
    stop_listening: "Interrompi ascolto",
    clear_search: "Cancella ricerca",
    tag_row: "Tag {{tag}}, note: {{count}}",
    delete_item: "Elimina elemento",
    change_column_color: "Cambia colore colonna",
    move_column_left: "Sposta colonna a sinistra",
    move_column_right: "Sposta colonna a destra",
    reorder: "Riordina",
    move_up: "Sposta su",
    move_down: "Sposta giù",
    search_in_note: "Cerca nella nota",
    add_item: "Aggiungi elemento",
    open_full_note: "Apri come nota completa",
    save_note: "Salva nota",
    list_menu: "Opzioni della lista",
    more_options: "Altre opzioni",
    sort_filter: "Ordina e filtra",
    hide_keyboard: "Nascondi tastiera",
    open_guide: "Apri la guida",
    page: "Pagina {{page}}",
    item: "Elemento",
    image: {
      picture: "Immagine",
      small: "Piccola",
      medium: "Media",
      large: "Grande",
      full: "Larghezza intera",
      align_left: "Allinea a sinistra",
      align_center: "Centra",
      align_right: "Allinea a destra",
    },
  },

  /* generic */
  All: "Tutte",
  delete_and_move: "Elimina e Sposta",
  delete_with_notes: "Elimina con le note",
  ok: "Ok",
  confirm: "Conferma",
  cancel: "Annulla",
  delete: "Cancella",
  restore: "Ripristina",
  warning: "Attenzione",
  error: "Errore",
  import: "Importa",
  export: "Esporta",
  retry: "Riprova",
  wipe: "Cancella tutto",
  wipeWithCloud: "Cancella + Cloud",
  loading: "Caricamento in corso...",

  developeroptions: {
    title: "Opzioni Sviluppatore",
    warning: "Queste opzioni potrebbero compromettere il Cloud Sync di note specifiche o influire sulle performance dell'app.",
    unlimited_text_space: "Spazio illimitato per testo",
    unlimited_text_space_desc: "Limite attuale: 1 MB",
    unlimited_kanban_columns: "Colonne Kanban illimitate",
    unlimited_kanban_columns_desc: "Limite attuale: 10 colonne",
    unlimited_trash_time: "Tempo cestino illimitato",
    unlimited_trash_time_desc: "Limite attuale: 30 giorni",
    change_app_icon: "Cambia icona app",
    change_app_icon_desc: "Icone stagionali per la schermata Home",
    ai_eval: "Valutazione AI",
    ai_eval_desc: "Esegue testi fissi sul modello selezionato: tempi e risposte",
  },

  appicon: {
    title: "Icona dell'app",
    default: "Predefinita",
    halloween: "Halloween",
    christmas: "Natale",
    easter: "Pasqua",
    summer: "Estate",
    close_title: "Cambia icona",
    close_description: "Per applicare la nuova icona Fast Memo si chiude. Riaprila dalla schermata Home.",
    close_confirm: "Cambia e chiudi",
    failed: "Non è stato possibile cambiare l'icona.",
    unavailable: "Non disponibile su questo dispositivo",
  },

  aieval: {
    title: "Valutazione AI",
    run: "Esegui tutto",
    stop: "Ferma",
    share: "Condividi risultati",
    progress: "{{done}} / {{total}} completati",
    load: "Modello caricato in {{ms}} ms",
    no_model: "Scarica prima questo modello in Assistente AI.",
    unavailable: "L'AI sul dispositivo qui non è disponibile.",
    failed: "Il modello non si è caricato.",
  },

  /* toast */
  disconnected: "Sei stato disconnesso dal Cloud",
  dataSynced: "Dati sincronizzati",
  noInternetConnection: "Nessuna connessione a internet",
  devicesLimitReached: "Limite dispositivi superato",
  noteLimitReached: "Limite nota raggiunto",
  developerModeActivated: "Modalità sviluppatore attivata!",
  developerModeAlready: "La modalità sviluppatore è già attiva",
  developerModeTaps: "{{remaining}} tap per attivare la modalità sviluppatore",

  crash: {
    title: "Qualcosa è andato storto",
    text: "Le note salvate sono rimaste sul dispositivo. Riapri l'app; se succede di nuovo, mandaci una segnalazione.",
    reopen: "Riapri Fast Memo",
    report: "Invia una segnalazione",
    what: "Cosa stavi facendo?",
    send: "Invia",
    sending: "Invio in corso…",
    sent: "Segnalazione inviata",
    failed: "Non è stato possibile inviarla. Controlla la connessione e riprova.",
    code: "Codice: {{code}}",
  },

  history: {
    current: "Versione attuale",
    today: "Oggi",
    yesterday: "Ieri",
    reason: {
      ai: "Prima dell'assistente AI",
      agent: "Prima di un agente AI",
      sync: "Prima della sincronizzazione",
      edit: "Prima delle tue modifiche",
      replace: "Prima di «Sostituisci tutto»",
      cleanup: "Prima di eliminare le completate",
      restore: "Prima di un ripristino",
    },
    footer: "Versioni conservate: {{count}}. Restano su questo dispositivo.",
    empty_title: "Nessuna versione precedente",
    empty_text:
      "Fast Memo ne conserva una prima che l'AI, un agente, una sincronizzazione o una modifica importante riscrivano questa nota.",
    restore: "Ripristina",
    close: "Chiudi",
    restored: "Versione ripristinata",
  },

  launch: {
    dictation_off: "Il riconoscimento vocale è disattivato: attivalo nelle impostazioni",
  },
  widget: {
    new_list: "Nuova lista",
    dictate: "Dettatura",
    set: "Questa nota è ora nel widget",
    removed: "Tolta dal widget",
    new_note: "Nuova nota…",
    empty_title: "Nessuna nota scelta",
    empty_text: "Apri una nota e scegli «Mostra nel widget»",
  },
  reminder: {
    channel: "Promemoria",
    notification_body: "Promemoria",
    notification_title: "Promemoria",
    notification_private: "Hai un promemoria su una nota protetta",
    ask_sync_title: "Una nota ha un promemoria",
    ask_sync_text: "Vuoi l'avviso anche su questo telefono?",
    not_now: "Non ora",
    denied_title: "Questo telefono non avviserà",
    denied_text:
      "Le notifiche di Fast Memo sono disattivate. Il promemoria resta sulla nota e può suonare sugli altri tuoi telefoni.",
    open_settings: "Apri impostazioni",
    exact_title: "Arrivare puntuale",
    exact_text:
      "Per suonare all'ora esatta Fast Memo ha bisogno dell'accesso «Sveglie e promemoria». Senza, Android può consegnare l'avviso in ritardo, fino a un'ora.",
    late_note: "Senza l'accesso «Sveglie e promemoria» l'avviso può arrivare in ritardo.",
    in_hour: "Tra un'ora",
    tonight: "Stasera",
    tomorrow: "Domani mattina",
    monday: "Lunedì",
    choose: "Scegli giorno e ora…",
    hours_field: "Ore",
    minutes_field: "Minuti",
    set: "Imposta",
    remove: "Rimuovi promemoria",
    current: "Impostato per {{when}}",
    past: "Scegli un momento non ancora passato",
    card: "Promemoria: {{when}}",
    set_toast: "Promemoria impostato",
    removed_toast: "Promemoria rimosso",
    desktop_note: "L'avviso arriva sui telefoni che hanno questa nota.",
  },
  share: {
    nothing: "Fast Memo può conservare testo, link e immagini",
    saved: "Ciò che hai condiviso è in una nuova nota",
  },
  empty: {
    notes_title: "Ancora nessuna nota",
    notes_text: "Tocca + per scrivere la prima, o usa la nota rapida qui sotto.",
    notes_text_no_quick: "Tocca + per scrivere la prima.",
    category_title: "Qui non c'è ancora niente",
    category_text: "Le note che crei in questa categoria compaiono qui.",
    search_title: "Nessuna nota trovata",
    search_text: "Prova con altre parole.",
    trash_title: "Il cestino è vuoto",
    trash_text: "Le note eliminate restano qui per {{days}} giorni.",
    trash_text_unlimited: "Le note eliminate restano qui finché non le rimuovi.",
    categories_title: "Ancora nessuna categoria",
    categories_text: "Tocca + per creare la prima.",
    list_title: "Ancora nessun elemento",
    list_text: "Tocca + per aggiungere il primo.",
    list_text_read_only: "Questa lista non ha elementi.",
  },

  empty_title: "(Senza titolo)",
};

export default it;
