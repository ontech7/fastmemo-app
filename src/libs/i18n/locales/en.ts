const en = {
  languageCode: "en",
  languageName: "English",

  date: {
    mon: "Mon",
    tue: "Tue",
    wed: "Wed",
    thu: "Thu",
    fri: "Fri",
    sat: "Sat",
    sun: "Sun",
  },
  changelog: {
    title: "What's new?",
    updated_to: "Updated to {{version}}",
    whats_new: "What's new",
    new_in: "What's new in {{version}}",
    new_in_hint: "Thanks for using Fast Memo",
    show_more: "Show more",
    show_less: "Show less",
    more_count: "{{count}} more",
    previous: "Earlier versions",

    web: {
      description_2_2_1: `• 30 new category icons for everyday topics: family, food, health, travel, pets, bills and more, suggested as you type the name.
• "All" always comes first in the category bar, and on the Organize page it has its own icon and a lock.
• Creating a category: the confirm button is now at the top and no longer covers the icons.`,
      description_2_2_0: `• Refreshed editor: headings, quotes, checkboxes, code blocks, highlighter and Markdown, and pictures pasted or dropped in.
• Links between notes: type [[ to link another note, and open it with a click.
• Reminders: set one from a note, and it rings on your phones.
• One search: finds a word in every note and category, and opens the note right there.
• History: go back to an earlier version of a note.
• Keyboard: arrow keys move through the notes, Enter opens one, Delete trashes it.
• Right-click and selection: a menu on notes, and selection with Ctrl/Cmd + click and Shift + click.
• Print and PDF: from the system's dialog, with real text instead of a picture.
• Window zoom: Ctrl/Cmd + and −, remembered when you reopen it.
• Drag to reorder: boards, lists and categories, smoother.
• Lists: Enter adds the next item, and completed items can be hidden or deleted.
• Code notes: find and replace.
• Copies: duplicate a note from its menu.
• Various fixes and improvements.`,

      description_2_1_0: `• The AI assistant on the computer too: fix, shorten, translate and summarize, all on your device.
• Connect AI agents like Claude or Cursor to your notes through MCP: off by default, and locked or hidden notes stay out of reach.
• A window that feels like an app: a dark title bar, no browser menus or shortcuts.
• Various fixes and improvements.`,

      description_2_0_0: `• Sync with your own FastMemo Server, instead of Firebase.
• Real-time sync across your devices.
• Keyboard shortcuts and, on Mac, a menu bar.
• Click an image to resize, rotate or save it.
• A faster app and various fixes.`,

      description_1_2_0: `• End-to-end encrypted cloud sync: your notes are sealed with your own key.
• New quick-note bar to capture a note instantly from the home screen.
• Revamped Help section with AI-powered smart search.
• Various fixes and improvements.`,

      description_1_1_1: `• Added offline notes: keep a note only on this device, without syncing it to the cloud.
• Voice Recognition 2.0: improved voice dictation with automatic AI cleanup.
• The AI Assistant can now suggest a category from the note title.
• Added undo/redo and strikethrough to the text editor.
• Desktop unlock now supports Touch ID and Windows Hello.
• Various fixes.`,

      description_1_0_0: `• First stable release of Fast Memo Desktop (out of BETA).
• Brand-new modern design across the whole app, with the new Geist font, glass surfaces and gradients.
• Redesigned onboarding with new intro steps.
• Added note creation settings to customize the defaults for new notes.
• Added step mode for To-Do notes.
• Various fixes.`,

      description_0_3_0: `• Added new note type: Code note with built-in code editor, syntax highlighting, multiple tabs, and language auto-detection.
• Added find and replace in text notes.
• Added note export.
• Various fixes.`,

      description_0_2_0: `• Added the ability to reorder kanban columns.
• Improved animations.
• Various fixes.`,

      description_0_1_1: `• Fixed Cloud synchronization at app startup.
• Notes are now correctly sorted after each synchronization.`,

      description_0_1_0: `• Initial release of Fast Memo Desktop (BETA) with all mobile features.`,
    },

    mobile: {
      description_4_1_0: `• Refreshed editor: headings, quotes, checkboxes, code blocks, highlighter and Markdown.
• Links between notes: type [[ to link another note, and open it with a tap.
• Reminders: a notification at the time you choose, from a note.
• One search: finds a word in every note and category, and opens the note right there.
• Widgets: a new note from the Home screen, or a note always in sight.
• History: go back to an earlier version of a note.
• Share to Fast Memo: text, links and photos from other apps become a note.
• Drag to reorder: boards, lists and categories, smoother.
• Lists: Enter adds the next item, and completed items can be hidden or deleted.
• Code notes: find and replace.
• Photos and copies: take a photo right into a text note, or duplicate a note.
• Icon shortcuts: new note, new list and dictation.
• A faster app and various fixes.`,

      description_4_0_0: `• Sync with your own FastMemo Server, instead of Firebase.
• Real-time sync across your devices.
• AI assistant with the new Qwen3.5 models: fix, shorten, translate and summarize.
• Tap an image to resize, rotate or share it.
• A faster app and various fixes.`,

      description_3_2_0: `• End-to-end encrypted cloud sync: your notes are sealed with your own key.
• New quick-note bar to capture a note instantly from the home screen.
• Revamped Help section with AI-powered smart search.
• Various fixes and improvements.`,

      description_3_1_1: `• Added offline notes: keep a note only on this device, without syncing it to the cloud.
• Voice Recognition 2.0: improved voice dictation with automatic AI cleanup.
• The AI Assistant can now suggest a category from the note title.
• Added undo/redo and strikethrough to the text editor.
• Various fixes.`,

      description_3_0_0: `• Brand-new modern design across the whole app, with the new Geist font, glass surfaces and gradients.
• Redesigned onboarding with new intro steps.
• Added note creation settings to customize the defaults for new notes.
• Added step mode for To-Do notes.
• Refreshed app icon and splash screen.
• Various fixes.`,

      description_2_9_1: `• Added new note type: Code note with built-in code editor, syntax highlighting, multiple tabs, and language auto-detection.
• Added Qwen 2.5 7B model with device RAM detection. New AI actions for code: Explain code and Add comments.
• Added find and replace in text notes.
• Added note export.
• Various fixes.`,

      description_2_8_0: `• Added self-hosted AI Assistant (Qwen 2.5) with smart features for notes. Set it up in Settings -> AI Assistant.
• Added the ability to reorder kanban columns.
• Improved animations.
• Various fixes.`,

      description_2_7_1: `• Fixed Cloud synchronization at app startup.
• Notes are now correctly sorted after each synchronization.`,

      description_2_7_0: `• Fixed Kanban drag and drop on mobile, tablet and desktop.
• Aligned the mobile and desktop apps.
• Official release of the desktop app.`,

      description_2_6_2: `• Added Kanban type note.
• Redesigned Home action menu when pressing “+”.
• Redesigned note type as a badge at the top.
• Various fixes.`,

      description_2_5_3: `• Various fixes.`,

      description_2_5_2: `• Added the ability to reorder notes by creation date and update date.
• Added the ability to change language directly from settings.
• Redesign of modals.
• Various fixes.`,

      description_2_4_2: `• Revised and improved the app’s internal structure to make it faster and more stable.
• Added voice recognition for note transcription (text and lists).
• Added the ability to perform deep searches (text and lists).
• Various fixes.`,

      description_2_3_0: `• Added Japanese language.
• Updated webhooks to BETA version 2.0.
• Miscellaneous fixes.`,

      description_2_2_1: `• Added the ability to hide notes.
• Added the ability to report an issue in Settings → Feedback and Assistance.
• Miscellaneous fixes.`,

      description_2_1_0: `• Added number of note letters and maximum note size.
• Added number of items in ToDo note.
• Added maximum limit for cloud devices (3).
• Miscellaneous fixes.`,

      description_2_0_0: `• Added Cloud Sync with Google Firebase.
• Added Webhooks management (for expert user).
• Added left and center alignment options for text notes.
• Added secret code for some options.
• Changed size of all elements.
• Changed design for secret code screen.
• Changed the style of the To-Do note.
• Miscellaneous fixes.`,

      description_1_4_0: `• Added To-Do type note.
• Miscellaneous fixes.`,

      description_1_3_0: `• Added translations for Italian, Spanish, French, German and Chinese.
• Added new icons for categories.
• Miscellaneous fixes.`,

      description_1_2_1: `• Release in production.
• Added notes, temporary notes, categories, etc.
• Added secret code.
• Miscellaneous fixes.`,
    },
  },
  intro: {
    step1: "Add your notes with one click.",
    step2: "Enrich your text using the bottom toolbar.",
    step3: "Create a To-Do list to manage your tasks.",
    step4: "Visualize your ideas with Kanban boards.",
    step5: "Take note of your snippets.",
    step6: "Create your own category on your needs.",
    step7: "Insert a secret code to hide your notes.",
    step8: "Sync your notes across your devices: on your own Firebase or your own server.",
    title: "What is Fast Memo?",
    continue: "Continue",
  },
  setupcode: {
    title: "Secret Code",
    firstCode_1: "Create a secret code to hide your notes.",
    firstCode_2: "You will be able to swap to Fingerprint from settings.",
    repeatCode: "Repeat your secret code.",
    savedCode: "Your secret code has been saved!",
    error: "The code you entered doesn't match. Try again.",
  },
  secretcode: {
    title: "Secret Code",
    oldCode: "Put your old secret code.",
    newCode: "Now put your new secret code.",
    repeatCode: "Repeat your new secret code.",
    savedCode: "Your new secret code has been saved!",
    unlockCode: "Insert your secret code",
    error: "The code you entered doesn't match. Try again.",
  },
  tour: {
    step: "{{current}} of {{total}}",
    skip: "Skip",
    got_it: "Got it",
    create_title: "Your first note",
    create_text: "Tap + to start writing. The arrow next to it opens the other types: To-Do, Kanban and Code.",
    write_title: "Just write",
    write_text: "Everything is saved as you type. When you're done, tap the arrow at the top left.",
    explore_title: "One last tip",
    explore_text:
      "Long-press a note to select it: you can mark it important, lock it, hide it or delete it. Categories, trash and settings are in the bar on the left.",
  },
  home: {
    notes: "Notes",
    search: "Search something...",
    search_in: "In {{category}}",
    search_elsewhere: "Other categories",
    tags_title: "Tags in your notes",
    quickNote: "Quick note…",
    selected_count: "{{count}} selected",

    filters: {
      orderBy: "Order by:",
      createdAt: "Creation date",
      updatedAt: "Update date",
    },
  },
  note: {
    photo_denied: "Fast Memo can't use the camera: allow it in the system's settings",
    photo_failed: "The camera couldn't be opened",
    not_found: "Note not found",
    format: {
      undo: "Undo",
      redo: "Redo",
      style: "Line style",
      bold: "Bold",
      italic: "Italic",
      underline: "Underline",
      lists: "Lists",
      insert: "Insert",
      more: "More",
      normal: "Normal",
      h1: "Heading 1",
      h2: "Heading 2",
      quote: "Quote",
      code_block: "Code block",
      bullets: "Bulleted list",
      numbers: "Numbered list",
      checks: "Checkboxes",
      image: "Image",
      photo: "Photo",
      link: "Link",
      note_link: "Link to a note",
      rule: "Line",
      inline_code: "Inline code",
      highlight: "Highlight",
      strike: "Strikethrough",
      align_left: "Align left",
      center: "Center",
      sub: "Subscript",
      sup: "Superscript",
    },
    link: {
      title: "Link",
      text: "Text",
      address: "Address",
      invalid: "Only web addresses, email addresses and phone numbers can be linked.",
      open: "Open",
      edit: "Edit",
      remove: "Remove link",
      search_notes: "Search a note…",
    },
    update_to_open: "Update Fast Memo to open this note",
    duplicated: "Note duplicated",
    duplicate_failed: "The note couldn't be duplicated",
    title_placeholder: "Title",
    description_placeholder: "Write something here...",
    characters: "characters",
    progress: "<hl>{{done}}</hl> of {{total}} completed",
    mode_free: "List",
    mode_steps: "Step",
    hide_done: "Hide completed",
    show_done: "Show completed",
    delete_done: "Delete completed",
    delete_done_title: "Delete the completed items?",
    delete_done_text: "The completed items of this list will be deleted.",
    hidden_done: "Completed hidden: {{count}}",
    emptied_to_trash: "The empty note was moved to the trash",
    show: "Show",
    ongoing: "Ongoing",
    created: "Created: ",
    updated: "Updated: ",
    type: {
      todo: "To-Do",
      kanban: "Kanban",
      text: "Text",
      code: "Code",
    },
    settings: {
      reminder: "Reminder",
      widget_show: "Show in the widget",
      widget_remove: "Remove from the widget",
      open: "Open",
      move_to_trash: "Move to trash",
      delete: "Delete",
      important: "Important",
      protect: "Protect",
      readonly: "Read-Only",
      hide: "Hide",
      make_offline: "Make offline",
      sync_to_cloud: "Sync to cloud",
      made_offline: "Note is now offline",
      synced_as_duplicate: "Synced to cloud as a copy",
      duplicate: "Duplicate",
      history: "History",
      changecategory: "Change Category",
      share: "Share",
      export: "Export",
      export_description: "Choose the export format",
      export_print: "Print or save as PDF",
      export_txt: "Plain Text (.txt)",
      info: "Information",
    },
    info: {
      title: "Information",
      type: "Type",
      category: "Category",
      created: "Created",
      updated: "Updated",
      flags: "Flags",
      no_flags: "None",
      offline: "Offline",
      close: "Close",
    },
    find_replace: {
      search_placeholder: "Search...",
      replace_placeholder: "Replace with...",
      replace_short: "Replace",
      replace_one: "Replace",
      replace_all: "All",
    },
    image: {
      size: "Size",
      size_s: "S",
      size_m: "M",
      size_l: "L",
      size_full: "Full",
      align: "Alignment",
      view: "View",
      rotate: "Rotate",
      share: "Share",
      save: "Save",
      delete: "Delete",
      failed: "This image can't be changed or shared",
      not_added: "Couldn't add the picture",
    },
  },
  kanban: {
    add_column: "Add column",
    add_card: "Add card",
    column_name_placeholder: "Column name",
    delete_column: "Delete column",
    move_to: "Move to",
    no_columns: "No columns.\nAdd one to get started.",
    no_cards: "No cards",
    columns_count: "columns",
    cards_count: "cards",
    delete_column_confirm: "Delete the column “{{name}}” with all its cards ({{count}})?",
    unnamed_column: "Untitled",
  },
  code: {
    add_tab: "Add tab",
    tab_title_placeholder: "Filename",
    code_placeholder: "Write your code here...",
    max_tabs_reached: "Maximum 6 tabs reached",
    delete_tab: "Delete tab",
    delete_tab_confirm: "Are you sure you want to delete this tab? This can't be undone.",
    language: "Language",
    plain_text: "plain text",
  },
  changecategory: {
    title: "Change Category",
  },
  cloudsync: {
    conflict_suffix: "(conflict)",
    note_too_large: "“{{title}}” is too large for this cloud: it's now offline, on this device only.",
    notes_too_large: "{{count}} notes are too large for this cloud: they're now offline, on this device only.",
    unreachable_server: "Server unreachable",
    unreachable_firebase: "Firebase unreachable",
    unreachable_pending: "{{count}} waiting",
    unreachable_body: "Your changes stay on this device and go out by themselves as soon as it's reachable again.",
    unreachable_pending_notes: "Notes waiting to be sent: {{count}}.",
    unreachable_last: "Last sync: {{time}}.",
    unreachable_vpn: "If you connect through a VPN (WireGuard, for example), check that it's on.",
    reachable_server: "Server reachable",
    reachable_firebase: "Firebase reachable",
    unreachable_check_server: "Check that your FastMemo Server is on.",
    unreachable_check_firebase: "Check your connection, then try again.",
    conflict_copies: "Edited on two devices before syncing: both versions were kept (one as a copy)",
    open_on: "Open on {{devices}}",
    note_deleted_elsewhere: "This note was moved to the trash. Editing it brings it back.",
    title: "Cloud Sync",
    syncing_1: "Sync on-going...",
    syncing_2: "Wait until finishes",
    enable: "Enable Cloud sync",
    save: "Save settings",
    edit: "Edit settings",
    resync: "Resync data",
    resync_confirm_title: "Resync data?",
    resync_confirm_desc:
      "This uploads your notes and categories to the cloud and downloads the ones already stored there, merging both. Do you want to continue?",
    deleteDevices: "Manage devices",
    handshakeFailed: "Connection attempt failed",
    handshakeFailedDesc: "Unable to connect to the Firebase server.",
    example: "e.g.: {{value}}",
    provider: {
      title: "Sync with",
      firebase: "Google Firebase",
      firebase_desc: "Your own Firebase project: free and quick to set up, hosted by Google.",
      server: "FastMemo Server",
      server_desc: "Your own server (PC, NAS, Raspberry Pi, VPS): your notes never leave your hands.",
    },
    server: {
      url: "Server address",
      key: "Access key",
      http_warning:
        "HTTP isn't encrypted: fine through Tailscale or a VPN like WireGuard, which encrypt it. Elsewhere, prefer HTTPS.",
      http_blocked: "In the browser, FastMemo only reaches HTTPS addresses. For HTTP, use the Android or desktop app.",
      http_confirm_title: "Connect over HTTP?",
      http_confirm_desc:
        "HTTP isn't encrypted. Through Tailscale or a VPN like WireGuard that's fine: the tunnel already encrypts the traffic. On an open network, whoever sees the traffic could read your note titles and your device's credentials; your notes' content stays end-to-end encrypted.",
      http_confirm_ok: "Use HTTP",
      handshake_failed_desc:
        "Couldn't reach the server, or the access key is wrong. Check the address (e.g. https://notes.example.com), the key, and that the server is running. A server without HTTPS needs http:// typed before its address. The web app needs an HTTPS address.",
    },
    vault: {
      setup_title: "Protect your notes",
      setup_desc:
        "You're turning on end-to-end encryption for cloud sync. Choose an encryption password — it's the key that keeps your notes private.",
      migrate_title: "Turn on encryption",
      migrate_desc:
        "We're upgrading your cloud sync to end-to-end encryption. Choose an encryption password — the notes already in your cloud will be re-encrypted with it, and you'll enter this password once on each device.",
      point_private:
        "Only you can read your notes — not us, not whoever stores them. They're encrypted on your device before they're uploaded.",
      point_password: "Your notes are protected by an encryption password that you choose and only you know.",
      point_devices: "You'll enter this password once on each device you sync.",
      point_norecover:
        "We can't reset it for you. If you forget it, you'll need the recovery key we show you next — so keep it somewhere safe.",
      unlock_title: "Unlock your notes",
      unlock_desc: "Enter your encryption password to read and sync your notes on this device.",
      unlock_action: "Unlock",
      recover_title: "Recover your access",
      recover_desc: "Lost your password? Enter your recovery key and choose a new encryption password.",
      recovery_title: "Recovery key",
      recovery_desc:
        "Write this down and keep it somewhere safe. It's the only way back into your notes if you ever forget your password — and we won't show it again.",
      recovery_saved: "I've saved it",
      change_title: "Change password",
      change_desc:
        "Enter your current password and choose a new one. Your notes stay encrypted and aren't touched, and devices already unlocked keep working — only the password itself changes. From now on, any new device will need the new password to unlock.",
      change_action: "Change password",
      change_success: "Encryption password changed",
      changePassphrase: "Change password",
      reset_title: "Reset encryption",
      reset_desc:
        "Only use this if you've lost both your password and your recovery key. It deletes the encrypted notes in the cloud and starts over. Notes on this device are kept and re-uploaded with a new password.",
      reset_action: "Reset encryption",
      resetVault: "Reset encryption",
      passphrase_placeholder: "Encryption password",
      passphrase_confirm_placeholder: "Confirm password",
      current_passphrase_placeholder: "Current password",
      new_passphrase_placeholder: "New password",
      recovery_key_placeholder: "Recovery key",
      passphrase_too_short: "Use at least 8 characters",
      passphrase_mismatch: "The passwords don't match",
      wrong_passphrase: "Wrong password, try again",
      wrong_recovery_key: "That recovery key isn't valid",
      forgot_passphrase: "Forgot your password?",
      continue: "Continue",
      creating: "Setting up encryption…",
      migrating: "Encrypting your notes…",
      unlocking: "Unlocking…",
      saving: "Saving…",
      finishing: "Finishing up…",
      uploading: "Encrypting and uploading your notes…",
      resetting: "Resetting…",
      error_generic: "Something went wrong. Please try again.",
      verify_failed: "Couldn't check your encryption status. Check your connection and try again.",
      locked_prompt: "Your notes are locked — unlock them in Cloud settings to sync.",
      setup_prompt: "Set up end-to-end encryption in Cloud settings to protect and sync your notes.",
      setup_action: "Turn on encryption",
      setup_cta_hint:
        "Your notes aren't encrypted yet. Turn on end-to-end encryption to protect them — it only takes a moment.",
      locked_cta_title: "Sync is paused",
      locked_cta_hint:
        "Your notes are encrypted and locked on this device, so cloud sync is on hold. Enter your encryption password to unlock them and resume syncing.",
      enable_hint: "Cloud sync is end-to-end encrypted — only you can read your notes, not us and not whoever stores them.",
      prompt_title: "Sync paused",
      prompt_desc: "Your notes aren't syncing yet. Finish setting up encryption in Cloud settings to turn sync back on.",
      prompt_close: "Close",
      prompt_go: "Go to Cloud sync",
      backup_hint:
        "Tip: export an encrypted backup of your notes before continuing. It's optional, but it's a safe fallback in case anything goes wrong.",
      backup_action: "Quick backup",
    },
  },
  synceddevices: {
    title: "Synced Devices",
    lastSync: "Last sync: ",
    error_fetching: "Couldn't load the devices",
    error_body: "Something went wrong while reading them. Try again in a moment.",
    offline_body: "Your devices will show up here once you're back online.",
    upToDate: "Up to date",
    pending: "{{count}} pending",
    mostRecent: "Most recent",
    count: "({{count}}/{{limit}}) devices",
    remove_title: "Remove this device?",
    remove_description:
      "{{name}} will be disconnected from sync. Its notes stay on that device, but they won't sync until you connect it again.",
    remove_confirm: "Remove",
  },
  createcategory: {
    title_create: "Create Category",
    title_update: "Update Category",
    name_title: "Name",
    name_placeholder: "Enter category name here...",
    icon_title: "Icon",
    suggested_title: "Suggested",
    notes_num: "Notes: ",
  },
  organizecategory: {
    title: "Organize",
  },
  trashednotes: {
    title: "Trashed Notes",
    countdown: "Delete in: {{days}} day(s), {{hours}} hour(s) and {{minutes}} minute(s)",
    settings: {
      delete_all: "Delete all",
      restore_all: "Restore all",
      delete_selected: "Delete selected",
      restore_selected: "Restore selected",
    },
  },
  webhooks: {
    title: "Webhooks",
    addTextNote: "Add Text Note",
    addTodoNote: "Add Todo Note",
    addKanbanNote: "Add Kanban Note",
    addCodeNote: "Add Code Note",
    updateNote: "Update Note",
    temporaryDeleteNote: "Temporary Delete Note",
    deleteNote: "Delete Note",
    restoreNote: "Restore Note",
    createCategory: "Create Category",
    deleteCategory: "Delete Category",
    updateCategory: "Update Category",
    exportData: "Export Data",
    exporData: "Export Data",
    importData: "Import Data",
    wipeData: "Wipe Data",
  },
  mcp: {
    title: "MCP server",
    enable_label: "Let AI agents use Fast Memo",
    enable_line: "AI agents on this computer, like Claude Code, can search, read and add notes.",
    provider_warning: "What an agent reads is sent to the provider of the model it uses.",
    tools_section: "Tools",
    tools: {
      fastmemo_create_note: "Create notes",
      fastmemo_list_categories: "List categories",
      fastmemo_search_notes: "Search notes",
      fastmemo_read_note: "Read notes",
      fastmemo_set_note_flags: "Set note flags",
      fastmemo_help: "Read the help",
      fastmemo_check_update: "Check for updates",
      fastmemo_edit_note: "Edit notes",
      fastmemo_trash_note: "Move notes to the trash",
    },
    tool_lines: {
      fastmemo_create_note: "Adds a text, todo, kanban or code note.",
      fastmemo_list_categories: "Shows the names of your categories.",
      fastmemo_search_notes: "Finds notes by title or content. Locked and hidden notes are never found.",
      fastmemo_read_note: "Reads a note's content. Locked and hidden notes can't be read.",
      fastmemo_set_note_flags: "Marks a note as important, read-only or locked.",
      fastmemo_help: "Reads Fast Memo's help topics.",
      fastmemo_check_update: "Says whether a newer version exists. It installs nothing.",
      fastmemo_trash_note: "Moves a note to the temporary trash, where you can restore it.",
    },
    edit_note_line: "When off, an agent can only edit notes it created in the same session.",
    background_label: "Keep running in the background",
    background_line:
      "On: closing the window leaves Fast Memo running with an icon in the tray. Off: closing quits, and agents reach it only while the window is open.",
    connect_section: "Connect an agent",
    connect_intro: "Add Fast Memo to your agent with the text below. It works while MCP is on.",
    client_claude_code: "Claude Code",
    client_codex: "Codex",
    client_json: "Claude Desktop and Cursor",
    json_files:
      "Save this JSON in claude_desktop_config.json for Claude Desktop (Settings, Developer, Edit Config), or in ~/.cursor/mcp.json for Cursor. If the file already has other servers, add only the fastmemo entry inside mcpServers.",
    copy: "Copy",
    copied: "Copied",
    copy_failed: "Couldn't copy. Select the text and copy it by hand.",
    copy_label: "Copy the text for {{client}}",
    moved_warning:
      "Fast Memo isn't in the Applications folder. If you move it, the connection stops working: put it in Applications, then copy the text again.",
    save_failed: "Couldn't apply the change: {{error}}",
    load_failed: "Couldn't read the settings: {{error}}",
  },
  generalsettings: {
    zoom_value: "Zoom: {{percent}}%",
    title: "Settings",
    basic: "Basic",
    cloudsync: "Cloud Sync",
    temporary_trash_lifespan: "Temporary trash lifespan",
    days: "days",
    change_secret_code: "Change your secret code",
    enable_fingerprint: "Enable Fingerprint",
    fingerprint_reason: "Unlock your notes",
    advanced: "Advanced",
    show_hidden: "Show hidden notes",
    export_import_data: "Export/Import data",
    export_import_popup_title: "Secret Passphrase",
    export_import_placeholder_input: "Enter secret code...",
    export_popup_description:
      "Write your secret passphrase here. Remember to save it otherwise you won't be able to recover your notes.",
    import_popup_description: "Write your secret passphrase here to import your notes.",
    webhooks: "Webhooks",
    mcp: "MCP",
    voice_recognition: "Voice recognition",
    ai_assistant: "AI Assistant",
    note_creation: "Note creation",
    wipe_data: "Wipe data",
    developer_options: "Developer options",
    about: "About",
    about_the_app: "About the app",
    about_the_developer: "About the developer",
    check_updates: "Check updates",
    checking_updates: "Checking...",
    update_available: "Update available",
    update_confirm: "Do you want to install it now?",
    update_installing: "Downloading the update: the app restarts when it's installed.",
    update_install: "Install",
    update_downloading: "Downloading v{{version}}",
    update_download_hint: "You can keep using the app: the installer opens when the download is done.",
    update_hide: "Hide",
    update_check_failed: "Could not check for updates: try again later.",
    update_not_allowed: "Without that permission Fast Memo can't install the update.",
    update_download_failed: "Could not download the update: try again later.",
    update_not_verified: "The downloaded file isn't a Fast Memo update signed like this app: it wasn't installed.",
    update_size: "Download: {{size}} MB",
    no_updates: "You are using the latest version.",
    feedback_and_help: "Feedback and Help",
    help: "Help",
    changelog: "Changelog",
    report: "Report a problem",
    suggest: "Recommend to a friend",
  },
  info: {
    title: "Information",
    fastmemo: "Fast Memo",
    app: "App",
    version: "Version",
    libraries: "Libraries",
  },
  note_creation: {
    title: "Note creation",
    mode_section: "Mode",
    default_type_section: "Default note type",
    quick_note_section: "Quick note",
    quick_note_label: "Quick-note bar",
    quick_note_description:
      "Shows a bar at the bottom of the home screen to write and save a text note on the fly, without opening the full editor. Tap, type and send.",
    mode: {
      simple: "Simple",
      simple_description: "Tap creates a text note. Use the dropdown for other types.",
      smart: "Smart",
      smart_description: "Tap always creates the type you choose below.",
      adaptive: "Adaptive",
      adaptive_description: "Tap creates the same type as your last note.",
    },
  },
  aboutdeveloper: {
    title: "About me",
    role: "Senior Software Engineer",
    information: "Information",
    developer: "Developer",
    website: "Website",
    openLink: "Open link",
  },
  ai: {
    title: "AI Assistant",
    model: "Model",
    status: "Status",
    settings: "Settings",
    enabled: "Enabled",
    downloaded: "Downloaded",
    not_downloaded: "Not downloaded",
    downloading: "Downloading...",
    download_model: "Download model",
    download_notification: "AI model for FastMemo",
    download_waiting: "Waiting for the network...",
    download_failed: "The download failed: try again.",
    download_no_space: "Not enough space for the model: free some up and try again.",
    download_background:
      "You can leave this screen or turn the screen off: the download goes on, with its progress in the notifications.",
    download_background_desktop:
      "You can leave this page: the download goes on. If you close the app, click Download model again: it picks up where it left off.",
    cancel: "Cancel",
    delete_model: "Delete model",
    info: "The AI assistant runs entirely on your device. No data is sent to external servers. The model is downloaded once (from ~530 MB) and stored locally.",
    model_light: "Fast, basic quality. 3GB+ RAM required.",
    model_powerful: "Good balance of speed and quality. 4GB+ RAM required.",
    model_advanced: "Best quality. 6GB+ RAM required.",
    model_unavailable: "Not enough RAM on this device",
    recommended: "Recommended",
    old_models_title: "Old AI models: {{size}}",
    old_models_desc:
      "FastMemo now uses the Qwen3.5 models: faster and smarter. The old files aren't used any more: delete them now, or download a new model and they go by themselves.",
    old_models_delete: "Delete old models",
    old_models_confirm: "Delete the old AI models ({{size}})? FastMemo doesn't use them any more.",
    old_models_deleted: "Old models deleted: {{size}} freed",
    capabilities_title: "What can I do?",
    cap: {
      generate_title: "Generate a title from note content",
      summarize: "Summarize a text note into a few sentences",
      fix_grammar: "Fix spelling and grammar",
      shorten: "Make a text shorter and more concise",
      translate: "Translate a note into the language you choose",
      suggest_items: "Suggest new items for a checklist",
      suggest_category: "Suggest the best category for a note",
      voice_cleanup: "Clean up dictated text with punctuation",
    },
    unavailable_web: "AI Assistant is only available on mobile devices.",
    native_rebuild_needed: "AI Assistant requires a native rebuild.\nRun: npx expo run:android",
    unavailable_computer: "AI isn't available on this computer.",
    voice_only: "Voice only",
    voice_only_hint: "Interact with the assistant using only your voice",
    listening: "Listening...",
    tap_to_speak: "Tap the mic to speak",
    sending_soon: "Sending...",
    placeholder: "What would you like to do?",
    processing: "Thinking...",
    feedback: {
      note_created: 'Note "{{title}}" created',
      property_toggled: "{{count}} note(s) updated",
      note_deleted: "{{count}} note(s) moved to trash",
      category_changed: "{{count}} note(s) moved",
      done: "Done",
      note_renamed: 'Note renamed to "{{title}}"',
      items_added: "{{count}} item(s) added",
      category_created: 'Category "{{name}}" created',
      note_restored: "{{count}} note(s) restored",
      category_switched: 'Switched to "{{name}}"',
      no_notes_found: "No matching notes found",
      category_not_found: "Category not found",
      not_todo_note: "That note is not a checklist",
      category_exists: "Category already exists",
      setting_changed: "Setting updated",
      help_message:
        'I can create notes, lists and boards, delete, rename, convert and merge notes, and more.\nTry: "Create a shopping list with milk and bread"\nSee all features in Settings > AI Assistant.',
      not_understood: "I can only help with notes",
      error: "Something went wrong, try again",
      voice_unavailable: "Voice not available",
    },
    editor: {
      generate_title: "Generate title",
      summarize: "Summarize",
      suggest_items: "Suggest items",
      suggest_category: "Suggest category",
      fix_grammar: "Fix grammar",
      shorten: "Make shorter",
      translate: "Translate",
      translate_to: "Translate into",
      app_language: "App language",
      min_model: "Minimum",
      before: "Before",
      after: "After",
      apply: "Apply",
      content_changed: "The note changed while the AI was working: run it again.",
      no_content: "Write something first",
      no_category_match: "No matching category found",
      category_unchanged: "The note is already in “{{name}}”",
      category_unsure: "The AI is torn between these two: pick one.",
      no_improvement: "The AI couldn't improve this text: it's unchanged.",
      too_long: "The text is too long for the AI: try a shorter part.",
      note_too_long: "Note too long for this model",
      progress: "Part {{current}} of {{total}}",
      summary_label: "Summary",
      summary_on_top: "It goes at the top of the note; the note stays as it is below.",
      summary_replaces: "It goes at the top of the note, in place of the earlier summary.",
      error: "Could not generate, try again",
    },
  },
  voicerecognition: {
    title: "Voice recognition",
    enabled: "Enabled",
    interimResults: "Real-time transcription",
    continuous: "Manual stop",
    silence: "Stop after a pause",
    silence_hint: "How much silence ends the dictation",
    silence_value: "{{count}} s",
    not_available: "Voice recognition isn't available on this device",
    language: "Language",
    language_default: "Default (system)",
    dictation: {
      listening: "Listening…",
      paused: "Paused",
      hint: 'Speak now. Say "comma", "period", "question mark" or "new line" to punctuate.',
      insert: "Insert",
      cancel: "Cancel",
      ai_cleanup: "Clean up with AI",
      processing: "Cleaning up…",
    },
  },
  help: {
    title: "Help",
    search_placeholder: "How can we help you?",
    no_results: "No results. Try another word.",
    search_placeholders: [
      "Search or describe what you need…",
      "How do I create a note?",
      "What does the toolbar do?",
      "How does cloud sync work?",
      "How do I recover a deleted note?",
    ],
    ai_thinking: "Searching with AI…",
    ai_results: "AI results · tap to clear",
    ai_invite_title: "Can't find what you're looking for?",
    ai_invite_subtitle: "Describe it in your own words and let the AI assistant find the right topic.",
    cat_notes: "Notes",
    cat_editor: "Editor & formatting",
    cat_categories: "Categories",
    cat_trash: "Trash",
    cat_cloud: "Cloud sync & encryption",
    cat_data: "Security & data",
    cat_settings: "Settings",
    cat_more: "More & info",
    cat_ai: "AI Assistant",
    how_to_create_note: {
      title: "How do I create a note?",
      text_1_0: "Tap the",
      text_1_1: "button in the bottom-right corner of the Home screen.",
      text_2_0: "A new page opens where you can add a title and write your note.",
      text_3_0: "To save it, just go back to the Home screen.",
    },
    how_to_create_todo_note: {
      title: "How do I create a to-do list?",
      text_1_0: "Tap the",
      text_1_1: "button next to [+] in the bottom-right corner of the Home screen and choose 'To-Do'.",
      text_2_0: "A new page opens where you can add a title and your to-do items.",
      text_3_0: "Drag the six dots on the right of an item to move it up or down.",
      text_4_0: "Tap the cross on the right to remove an item.",
      text_5_0: "The buttons at the bottom let you:",
      text_6_0: "• Add — add a new item to the list.",
      text_7_0:
        "• Switch mode — switch between List (a classic checklist) and Step (a numbered, sequential list you complete in order).",
      text_8_0: "• Delete all — remove every item in the list.",
      text_9_0: "To save it, just go back to the Home screen.",
    },
    how_to_create_kanban_note: {
      title: "How do I create a Kanban board?",
      text_1_0: "Tap the",
      text_1_1: "button next to [+] in the bottom-right corner of the Home screen and choose 'Kanban'.",
      text_2_0: "A board opens with one column ready to use.",
      text_3_0: "• Add a column — tap 'Add column' on the right (up to 10).",
      text_4_0: "• Rename a column — edit the text in its header.",
      text_5_0: "• Change a column's color — tap the colored square in its header.",
      text_6_0: "• Add a card — tap 'Add card' at the bottom of a column.",
      text_7_0: "• Move a card — press and hold it, then drag it to another column.",
      text_8_0: "• Delete a card — tap the trash icon on the card.",
      text_9_0: "• Delete a column — tap the trash icon in its header.",
      text_10_0: "To save the board, just go back to the Home screen.",
    },
    how_to_create_code_note: {
      title: "How do I create a code note?",
      text_1_0: "Tap the",
      text_1_1: "button next to [+] in the bottom-right corner of the Home screen and choose 'Code'.",
      text_2_0: "You get a real code editor with syntax highlighting.",
      text_3_0: "• Tabs — keep several snippets in one note; add, rename, delete or drag them to reorder (up to 6).",
      text_4_0: "• Language — tap the language bar to pick one, or let it be detected automatically.",
      text_6_0: "To save it, just go back to the Home screen.",
    },
    what_quick_note: {
      title: "What is the Quick-note bar?",
      text_1_0: "It's the 'Quick note…' field at the bottom of the Home screen. Tap it, write, then tap",
      text_1_1: "to save a text note right away, without opening the editor.",
      text_2_0: "The note goes into the category you're viewing, and its title comes from its first words.",
      text_3_0: "To add formatting or images, tap",
      text_3_1: "instead, and what you wrote opens in the full editor.",
      text_4_0: "On a computer, Ctrl/⌘+Enter saves the note and Enter starts a new line.",
      text_5_0: "You can turn the bar off in Settings → Note creation.",
    },
    how_to_edit_note: {
      title: "How do I edit a note?",
      text_1_0: "Just tap the note on the Home screen to open it and make your changes.",
    },
    how_to_delete_note: {
      title: "How do I delete a note?",
      text_1_0: "While viewing a note, tap",
      text_1_1: "in the top-right corner.",
      text_2_0: "A menu opens — 'Delete' is the first option.",
    },
    how_to_select_notes: {
      title: "How do I select several notes at once?",
      text_1_0: "Press and hold any note to start selecting.",
      text_2_0:
        "This turns on selection mode, where you can act on multiple notes together — delete them, or mark them as important, read-only or locked.",
    },
    what_are_hidden_notes: {
      title: "How do hidden notes work?",
      text_1_0: "Open a note's options menu and tap 'Hide' to keep it out of sight on the Home screen.",
      text_2_0:
        "To see hidden notes again, turn on 'Show hidden notes' in the advanced settings — you'll need your secret code to do it.",
    },
    what_toolbar_below: {
      title: "What's the toolbar at the bottom?",
      text_1_0: "It lets you format and enrich your text. Here's what the buttons do:",
      text_2_0: "• Undo / Redo — step back or forward through your latest changes.",
      text_3_0: "• Image — insert a picture from your gallery.",
      text_heading: "• Heading — turn the current line into a heading.",
      text_4_0: "• Bold — make the selected text bold.",
      text_5_0: "• Italic — make the selected text italic.",
      text_6_0: "• Strikethrough — cross out the selected text.",
      text_7_0: "• Underline — underline the selected text.",
      text_align: "• Align left / Align center — line the paragraph up on the left or in the center.",
      text_8_0: "• Subscript — lower the text slightly below the line.",
      text_9_0: "• Superscript — raise the text slightly above the line.",
      text_10_0: "• Bullet list — start a bulleted list.",
      text_11_0: "• Numbered list — start a numbered list.",
      text_12_0: "• Code — wrap the text in a formatted code block.",
    },
    what_text_notes: {
      title: "Text notes",
      text_1_0:
        "The bar has line styles (Normal, headings, quote), lists with checkboxes, a menu to insert images, links, links to other notes and lines, and under ··· code blocks, inline code, highlight and more. Normal takes every style off.",
      text_2_0: "You can also write in Markdown: see Markdown below.",
    },
    what_markdown: {
      title: "Markdown",
      text_1_0:
        "At the start of a line: # heading, ## subheading, - or * bullets, 1. numbers, [] checkbox, > quote, then a space; --- then Enter draws a line.",
      text_2_0:
        "In the text: **bold**, *italic* or _italic_, __underline__, ~~strikethrough~~, ==highlight==, `code`. The style takes effect when you type the closing marks; Undo brings the marks back.",
      text_3_0: "A web address starting with http:// or https:// becomes a link when you type a space or press Enter.",
      text_4_0:
        "Paste Markdown and its headings, lists, checkboxes, quotes, lines, ``` code blocks and [text](address) links become the note's own. One Undo takes it all away.",
    },
    what_note_links: {
      title: "Link a note",
      text_1_0: "Type [[ in a text note and choose a note. A tap on the link opens it.",
    },
    what_lists: {
      title: "Lists",
      text_1_0: "Enter adds the next item. The button at the bottom left hides or deletes the completed ones.",
    },
    what_history: {
      title: "History",
      text_1_0: "From a note's menu you can see and restore its earlier versions.",
      text_2_0:
        "Fast Memo keeps one before the AI, an agent, a sync or a big change rewrites the note. They stay on this device.",
    },
    what_reminders: {
      title: "Reminders",
      text_1_0:
        "From a note's menu, choose a day and a time. The alert arrives on the phones that have the note; one set on another device reaches a phone the next time Fast Memo is opened there.",
    },
    what_from_outside: {
      title: "From outside the app",
      text_1_0:
        "Hold Fast Memo's icon for New note, New list and Dictation; add its widgets to your home screen; share text, links and pictures to Fast Memo from other apps.",
    },
    what_find_replace: {
      title: "How do I find and replace text?",
      text_1_0: "While editing a text or code note, tap the search icon in the top-right corner.",
      text_2_0: "Type what you're looking for: the arrows jump between matches and show how many there are.",
      text_3_0: "Turn on 'Replace' to swap the current match, or replace every match at once.",
    },
    what_voice_dictation: {
      title: "How do I dictate a note?",
      text_1_0: "In a text note or a to-do list, tap the microphone button and speak.",
      text_2_0: 'Say "comma", "period", "question mark" or "new line" to punctuate.',
      text_3_0: "Tap 'Insert' to add the text where the cursor is. In a to-do list, each line becomes an item.",
      text_4_0:
        "With the AI Assistant set up, 'Clean up with AI' tidies the text (punctuation, capitals, filler words) before you insert it; in a to-do list it turns what you said into items instead.",
      text_5_0: "You can change the language or turn dictation off in Settings → Voice recognition.",
    },
    what_are_settings_note: {
      title: "What are the note options?",
      text_1_0: "Open a note and tap the ⋮ menu in the top-right corner. From there you can:",
      text_2_0: "• Delete — move the note to the trash.",
      text_3_0: "• Important — mark the note so it stands out at the top.",
      text_4_0: "• Protect — lock the note behind your secret code or fingerprint.",
      text_5_0: "• Read-only — keep the note from being edited by accident.",
      text_6_0: "• Hide — keep the note off the Home screen until you choose to show hidden notes.",
      text_7_0:
        "• Make offline — keep the note only on this device, never synced to the cloud. 'Sync to cloud' uploads it again as a new note, with \"(2)\" added to its title.",
      text_8_0: "• Change category — move the note to another category.",
      text_9_0: "• Export (text notes) — save the note as a .txt, Markdown or PDF file.",
      text_10_0: "• Information — see the note's type, category and dates.",
    },
    how_create_category: {
      title: "How do I create a category?",
      text_1_0: "On the Home screen, tap",
      text_1_1: "in the top-left corner.",
      text_2_0: "This opens the 'Organize' page. There, tap",
      text_2_1: "in the bottom-right corner.",
      text_3_0: "On the 'Create category' page, give it a name and pick an icon that isn't already in use.",
      text_4_0: "When you're done, tap",
      text_4_1: "in the bottom-right corner to save it.",
    },
    how_edit_category: {
      title: "How do I edit a category?",
      text_1_0: "On the Home screen, tap",
      text_1_1: "in the top-left corner.",
      text_2_0:
        "On the 'Organize' page, tap the category you want to change — its edit page opens, where you can rename it or pick a new icon.",
    },
    how_organize_categories: {
      title: "How do I reorder my categories?",
      text_1_0: "On the Home screen, tap",
      text_1_1: "in the top-left corner.",
      text_2_0: "Drag a category by its handle to its new place: the order is saved at once.",
    },
    how_delete_category: {
      title: "How do I delete a category?",
      text_1_0: "On the Home screen, press and hold a category to enter selection mode.",
      text_2_0: "Then tap",
      text_2_1: "and choose whether to delete the category together with its notes, or keep the notes by moving them to 'All'.",
    },
    what_are_trashed_notes: {
      title: "What is the trash?",
      text_1_0: "When you delete a note it isn't gone right away — it goes to the trash first.",
      text_2_0:
        "Notes stay there for 30 days by default, then they're removed for good. In the basic settings you can keep them 3, 7, 15 or 30 days.",
    },
    how_restore_trashed_notes: {
      title: "How do I restore deleted notes?",
      text_1_0: "Open the 'Trash' page and tap a note — you'll be asked whether you want to restore it.",
      text_2_0: "To restore several at once, press and hold a note, select the ones you want, then tap",
      text_2_1: "in the top-right corner.",
      text_3_0: "In the menu that appears, choose 'Restore'.",
      text_4_0: "To bring everything back at once, tap",
      text_4_1: "in the top-right corner.",
      text_5_0: "In the menu that appears, choose 'Restore all'.",
    },
    how_restore_delete_notes: {
      title: "How do I permanently delete notes from the trash?",
      text_1_0: "Open the 'Trash' page, press and hold a note to enter selection mode, then pick the ones to remove.",
      text_2_0: "Tap",
      text_2_1: "in the top-right corner.",
      text_3_0: "In the menu that appears, choose 'Delete'.",
      text_4_0: "To empty the whole trash at once, tap",
      text_4_1: "in the top-right corner.",
      text_5_0: "In the menu that appears, choose 'Delete all'.",
    },
    what_cloud_sync: {
      title: "What is Cloud Sync?",
      text_1_0:
        "You can sync your notes across devices by connecting your own Google Firebase project or your own FastMemo Server (on a PC, NAS, Raspberry Pi or VPS) and enabling sync. There is no central Fast Memo server — your data lives only where you choose.",
      text_2_0: "Your notes are end-to-end encrypted on your device before they're uploaded, so no one but you can read them.",
      text_link: "Read the step-by-step guide to set up Google Firebase →",
      text_link_server: "Read the guide to set up your own FastMemo Server →",
    },
    what_conflict_copy: {
      title: 'Why is there a note marked "(conflict)"?',
      text_1_0:
        "If the same note is changed on two devices before they sync, Fast Memo keeps both versions instead of picking one, so nothing you wrote is lost.",
      text_2_0:
        'One of them becomes a copy with "(conflict)" at the end of its title: compare the two, keep what you need and delete the other.',
    },
    what_encryption: {
      title: "How are my notes encrypted?",
      text_1_0:
        "Cloud Sync uses end-to-end encryption. The first time you set it up you choose an encryption password, and your device derives from it the key that protects your notes.",
      text_2_0:
        "The key never leaves your device and is never stored in the cloud, so even someone with access to your Firebase or your server cannot read your note contents without your password.",
      text_3_0: "Note contents are encrypted; titles and dates stay readable so the app can sort and sync them.",
    },
    how_unlock_device: {
      title: "Why do I need to unlock on each device?",
      text_1_0:
        "Each device unlocks encryption once by entering your password. After that the key is stored securely on the device (Keychain / Keystore), so you don't re-enter it at every launch.",
      text_2_0:
        "If a device stays locked, syncing is paused on it until you unlock — this prevents your notes from ever being saved unreadable.",
    },
    forgot_password: {
      title: "I forgot my encryption password",
      text_1_0: "When you set up encryption you are shown a recovery key once. Keep it somewhere safe.",
      text_2_0:
        "On the unlock screen choose 'Forgot password', enter your recovery key, and set a new password. No notes are lost.",
      text_3_0:
        "If you lose both the password and the recovery key, your cloud notes cannot be decrypted by anyone — that is the point of end-to-end encryption.",
    },
    reset_encryption: {
      title: "What does resetting encryption do?",
      text_1_0: "Resetting is the last resort, for when both the password and the recovery key are lost.",
      text_2_0:
        "It creates a fresh encryption setup from the notes currently on this device and replaces the cloud copy. Old cloud notes that can no longer be decrypted are removed.",
      text_3_0:
        "Your local notes are kept and re-uploaded, so this device loses nothing — but your other devices will need to unlock again with the new password.",
    },
    quick_backup: {
      title: "What is Quick backup?",
      text_1_0: "On the encryption setup, unlock and reset screens you'll find an optional 'Quick backup' button.",
      text_2_0:
        "It exports a passphrase-protected file of your notes straight from this device, independent of the cloud — a safety net before a big sync or a reset. Your notes always stay on this device regardless.",
    },
    what_secret_code: {
      title: "What is the secret code?",
      text_1_0: "It's the code you set the first time you opened the app, and you'll need it to open any note you've locked.",
      text_2_0: "You can change it anytime from the basic settings.",
    },
    what_import_export: {
      title: "What are import and export?",
      text_1_0: "They let you save a copy of your data, or bring it back, right here on your device.",
      text_2_0: "When you export, a file is saved to the folder you choose.",
      text_3_0: "The file is always encrypted — you'll need the passphrase you set to import it again.",
    },
    how_export_note: {
      title: "How do I export a single note?",
      text_1_0: "Open a text note, tap the options menu and choose 'Export'.",
      text_2_0: "Then pick the format you want:",
      text_3_0: "• Plain text (.txt) — just the text, without formatting.",
      text_4_0: "• Markdown (.md) — keeps headings and basic formatting.",
      text_5_0: "• PDF — a tidy document, ready to share.",
      text_6_0: "The file is shared through your device, so you can save or send it wherever you like.",
    },
    what_wipe_data: {
      title: "What does wiping data do?",
      text_1_0: "It removes all your notes and categories from this device in one go.",
      text_2_0: "You'll be asked to confirm first, since this can't be undone.",
      text_3_0: "Once confirmed, everything is deleted permanently.",
    },
    what_note_creation: {
      title: "What does the note creation setting do?",
      text_1_0:
        "It decides what happens when you tap the [+] button on the Home screen. In Settings → Note creation you can choose:",
      text_2_0: "• Simple — [+] creates a text note; use the menu for the other types.",
      text_3_0: "• Smart — [+] always creates the type you picked as your favourite.",
      text_4_0: "• Adaptive — [+] creates the same type as the last note you worked on.",
      text_5_0: "• Quick-note bar — show or hide the bar for quick notes at the bottom of the Home screen.",
    },
    what_home_filters: {
      title: "How do the Home filters work?",
      text_1_0: "Tap the filter icon at the top of the Home screen to change how your notes are shown.",
      text_2_0: "• Order by — sort by creation date or last update, ascending or descending.",
      text_3_0:
        "• Search: type in the field at the top of the home. It looks in titles and inside every kind of note, in all categories, ignoring capitals and accents. Type more words to find the notes that have all of them. Protected notes are found by their title only.",
      text_4_0:
        "• Tags: write a word with # in front (#work) anywhere in a note. Type # in the search field to see your tags, and tap one to find its notes.",
    },
    what_language: {
      title: "How do I change the language?",
      text_1_0: "Open the basic settings and tap 'Language' to switch.",
      text_2_0:
        "You can follow your device's language automatically, or pick one of the seven available: English, Italian, Spanish, French, German, Chinese and Japanese.",
    },
    what_version_check: {
      title: "Does the app check for updates?",
      text_1_0: "Yes — when you open Fast Memo it quietly checks whether a newer version is available.",
      text_2_0:
        "When there's an update, a 'What's new?' screen shows what changed. You can also check anytime from the settings.",
      text_3_0:
        "In the desktop app, click 'Install' and the update downloads and installs by itself, then the app restarts. On the phone, small fixes can also arrive on their own and apply the next time you open the app.",
    },
    what_report_problem: {
      title: "How do I report a problem?",
      text_1_0: "Go to Settings → Report a problem.",
      text_2_0:
        "Pick a topic, describe what happened, and optionally attach a few screenshots and your device info to help us look into it.",
      text_3_0: "You can send one report per day.",
    },
    what_webhooks: {
      title: "What are webhooks?",
      text_1_0:
        "Webhooks are for power users: they let Fast Memo notify another service whenever something happens — a note created, updated or deleted, a category changed, data exported, and so on.",
      text_2_0: "Each action can call a web address of your choice. You set them up in Settings → Webhooks.",
      text_link: "Read the webhooks guide →",
    },
    what_platforms: {
      title: "Where can I use Fast Memo?",
      text_1_0: "Fast Memo works on both mobile and desktop (Windows, macOS and Linux), plus a web version.",
      text_2_0:
        "Connect each device to the same Google Firebase project or FastMemo Server and your notes stay in sync everywhere.",
    },
    what_mcp: {
      title: "Is there an MCP server?",
      text_1_0:
        "Only in the desktop app: it lets AI agents on this computer, such as Claude Code, Codex, Claude Desktop or Cursor, search, read and add notes.",
      text_2_0:
        "It is off until you turn it on in Settings → MCP. There you also find the text to copy to connect your agent, and a switch for each tool.",
      text_3_0: "Locked and hidden notes are out of an agent's reach: they are never found or read.",
      text_4_0: 'With "Keep running in the background", agents reach Fast Memo even with its window closed.',
      text_5_0: "What an agent reads is sent to the provider of the model it uses.",
    },
    what_desktop_shortcuts: {
      title: "Are there keyboard shortcuts on the computer?",
      text_1_0: "Yes, in the desktop app:",
      text_2_0: "• Ctrl/⌘+N — new note.",
      text_3_0: "• Ctrl/⌘+F — search your notes, or find text in an open text note.",
      text_4_0: "• Esc — go back; in a text field, the first Esc only leaves the field.",
      text_5_0: "• Ctrl/⌘+Enter — save the Quick note.",
      text_8_0:
        "Move through the notes with the arrow keys, open one with Enter, right-click a note for its menu, Ctrl/⌘ + click to select several. Ctrl/⌘ + P prints a text note, Ctrl/⌘ with + and - changes the zoom. You can paste and drop pictures into a text note.",
      text_6_0:
        "On a Mac the same commands are in the menu bar, together with the other note types and Export/Import Data. Closing the window keeps Fast Memo running: click its icon in the Dock to bring it back, or quit it with ⌘Q.",
      text_7_0: "On Windows and Linux, closing the window quits Fast Memo.",
    },
    what_ai_assistant: {
      title: "What is the AI Assistant?",
      text_1_0:
        "Fast Memo includes a self-hosted AI Assistant that runs entirely on your device. No data is sent to external servers.",
      text_2_0: "To set it up, go to Settings → AI Assistant, choose a model and download it.",
      text_3_0:
        "Once enabled, a sparkle button appears in the note editor. Depending on the note type, tap it to generate a title, summarize (the summary goes at the top of the note), fix grammar, make the text shorter, translate it into the language you choose, suggest checklist items or suggest a category.",
      text_4_0: "Some actions need a bigger model: Settings → AI Assistant shows what each model can do.",
      text_5_0: "It can also clean up your voice dictation, and here in Help it finds the right topic from your own words.",
      text_6_0: "The AI works offline and supports multiple languages.",
      text_link: "Read the AI Assistant guide →",
    },
  },
  report: {
    title: "Report a Problem",
    question: "What is the topic of the issue?",
    topic: {
      crash: "Crash",
      notes: "Notes",
      categories: "Categories",
      cloud: "Cloud",
      webhooks: "Webhooks",
      export_import: "Export/Import",
      translations: "Translations",
      suggestions: "Suggestions",
      other: "Other",
    },
    descriptionPlaceholder: "Please describe the issue in detail (required)",
    deviceInfoCheckbox: "Add information about the device",
    attachments: "Add Images",
    sendReport: "Send Report",

    sent_message_1: "Thank you for submitting the report.",
    sent_message_2: "Another report can be sent from:",

    attachments_limit: "Attachments limit:",
    loading: "Loading...",

    alwaysSent: "Always sent",
    deviceInfoText: "Brand, model, kind of cloud, app icon. Never the content of your notes.",
    seeWhatIsSent: "See what is sent",
    whatIsSent: "What is sent",
    shortDescription: "Add what you were doing and what you expected: a few words are hard to understand.",
    email: "Email (optional, so we can answer)",
    installCode: "This installation's code: {{code}}",

    sent: {
      appVersion: "App",
      os: "System",
      osVersion: "System version",
      appLanguage: "App language",
      installId: "Installation code",
      brand: "Brand",
      modelName: "Model",
      deviceType: "Type",
      cloud: "Cloud",
      appIcon: "App icon",
      topics: "Topic",
      descriptionLength: "Description (characters)",
      images: "Images",
      email: "Email",
    },

    messages: {
      email_invalid: {
        title: "Check the email",
        text: "The email address doesn't look right.",
      },
      fileNotFound: "The file could not be read.",
      invalidType: "Only images can be attached.",
      size: {
        title: "File Too Large!",
        text: "The images are too large together. Remove one.",
      },
      success: {
        title: "Success!",
        text: "The report has been successfully sent.",
      },
      error: {
        title: "Error!",
        text: "The report could not be sent.",
      },
      missing: {
        title: "Missing Data!",
        text: "Please fill in the topic and description of the issue.",
      },
    },
  },

  /* popup */
  popup: {
    delete_category: "Do you want to delete this Category?\nYou can MOVE notes to 'ALL' category",
    restore_single_note: "Do you want to restore this Note?",
    restore_notes: "Do you want to restore those Notes?",
    delete_notes: "Do you want to delete those Notes?",
    delete_note: "Do you want to delete this note?",
    delete_notes_perma: "Do you want to delete those Notes permanently?",
    restore_all_notes: "Do you want to restore ALL Notes?",
    delete_all_notes_perma: "Do you want to delete ALL Notes permanently?",
    select_one_option: "Please select one option",
    passphrase_wrong: "The passphrase you entered is wrong.",
    are_you_sure_wipe: "Are you sure you want to wipe your data?\nYou will lose all notes and categories created.",
    generic_success_description: "The operation was successful.",
  },

  // The macOS menu bar (Apple's own wording in each language).
  menu: {
    about: "About {{name}}",
    settings: "Settings…",
    services: "Services",
    hide: "Hide {{name}}",
    hide_others: "Hide Others",
    show_all: "Show All",
    quit: "Quit {{name}}",
    file: "File",
    new_note: "New Note",
    new_text: "New Text Note",
    new_todo: "New To-Do List",
    new_kanban: "New Kanban Board",
    new_code: "New Code Note",
    export_import: "Export/Import Data…",
    close_window: "Close Window",
    edit: "Edit",
    undo: "Undo",
    redo: "Redo",
    cut: "Cut",
    copy: "Copy",
    paste: "Paste",
    select_all: "Select All",
    find: "Find…",
    view: "View",
    zoom_in: "Zoom In",
    zoom_out: "Zoom Out",
    actual_size: "Actual Size",
    fullscreen: "Enter Full Screen",
    window: "Window",
    minimize: "Minimize",
    zoom: "Zoom",
    help: "Help",
    help_item: "{{name}} Help",
    tray_open: "Open Fast Memo",
    tray_quit: "Quit",
  },

  a11y: {
    whats_new: "What's new in this version",
    prev_month: "Previous month",
    next_month: "Next month",
    back: "Back",
    close: "Close",
    save: "Save",
    previous: "Previous",
    next: "Next",
    previous_match: "Previous match",
    next_match: "Next match",
    sync_device: "Sync this device",
    remove_device: "Remove device",
    remove_attachment: "Remove attachment",
    start_over: "Start over",
    delete_digit: "Delete digit",
    new_note: "New note",
    exit_selection: "Exit selection",
    note_types: "Choose note type",
    organize_categories: "Organize categories",
    delete_category: "Delete category",
    dictate: "Dictate",
    start_listening: "Start listening",
    stop_listening: "Stop listening",
    clear_search: "Clear search",
    tag_row: "Tag {{tag}}, notes: {{count}}",
    delete_item: "Delete item",
    change_column_color: "Change column color",
    move_column_left: "Move column left",
    move_column_right: "Move column right",
    reorder: "Reorder",
    move_up: "Move up",
    move_down: "Move down",
    search_in_note: "Search in note",
    add_item: "Add item",
    open_full_note: "Open as full note",
    save_note: "Save note",
    list_menu: "List options",
    more_options: "More options",
    sort_filter: "Sort and filter",
    hide_keyboard: "Hide keyboard",
    open_guide: "Open the guide",
    page: "Page {{page}}",
    item: "Item",
    image: {
      picture: "Image",
      small: "Small",
      medium: "Medium",
      large: "Large",
      full: "Full width",
      align_left: "Align left",
      align_center: "Align center",
      align_right: "Align right",
    },
  },

  /* generic */
  All: "All",
  delete_and_move: "Delete and Move",
  delete_with_notes: "Delete with Notes",
  ok: "Ok",
  confirm: "Confirm",
  cancel: "Cancel",
  delete: "Delete",
  restore: "Restore",
  warning: "Warning",
  error: "Error",
  import: "Import",
  export: "Export",
  retry: "Retry",
  wipe: "Wipe all",
  wipeWithCloud: "Wipe + Cloud",
  loading: "Loading...",

  developeroptions: {
    title: "Developer Options",
    warning: "These options may compromise Cloud Sync for specific notes or affect app performance.",
    unlimited_text_space: "Unlimited text space",
    unlimited_text_space_desc: "Current limit: 1 MB",
    unlimited_kanban_columns: "Unlimited Kanban columns",
    unlimited_kanban_columns_desc: "Current limit: 10 columns",
    unlimited_trash_time: "Unlimited trash time",
    unlimited_trash_time_desc: "Current limit: 30 days",
    change_app_icon: "Change app icon",
    change_app_icon_desc: "Seasonal icons for your home screen",
    ai_eval: "AI evaluation",
    ai_eval_desc: "Runs fixed texts on the selected model: times and answers",
  },

  appicon: {
    title: "App icon",
    default: "Default",
    halloween: "Halloween",
    christmas: "Christmas",
    easter: "Easter",
    summer: "Summer",
    close_title: "Change the icon",
    close_description: "To apply the new icon, Fast Memo closes. Open it again from your home screen.",
    close_confirm: "Change and close",
    failed: "The icon couldn't be changed.",
    unavailable: "Not available on this device",
  },

  aieval: {
    title: "AI evaluation",
    run: "Run all",
    stop: "Stop",
    share: "Share results",
    progress: "{{done}} / {{total}} done",
    load: "Model loaded in {{ms}} ms",
    no_model: "Download this model in AI Assistant first.",
    unavailable: "The on-device AI isn't available here.",
    failed: "The model didn't load.",
  },

  /* toast */
  disconnected: "You have been disconnected from Cloud",
  dataSynced: "Data synced",
  noInternetConnection: "No internet connection",
  devicesLimitReached: "Devices limit exceeded",
  noteLimitReached: "Note limit reached",
  developerModeActivated: "Developer mode activated!",
  developerModeAlready: "Developer mode is already active",
  developerModeTaps: "{{remaining}} tap(s) to enable developer mode",

  crash: {
    title: "Something went wrong",
    text: "Your saved notes are still on this device. Reopen the app; if it happens again, send us a report.",
    reopen: "Reopen Fast Memo",
    report: "Send a report",
    what: "What were you doing?",
    send: "Send",
    sending: "Sending…",
    sent: "Report sent",
    failed: "It couldn't be sent. Check the connection and try again.",
    code: "Code: {{code}}",
  },

  history: {
    current: "Current version",
    today: "Today",
    yesterday: "Yesterday",
    reason: {
      ai: "Before the AI assistant",
      agent: "Before an AI agent",
      sync: "Before sync",
      edit: "Before your edits",
      replace: 'Before "Replace all"',
      cleanup: "Before deleting completed items",
      restore: "Before a restore",
    },
    footer: "Versions kept: {{count}}. They stay on this device.",
    empty_title: "No earlier versions",
    empty_text: "Fast Memo keeps one before the AI, an agent, a sync or a big change rewrites this note.",
    restore: "Restore",
    close: "Close",
    restored: "Version restored",
  },

  launch: {
    dictation_off: "Voice recognition is off: turn it on in the settings",
  },
  widget: {
    new_list: "New list",
    dictate: "Dictate",
    set: "This note is now in the widget",
    removed: "Removed from the widget",
    new_note: "New note…",
    empty_title: "No note chosen",
    empty_text: 'Open a note and choose "Show in the widget"',
  },
  reminder: {
    channel: "Reminders",
    notification_body: "Reminder",
    notification_title: "Reminder",
    notification_private: "You have a reminder on a protected note",
    ask_sync_title: "A note has a reminder",
    ask_sync_text: "Notify on this phone?",
    not_now: "Not now",
    denied_title: "This phone won't notify",
    denied_text: "Notifications are off for Fast Memo. The reminder stays on the note and can ring on your other phones.",
    open_settings: "Open settings",
    exact_title: "Be on time",
    exact_text:
      'To ring at the exact time Fast Memo needs the "Alarms and reminders" access. Without it Android may deliver the alert late, up to an hour.',
    late_note: 'Without the "Alarms and reminders" access the alert can arrive late.',
    in_hour: "In an hour",
    tonight: "Tonight",
    tomorrow: "Tomorrow morning",
    monday: "Monday",
    choose: "Choose day and time…",
    hours_field: "Hours",
    minutes_field: "Minutes",
    set: "Set",
    remove: "Remove reminder",
    current: "Set for {{when}}",
    past: "Choose a time that hasn't passed",
    card: "Reminder: {{when}}",
    set_toast: "Reminder set",
    removed_toast: "Reminder removed",
    desktop_note: "The alert arrives on the phones that have this note.",
  },
  share: {
    nothing: "Fast Memo can keep text, links and pictures",
    saved: "What you shared is in a new note",
  },
  empty: {
    notes_title: "No notes yet",
    notes_text: "Tap + to write your first one, or use the quick note below.",
    notes_text_no_quick: "Tap + to write your first one.",
    category_title: "Nothing here yet",
    category_text: "Notes you create in this category show up here.",
    search_title: "No notes found",
    search_text: "Try other words.",
    trash_title: "The trash is empty",
    trash_text: "Deleted notes stay here for {{days}} days.",
    trash_text_unlimited: "Deleted notes stay here until you remove them.",
    categories_title: "No categories yet",
    categories_text: "Tap + to create the first one.",
    list_title: "No items yet",
    list_text: "Tap + to add the first one.",
    list_text_read_only: "This list has no items.",
  },

  empty_title: "(No title)",
};

export default en;
