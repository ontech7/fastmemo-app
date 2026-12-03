const es = {
  languageCode: "es",
  languageName: "Español",

  date: {
    mon: "Lun",
    tue: "Mar",
    wed: "Mié",
    thu: "Jue",
    fri: "Vie",
    sat: "Sáb",
    sun: "Dom",
  },
  changelog: {
    title: "¿Qué hay de nuevo?",
    updated_to: "Actualizada a la {{version}}",
    whats_new: "Novedades",
    new_in: "Novedades de la {{version}}",
    new_in_hint: "Gracias por usar Fast Memo",
    show_more: "Mostrar más",
    show_less: "Mostrar menos",
    more_count: "{{count}} más",
    previous: "Versiones anteriores",

    web: {
      description_2_2_1: `• 30 iconos nuevos para categorías del día a día: familia, comida, salud, viajes, mascotas, facturas y más, sugeridos mientras escribes el nombre.
• "Todo" siempre aparece primero en la barra de categorías, y en la página Organizar tiene su propio icono y un candado.
• Crear una categoría: el botón de confirmar ahora está arriba y ya no tapa los iconos.`,
      description_2_2_0: `• Editor renovado: títulos, citas, casillas, bloques de código, resaltador y Markdown, e imágenes pegadas o arrastradas.
• Enlaces entre notas: escribe [[ para enlazar otra nota y ábrela con un clic.
• Recordatorios: créalo desde una nota y sonará en tus teléfonos.
• Búsqueda única: encuentra una palabra en todas las notas y categorías, y abre la nota justo ahí.
• Historial: vuelve a una versión anterior de una nota.
• Teclado: flechas para recorrer las notas, Intro para abrirlas, Supr para enviarlas a la papelera.
• Clic derecho y selección: un menú en las notas, y selección con Ctrl/Cmd + clic y Mayús + clic.
• Imprimir y PDF: desde el diálogo del sistema, con texto real y no una imagen.
• Zoom de la ventana: con Ctrl/Cmd + y −, recordado al volver a abrirla.
• Arrastra para reordenar: tableros, listas y categorías, más fluido.
• Listas: Intro crea el siguiente elemento, y los completados se ocultan o se eliminan.
• Notas de código: buscar y reemplazar.
• Copias: duplica una nota desde su menú.
• Varias correcciones y mejoras.`,

      description_2_1_0: `• El asistente de IA también en el ordenador: corrige, acorta, traduce y resume, todo en tu dispositivo.
• Conecta agentes de IA como Claude o Cursor a tus notas mediante MCP: desactivado por defecto, y las notas bloqueadas u ocultas quedan fuera de su alcance.
• Una ventana que se siente como una app: barra de título oscura, sin menús ni atajos del navegador.
• Varias correcciones y mejoras.`,

      description_2_0_0: `• Sincroniza con tu propio FastMemo Server, en lugar de Firebase.
• Sincronización en tiempo real entre tus dispositivos.
• Atajos de teclado y, en Mac, una barra de menús.
• Haz clic en una imagen para cambiar su tamaño, girarla o guardarla.
• Una app más rápida y varias correcciones.`,

      description_1_2_0: `• Sincronización en la nube con cifrado de extremo a extremo: tus notas se protegen con tu propia clave.
• Nueva barra de "nota rápida" para escribir una nota al instante desde el inicio.
• Sección de Ayuda renovada con búsqueda inteligente con IA.
• Varias correcciones y mejoras.`,

      description_1_1_1: `• Agregadas las notas sin conexion: manten una nota solo en este dispositivo, sin sincronizarla en la nube.
• Reconocimiento de voz 2.0: dictado por voz mejorado con limpieza automatica mediante IA.
• El Asistente IA ahora puede sugerir una categoria a partir del titulo de la nota.
• Agregados deshacer/rehacer y tachado en el editor de texto.
• El desbloqueo en el escritorio ahora admite Touch ID y Windows Hello.
• Correcciones varias.`,

      description_1_0_0: `• Primera version estable de Fast Memo Desktop (fuera de BETA).
• Nuevo diseno moderno en toda la app, con la nueva fuente Geist, superficies glass y degradados.
• Rediseno del onboarding con nuevos pasos introductorios.
• Agregados ajustes de creacion de notas para personalizar los valores predeterminados.
• Agregado modo por pasos para las notas To-Do.
• Correcciones varias.`,

      description_0_3_0: `• Agregado nuevo tipo de nota: Codigo, con editor integrado, resaltado de sintaxis, pestanas multiples y deteccion automatica del lenguaje.
• Agregada funcion buscar y reemplazar en notas de texto.
• Agregada exportacion de notas.
• Correcciones varias.`,

      description_0_2_0: `• Posibilidad de mover columnas kanban.
• Animaciones mejoradas.
• Correcciones varias.`,

      description_0_1_1: `• Corregida la sincronización en la nube al iniciar la aplicación.
• Las notas ahora se ordenan correctamente después de cada sincronización.`,

      description_0_1_0: `• Lanzamiento inicial de Fast Memo Desktop (BETA) con todas las funciones móviles.`,
    },

    mobile: {
      description_4_1_0: `• Editor renovado: títulos, citas, casillas, bloques de código, resaltador y Markdown.
• Enlaces entre notas: escribe [[ para enlazar otra nota y ábrela con un toque.
• Recordatorios: un aviso a la hora que elijas, desde una nota.
• Búsqueda única: encuentra una palabra en todas las notas y categorías, y abre la nota justo ahí.
• Widgets: una nota nueva desde la pantalla de inicio, o una nota siempre a la vista.
• Historial: vuelve a una versión anterior de una nota.
• Comparte con Fast Memo: texto, enlaces y fotos de otras apps se convierten en una nota.
• Arrastra para reordenar: tableros, listas y categorías, más fluido.
• Listas: Intro crea el siguiente elemento, y los completados se ocultan o se eliminan.
• Notas de código: buscar y reemplazar.
• Fotos y copias: haz una foto dentro de una nota de texto, o duplica una nota.
• Atajos en el icono: nueva nota, nueva lista y dictado.
• Una app más rápida y varias correcciones.`,

      description_4_0_0: `• Sincroniza con tu propio FastMemo Server, en lugar de Firebase.
• Sincronización en tiempo real entre tus dispositivos.
• Asistente de IA con los nuevos modelos Qwen3.5: corrige, acorta, traduce y resume.
• Toca una imagen para cambiar su tamaño, girarla o compartirla.
• Una app más rápida y varias correcciones.`,

      description_3_2_0: `• Sincronización en la nube con cifrado de extremo a extremo: tus notas se protegen con tu propia clave.
• Nueva barra de "nota rápida" para escribir una nota al instante desde el inicio.
• Sección de Ayuda renovada con búsqueda inteligente con IA.
• Varias correcciones y mejoras.`,

      description_3_1_1: `• Agregadas las notas sin conexion: manten una nota solo en este dispositivo, sin sincronizarla en la nube.
• Reconocimiento de voz 2.0: dictado por voz mejorado con limpieza automatica mediante IA.
• El Asistente IA ahora puede sugerir una categoria a partir del titulo de la nota.
• Agregados deshacer/rehacer y tachado en el editor de texto.
• Correcciones varias.`,

      description_3_0_0: `• Nuevo diseno moderno en toda la app, con la nueva fuente Geist, superficies glass y degradados.
• Rediseno del onboarding con nuevos pasos introductorios.
• Agregados ajustes de creacion de notas para personalizar los valores predeterminados.
• Agregado modo por pasos para las notas To-Do.
• Icono de la app y pantalla de inicio renovados.
• Correcciones varias.`,

      description_2_9_1: `• Agregado nuevo tipo de nota: Codigo, con editor integrado, resaltado de sintaxis, pestanas multiples y deteccion automatica del lenguaje.
• Agregado modelo Qwen 2.5 7B con deteccion de RAM del dispositivo. Nuevas acciones AI para codigo: Explicar codigo y Agregar comentarios.
• Agregada funcion buscar y reemplazar en notas de texto.
• Agregada exportacion de notas.
• Correcciones varias.`,

      description_2_8_0: `• Asistente IA self-hosted (Qwen 2.5) con funciones inteligentes para notas. Configuralo en Ajustes -> Asistente IA.
• Posibilidad de mover columnas kanban.
• Animaciones mejoradas.
• Correcciones varias.`,

      description_2_7_1: `• Corregida la sincronización en la nube al iniciar la aplicación.
• Las notas ahora se ordenan correctamente después de cada sincronización.`,

      description_2_7_0: `• Corregido el arrastrar y soltar de Kanban en móvil, tablet y escritorio.
• Alineada la aplicación entre móvil y escritorio.
• Lanzamiento oficial de la aplicación de escritorio.`,

      description_2_6_2: `• Se agregó nota de tipo Kanban.
• Rediseño de la Home al presionar “+”.
• El tipo de nota ahora es una insignia en la parte superior.
• Varias correcciones.`,

      description_2_5_3: `• Varias correcciones.`,

      description_2_5_2: `• Se agregó la posibilidad de reordenar las notas por fecha de creación y fecha de actualización.
• Se agregó la posibilidad de cambiar el idioma directamente desde la configuración.
• Rediseño de las modales.
• Varias correcciones.`,

      description_2_4_2: `• Revisada y mejorada la estructura interna de la app para hacerla más rápida y estable.
• Se ha añadido el reconocimiento de voz para la transcripción de notas (texto y listas).
• Añadida la posibilidad de realizar búsquedas profundas (texto y listas).
• Varias correcciones.`,

      description_2_3_0: `• Añadido el idioma japonés.
• Actualizados los webhooks a la versión BETA 2.0.
• Correcciones varias.`,

      description_2_2_1: `• Se ha añadido la capacidad de ocultar notas.
• Se ha añadido la capacidad de informar un problema en Configuración → Comentarios y Asistencia.
• Correcciones varias.`,

      description_2_1_0: `• Se agregó número de letras de notas y tamaño máximo de nota.
• Se agregó un número de elementos en la nota de tareas pendientes.
• Límite máximo agregado para dispositivos en la nube (3).
• Correcciones varias.`,

      description_2_0_0: `• Se agregó Cloud Sync con Google Firebase.
• Añadida gestión de Webhooks (para usuarios expertos).
• Se agregaron opciones de alineación izquierda y central para notas de texto.
• Código secreto agregado para algunas opciones.
• Tamaño modificado de todos los elementos.
• Se cambió el diseño de la pantalla de código secreto.
• Cambió el estilo de la nota To-Do.
• Correcciones varias.`,

      description_1_4_0: `• Se agregó una nota de tipo To-Do.
• Correcciones varias.`,

      description_1_3_0: `• Se agregaron traducciones para italiano, español, francés, alemán y chino.
• Se agregaron nuevos íconos para categorías.
• Correcciones varias.`,

      description_1_2_1: `• Liberación en producción.
• Notas añadidas, notas temporales, categorías, etc.
• Código secreto añadido.
• Correcciones varias.`,
    },
  },
  intro: {
    step1: "Agrega tus notas con un clic.",
    step2: "Mejora tu texto usando la barra de herramientas inferior.",
    step3: "Crea una lista de tareas pendientes para administrar tus tareas.",
    step4: "Visualiza tus ideas con tableros Kanban.",
    step5: "Toma nota de tus snippets.",
    step6: "Crea tu propia categoría según tus necesidades.",
    step7: "Inserta un código secreto para ocultar tus notas.",
    step8: "Sincroniza tus notas entre tus dispositivos: en tu Firebase o en tu propio servidor.",
    title: "¿Qué es Fast Memo?",
    continue: "Continúa",
  },
  setupcode: {
    title: "Código Secreto",
    firstCode_1: "Crea un código secreto para ocultar tus notas.",
    firstCode_2: "Podrá cambiar a la huella digital desde la configuración.",
    repeatCode: "Repite tu código secreto.",
    savedCode: "¡Tu código secreto ha sido guardado!",
    error: "El código ingresado no coincide. Intentar otra vez.",
  },
  secretcode: {
    title: "Código Secreto",
    oldCode: "Pon tu antiguo código secreto.",
    newCode: "Ahora pon tu nuevo código secreto.",
    repeatCode: "Repite tu nuevo código secreto.",
    savedCode: "¡Tu nuevo código secreto ha sido guardado!",
    unlockCode: "Inserta tu código secreto",
    error: "El código que ingresaste no coincide. Intentar otra vez.",
  },
  tour: {
    step: "{{current}} de {{total}}",
    skip: "Omitir",
    got_it: "Entendido",
    create_title: "Tu primera nota",
    create_text: "Toca + para empezar a escribir. La flecha de al lado abre los otros tipos: Lista, Kanban y Código.",
    write_title: "Solo escribe",
    write_text: "Todo se guarda mientras escribes. Cuando termines, toca la flecha de arriba a la izquierda.",
    explore_title: "Un último consejo",
    explore_text:
      "Mantén pulsada una nota para seleccionarla: puedes marcarla como importante, bloquearla, ocultarla o eliminarla. Las categorías, la papelera y los ajustes están en la barra de la izquierda.",
  },
  home: {
    notes: "Notas",
    search: "Buscar algo...",
    search_in: "En {{category}}",
    search_elsewhere: "Otras categorías",
    tags_title: "Etiquetas en tus notas",
    quickNote: "Nota rápida…",
    selected_count: "{{count}} seleccionadas",

    filters: {
      orderBy: "Ordenar por:",
      createdAt: "Fecha de creación",
      updatedAt: "Fecha de actualización",
    },
  },
  note: {
    photo_denied: "Fast Memo no puede usar la cámara: permítela en los ajustes del sistema",
    photo_failed: "No se pudo abrir la cámara",
    not_found: "Nota no encontrada",
    format: {
      undo: "Deshacer",
      redo: "Rehacer",
      style: "Estilo de línea",
      bold: "Negrita",
      italic: "Cursiva",
      underline: "Subrayado",
      lists: "Listas",
      insert: "Insertar",
      more: "Más",
      normal: "Normal",
      h1: "Título 1",
      h2: "Título 2",
      quote: "Cita",
      code_block: "Bloque de código",
      bullets: "Lista con viñetas",
      numbers: "Lista numerada",
      checks: "Casillas de verificación",
      image: "Imagen",
      photo: "Foto",
      link: "Enlace",
      note_link: "Enlace a una nota",
      rule: "Línea",
      inline_code: "Código en línea",
      highlight: "Resaltado",
      strike: "Tachado",
      align_left: "Alinear a la izquierda",
      center: "Centrar",
      sub: "Subíndice",
      sup: "Superíndice",
    },
    link: {
      title: "Enlace",
      text: "Texto",
      address: "Dirección",
      invalid: "Solo se pueden enlazar direcciones web, direcciones de correo y números de teléfono.",
      open: "Abrir",
      edit: "Editar",
      remove: "Quitar enlace",
      search_notes: "Busca una nota…",
    },
    update_to_open: "Actualiza Fast Memo para abrir esta nota",
    duplicated: "Nota duplicada",
    duplicate_failed: "No se pudo duplicar la nota",
    title_placeholder: "Título",
    description_placeholder: "Escribe algo aquí...",
    characters: "caracteres",
    progress: "<hl>{{done}}</hl> de {{total}} completados",
    mode_free: "Lista",
    mode_steps: "Pasos",
    hide_done: "Ocultar completadas",
    show_done: "Mostrar completadas",
    delete_done: "Eliminar completadas",
    delete_done_title: "¿Eliminar los elementos completados?",
    delete_done_text: "Se eliminarán los elementos completados de esta lista.",
    hidden_done: "Completadas ocultas: {{count}}",
    emptied_to_trash: "La nota vacía se movió a la papelera",
    show: "Mostrar",
    ongoing: "En curso",
    created: "Creado: ",
    updated: "Modificado: ",
    type: {
      todo: "Lista",
      kanban: "Kanban",
      text: "Texto",
      code: "Código",
    },
    settings: {
      reminder: "Recordatorio",
      widget_show: "Mostrar en el widget",
      widget_remove: "Quitar del widget",
      open: "Abrir",
      move_to_trash: "Mover a la papelera",
      delete: "Borrar",
      important: "Importante",
      protect: "Proteger",
      readonly: "Solo lectura",
      hide: "Esconder",
      make_offline: "Hacer sin conexión",
      sync_to_cloud: "Sincronizar en la nube",
      made_offline: "La nota ahora está sin conexión",
      synced_as_duplicate: "Sincronizada en la nube como copia",
      duplicate: "Duplicar",
      history: "Historial",
      changecategory: "Cambiar categoría",
      share: "Compartir",
      export: "Exportar",
      export_description: "Elige el formato de exportación",
      export_print: "Imprimir o guardar como PDF",
      export_txt: "Texto plano (.txt)",
      info: "Información",
    },
    info: {
      title: "Información",
      type: "Tipo",
      category: "Categoría",
      created: "Creada",
      updated: "Actualizada",
      flags: "Indicadores",
      no_flags: "Ninguno",
      offline: "Sin conexión",
      close: "Cerrar",
    },
    find_replace: {
      search_placeholder: "Buscar...",
      replace_placeholder: "Reemplazar con...",
      replace_short: "Reemp.",
      replace_one: "Reemplazar",
      replace_all: "Todo",
    },
    image: {
      size: "Tamaño",
      size_s: "S",
      size_m: "M",
      size_l: "L",
      size_full: "Completa",
      align: "Alineación",
      view: "Ver",
      rotate: "Girar",
      share: "Compartir",
      save: "Guardar",
      delete: "Borrar",
      failed: "Esta imagen no se puede cambiar ni compartir",
      not_added: "No se ha podido añadir la imagen",
    },
  },
  kanban: {
    add_column: "Agregar columna",
    add_card: "Agregar tarjeta",
    column_name_placeholder: "Nombre de columna",
    delete_column: "Eliminar columna",
    move_to: "Mover a",
    no_columns: "No hay columnas.\nAgregue una para comenzar.",
    no_cards: "Sin tarjetas",
    columns_count: "columnas",
    cards_count: "tarjetas",
    delete_column_confirm: "¿Eliminar la columna «{{name}}» con todas sus tarjetas ({{count}})?",
    unnamed_column: "Sin nombre",
  },
  code: {
    add_tab: "Agregar pestaña",
    tab_title_placeholder: "Nombre del archivo",
    code_placeholder: "Escribe tu código aquí...",
    max_tabs_reached: "Maximo de 6 pestañas alcanzado",
    delete_tab: "Eliminar pestaña",
    delete_tab_confirm: "¿Seguro que quieres eliminar esta pestaña? No se puede deshacer.",
    language: "Lenguaje",
    plain_text: "texto sin formato",
  },
  changecategory: {
    title: "Cambiar Categoría",
  },
  cloudsync: {
    conflict_suffix: "(conflicto)",
    note_too_large: "«{{title}}» es demasiado grande para esta nube: ahora está sin conexión, solo en este dispositivo.",
    notes_too_large:
      "{{count}} notas son demasiado grandes para esta nube: ahora están sin conexión, solo en este dispositivo.",
    unreachable_server: "Servidor inaccesible",
    unreachable_firebase: "Firebase inaccesible",
    unreachable_pending: "{{count}} en espera",
    unreachable_body: "Tus cambios se quedan en este dispositivo y se envían solos en cuanto vuelva a estar accesible.",
    unreachable_pending_notes: "Notas pendientes de envío: {{count}}.",
    unreachable_last: "Última sincronización: {{time}}.",
    unreachable_vpn: "Si te conectas con una VPN (por ejemplo WireGuard), comprueba que esté activa.",
    reachable_server: "Servidor accesible",
    reachable_firebase: "Firebase accesible",
    unreachable_check_server: "Comprueba que tu FastMemo Server esté encendido.",
    unreachable_check_firebase: "Comprueba tu conexión y vuelve a intentarlo.",
    conflict_copies: "Editada en dos dispositivos antes de sincronizar: se guardaron ambas versiones (una como copia)",
    open_on: "Abierta en {{devices}}",
    note_deleted_elsewhere: "Esta nota se movió a la papelera. Editarla la recupera.",
    title: "Cloud Sync",
    syncing_1: "Sincronización en curso...",
    syncing_2: "Espera hasta que termine",
    enable: "Habilitar Cloud sync",
    save: "Guardar ajustes",
    edit: "Editar ajustes",
    resync: "Resincronizar datos",
    resync_confirm_title: "¿Resincronizar datos?",
    resync_confirm_desc:
      "Esto sube tus notas y categorías a la nube y descarga las que ya están guardadas allí, combinando ambas. ¿Quieres continuar?",
    deleteDevices: "Administrar dispositivos",
    handshakeFailed: "Error en el intento de conexión",
    handshakeFailedDesc: "No se pudo conectar al servidor de Firebase.",
    example: "p. ej.: {{value}}",
    provider: {
      title: "Sincronizar con",
      firebase: "Google Firebase",
      firebase_desc: "Tu propio proyecto de Firebase: gratis y rápido de configurar, alojado por Google.",
      server: "FastMemo Server",
      server_desc: "Tu propio servidor (PC, NAS, Raspberry Pi, VPS): tus notas no salen de tus manos.",
    },
    server: {
      url: "Dirección del servidor",
      key: "Clave de acceso",
      http_warning: "HTTP no está cifrado: sin problema con Tailscale o una VPN como WireGuard. Si no, mejor HTTPS.",
      http_blocked:
        "En el navegador, FastMemo solo se conecta a direcciones HTTPS. Para HTTP, usa la app de Android o de escritorio.",
      http_confirm_title: "¿Conectar por HTTP?",
      http_confirm_desc:
        "HTTP no está cifrado. Con Tailscale o una VPN como WireGuard no hay problema: el túnel ya cifra el tráfico. En una red abierta, quien vea el tráfico podría leer los títulos de tus notas y las credenciales de tu dispositivo; el contenido de tus notas sigue cifrado de extremo a extremo.",
      http_confirm_ok: "Usar HTTP",
      handshake_failed_desc:
        "No se pudo conectar con el servidor o la clave de acceso es incorrecta. Revisa la dirección (p. ej. https://notas.ejemplo.com), la clave y que el servidor esté encendido. Para un servidor sin HTTPS, escribe http:// delante de la dirección. La app web necesita una dirección HTTPS.",
    },
    vault: {
      setup_title: "Protege tus notas",
      setup_desc:
        "Vas a activar el cifrado de extremo a extremo para la sincronización en la nube. Elige una contraseña de cifrado: es la clave que mantiene tus notas privadas.",
      migrate_title: "Activar el cifrado",
      migrate_desc:
        "Estamos actualizando tu sincronización en la nube al cifrado de extremo a extremo. Elige una contraseña de cifrado: las notas que ya están en tu nube se volverán a cifrar con ella, y la introducirás una vez en cada dispositivo.",
      point_private:
        "Solo tú puedes leer tus notas: ni nosotros ni quien las almacena. Se cifran en tu dispositivo antes de subirse.",
      point_password: "Tus notas están protegidas por una contraseña de cifrado que eliges tú y que solo tú conoces.",
      point_devices: "Introducirás esta contraseña una vez en cada dispositivo que sincronices.",
      point_norecover:
        "No podemos restablecerla por ti. Si la olvidas, necesitarás la clave de recuperación que te mostramos a continuación, así que guárdala en un lugar seguro.",
      unlock_title: "Desbloquea tus notas",
      unlock_desc: "Introduce tu contraseña de cifrado para leer y sincronizar tus notas en este dispositivo.",
      unlock_action: "Desbloquear",
      recover_title: "Recupera tu acceso",
      recover_desc: "¿Perdiste tu contraseña? Introduce tu clave de recuperación y elige una nueva contraseña de cifrado.",
      recovery_title: "Clave de recuperación",
      recovery_desc:
        "Anótala y guárdala en un lugar seguro. Es la única forma de volver a acceder a tus notas si alguna vez olvidas tu contraseña, y no volveremos a mostrarla.",
      recovery_saved: "Ya la he guardado",
      change_title: "Cambiar contraseña",
      change_desc:
        "Introduce tu contraseña actual y elige una nueva. Tus notas siguen cifradas y no se modifican, y los dispositivos ya desbloqueados siguen funcionando: solo cambia la contraseña. A partir de ahora, cualquier dispositivo nuevo necesitará la nueva contraseña para desbloquearse.",
      change_action: "Cambiar contraseña",
      change_success: "Contraseña de cifrado cambiada",
      changePassphrase: "Cambiar contraseña",
      reset_title: "Restablecer el cifrado",
      reset_desc:
        "Úsalo solo si has perdido tanto tu contraseña como tu clave de recuperación. Elimina las notas cifradas de la nube y empieza de cero. Las notas de este dispositivo se conservan y se vuelven a subir con una nueva contraseña.",
      reset_action: "Restablecer el cifrado",
      resetVault: "Restablecer el cifrado",
      passphrase_placeholder: "Contraseña de cifrado",
      passphrase_confirm_placeholder: "Confirmar contraseña",
      current_passphrase_placeholder: "Contraseña actual",
      new_passphrase_placeholder: "Nueva contraseña",
      recovery_key_placeholder: "Clave de recuperación",
      passphrase_too_short: "Usa al menos 8 caracteres",
      passphrase_mismatch: "Las contraseñas no coinciden",
      wrong_passphrase: "Contraseña incorrecta, inténtalo de nuevo",
      wrong_recovery_key: "Esa clave de recuperación no es válida",
      forgot_passphrase: "Olvidé la contraseña",
      continue: "Continuar",
      creating: "Configurando el cifrado…",
      migrating: "Cifrando tus notas…",
      unlocking: "Desbloqueando…",
      saving: "Guardando…",
      finishing: "Terminando…",
      uploading: "Cifrando y subiendo tus notas…",
      resetting: "Restableciendo…",
      error_generic: "Algo salió mal. Inténtalo de nuevo.",
      verify_failed: "No se pudo comprobar el estado del cifrado. Revisa tu conexión e inténtalo de nuevo.",
      locked_prompt: "Tus notas están bloqueadas: desbloquéalas en los ajustes de la nube para sincronizar.",
      setup_prompt:
        "Configura el cifrado de extremo a extremo en los ajustes de la nube para proteger y sincronizar tus notas.",
      setup_action: "Activar el cifrado",
      setup_cta_hint:
        "Tus notas aún no están cifradas. Activa el cifrado de extremo a extremo para protegerlas: solo lleva un momento.",
      locked_cta_title: "La sincronización está en pausa",
      locked_cta_hint:
        "Tus notas están cifradas y bloqueadas en este dispositivo, por lo que la sincronización en la nube está en espera. Introduce tu contraseña de cifrado para desbloquearlas y reanudar la sincronización.",
      enable_hint:
        "La sincronización en la nube está cifrada de extremo a extremo: solo tú puedes leer tus notas, ni nosotros ni quien las almacena.",
      prompt_title: "Sincronización en pausa",
      prompt_desc:
        "Tus notas aún no se están sincronizando. Termina de configurar el cifrado en los ajustes de la nube para volver a activar la sincronización.",
      prompt_close: "Cerrar",
      prompt_go: "Ir a Cloud Sync",
      backup_hint:
        "Consejo: exporta una copia de seguridad cifrada de tus notas antes de continuar. Es opcional, pero es una alternativa segura por si algo sale mal.",
      backup_action: "Copia de seguridad rápida",
    },
  },
  synceddevices: {
    title: "Dispositivos conectados",
    lastSync: "Última sinc.: ",
    error_fetching: "No se pudieron cargar los dispositivos",
    error_body: "Algo salió mal al leerlos. Vuelve a intentarlo en un momento.",
    offline_body: "Tus dispositivos aparecerán aquí cuando vuelvas a estar en línea.",
    upToDate: "Actualizado",
    pending: "{{count}} pendientes",
    mostRecent: "Más reciente",
    count: "({{count}}/{{limit}}) dispositivos",
    remove_title: "¿Quitar este dispositivo?",
    remove_description:
      "{{name}} se desconectará de la sincronización. Sus notas se quedan en ese dispositivo, pero no se sincronizarán hasta que lo vuelvas a conectar.",
    remove_confirm: "Quitar",
  },
  createcategory: {
    title_create: "Crear Categoría",
    title_update: "Actualizar Categoría",
    name_title: "Nombre",
    name_placeholder: "Escribe aquí el nombre de la categoría...",
    icon_title: "Icono",
    suggested_title: "Sugeridos",
    notes_num: "Nota: ",
  },
  organizecategory: {
    title: "Organizar",
  },
  trashednotes: {
    title: "Notas Desechadas",
    countdown: "Eliminar en: {{days}} días, {{hours}} horas e {{minutes}} minutos",
    settings: {
      delete_all: "Eliminar todos",
      restore_all: "Restaura todos",
      delete_selected: "Eliminar seleccionada",
      restore_selected: "Restaurar seleccionada",
    },
  },
  webhooks: {
    title: "Webhooks",
    addTextNote: "Agregar nota de texto",
    addTodoNote: "Agregar Nota Todo",
    addKanbanNote: "Agregar Nota Kanban",
    addCodeNote: "Agregar Nota de Codigo",
    updateNote: "Actualizar nota",
    temporaryDeleteNote: "Nota de borrado temporal",
    deleteNote: "Borrar nota",
    restoreNote: "Restaurar nota",
    createCategory: "Crear Categoría",
    deleteCategory: "Borrar Categoría",
    updateCategory: "Actualizar Categoría",
    exportData: "Exportar datos",
    exporData: "Exportar datos",
    importData: "Importar datos",
    wipeData: "Borrar datos",
  },
  mcp: {
    title: "Servidor MCP",
    enable_label: "Permitir que los agentes de IA usen Fast Memo",
    enable_line: "Los agentes de IA de este equipo, como Claude Code, pueden buscar, leer y añadir notas.",
    provider_warning: "Lo que lee un agente se envía al proveedor del modelo que utiliza.",
    tools_section: "Herramientas",
    tools: {
      fastmemo_create_note: "Crear notas",
      fastmemo_list_categories: "Listar categorías",
      fastmemo_search_notes: "Buscar notas",
      fastmemo_read_note: "Leer notas",
      fastmemo_set_note_flags: "Cambiar los indicadores de una nota",
      fastmemo_help: "Leer la ayuda",
      fastmemo_check_update: "Buscar actualizaciones",
      fastmemo_edit_note: "Editar notas",
      fastmemo_trash_note: "Mover notas a la papelera",
    },
    tool_lines: {
      fastmemo_create_note: "Añade una nota de texto, de tareas, kanban o de código.",
      fastmemo_list_categories: "Muestra los nombres de tus categorías.",
      fastmemo_search_notes: "Encuentra notas por título o contenido. Las notas bloqueadas y ocultas nunca aparecen.",
      fastmemo_read_note: "Lee el contenido de una nota. Las notas bloqueadas y ocultas no se pueden leer.",
      fastmemo_set_note_flags: "Marca una nota como importante, de solo lectura o bloqueada.",
      fastmemo_help: "Lee los temas de la ayuda de Fast Memo.",
      fastmemo_check_update: "Indica si existe una versión más reciente. No instala nada.",
      fastmemo_trash_note: "Mueve una nota a la papelera temporal, de donde puedes restaurarla.",
    },
    edit_note_line: "Si está desactivado, un agente solo puede editar las notas que creó en la misma sesión.",
    background_label: "Seguir en segundo plano",
    background_line:
      "Activado: al cerrar la ventana, Fast Memo sigue en ejecución con un icono en la bandeja. Desactivado: al cerrar se sale de la app, y los agentes solo la alcanzan con la ventana abierta.",
    connect_section: "Conectar un agente",
    connect_intro: "Añade Fast Memo a tu agente con el texto de abajo. Funciona con MCP activado.",
    client_claude_code: "Claude Code",
    client_codex: "Codex",
    client_json: "Claude Desktop y Cursor",
    json_files:
      "Guarda este JSON en claude_desktop_config.json para Claude Desktop (Ajustes, Desarrollador, Editar configuración), o en ~/.cursor/mcp.json para Cursor. Si el archivo ya tiene otros servidores, añade solo la entrada fastmemo dentro de mcpServers.",
    copy: "Copiar",
    copied: "Copiado",
    copy_failed: "No se pudo copiar. Selecciona el texto y cópialo a mano.",
    copy_label: "Copiar el texto para {{client}}",
    moved_warning:
      "Fast Memo no está en la carpeta Aplicaciones. Si lo mueves, la conexión deja de funcionar: ponlo en Aplicaciones y vuelve a copiar el texto.",
    save_failed: "No se pudo aplicar el cambio: {{error}}",
    load_failed: "No se pudieron leer los ajustes: {{error}}",
  },
  generalsettings: {
    zoom_value: "Zoom: {{percent}}%",
    title: "Ajustes",
    basic: "Básico",
    cloudsync: "Cloud Sync",
    temporary_trash_lifespan: "Duración temporal de la basura",
    days: "días",
    change_secret_code: "Cambia tu código secreto",
    enable_fingerprint: "Habilitar huella digital",
    fingerprint_reason: "Desbloquea tus notas",
    advanced: "Avanzado",
    show_hidden: "Mostrar notas ocultas",
    export_import_data: "Exportar/Importar datos",
    export_import_popup_title: "Frase de contraseña secreta",
    export_import_placeholder_input: "Introduce el código secreto...",
    export_popup_description:
      "Escribe tu contraseña secreta aquí. Recuerda guardarlo, de lo contrario no podrás recuperar tus notas.",
    import_popup_description: "Escribe aquí tu contraseña secreta para importar tus notas.",
    webhooks: "Webhooks",
    mcp: "MCP",
    voice_recognition: "Reconocimiento de voz",
    ai_assistant: "Asistente IA",
    note_creation: "Creación de nota",
    wipe_data: "Borrar información",
    developer_options: "Opciones de desarrollador",
    about: "Acerca de",
    about_the_app: "Acerca de la aplicación",
    about_the_developer: "Sobre el desarrollador",
    check_updates: "Revisa actualizaciones",
    checking_updates: "Comprobando...",
    update_available: "Actualización disponible",
    update_confirm: "¿Quieres instalarlo ahora?",
    update_installing: "Descargando la actualización: la app se reiniciará al instalarla.",
    update_install: "Instalar",
    update_downloading: "Descargando la v{{version}}",
    update_download_hint: "Puedes seguir usando la app: el instalador se abre al terminar la descarga.",
    update_hide: "Ocultar",
    update_check_failed: "No se pudo comprobar si hay actualizaciones: inténtalo más tarde.",
    update_not_allowed: "Sin ese permiso Fast Memo no puede instalar la actualización.",
    update_download_failed: "No se pudo descargar la actualización: inténtalo más tarde.",
    update_not_verified:
      "El archivo descargado no es una actualización de Fast Memo firmada como esta app: no se ha instalado.",
    update_size: "Descarga: {{size}} MB",
    no_updates: "Estás usando la última versión.",
    feedback_and_help: "Comentarios y Ayuda",
    help: "Ayuda",
    changelog: "Registro de cambios",
    report: "Informar de un problema",
    suggest: "Recomendar a un amigo",
  },
  info: {
    title: "Información",
    fastmemo: "Fast Memo",
    app: "App",
    version: "Versión",
    libraries: "Bibliotecas",
  },
  note_creation: {
    title: "Creación de nota",
    mode_section: "Modo",
    default_type_section: "Tipo de nota predeterminado",
    quick_note_section: "Nota rápida",
    quick_note_label: "Barra de nota rápida",
    quick_note_description:
      "Muestra una barra en la parte inferior del inicio para escribir y guardar una nota de texto al vuelo, sin abrir el editor completo. Toca, escribe y envía.",
    mode: {
      simple: "Simple",
      simple_description: "Tocar crea una nota de texto. Usa el menú para otros tipos.",
      smart: "Smart",
      smart_description: "Tocar siempre crea el tipo que elijas abajo.",
      adaptive: "Adaptativa",
      adaptive_description: "Tocar crea el mismo tipo que tu última nota.",
    },
  },
  aboutdeveloper: {
    title: "Acerca de mí",
    role: "Senior Software Engineer",
    information: "Información",
    developer: "Desarrollador",
    website: "Sitio web",
    openLink: "Abrir enlace",
  },
  ai: {
    title: "Asistente IA",
    model: "Modelo",
    status: "Estado",
    settings: "Configuración",
    enabled: "Activado",
    downloaded: "Descargado",
    not_downloaded: "No descargado",
    downloading: "Descargando...",
    download_model: "Descargar modelo",
    download_notification: "Modelo de IA para FastMemo",
    download_waiting: "Esperando la red...",
    download_failed: "La descarga falló: inténtalo de nuevo.",
    download_no_space: "No hay espacio suficiente para el modelo: libera un poco e inténtalo de nuevo.",
    download_background:
      "Puedes salir de esta pantalla o apagarla: la descarga continúa, con el progreso en las notificaciones.",
    download_background_desktop:
      "Puedes salir de esta página: la descarga continúa. Si cierras la aplicación, pulsa de nuevo Descargar modelo: se reanuda donde se quedó.",
    cancel: "Cancelar",
    delete_model: "Eliminar modelo",
    info: "El asistente de IA funciona completamente en tu dispositivo. No se envían datos a servidores externos. El modelo se descarga una vez (desde ~530 MB) y se guarda en el dispositivo.",
    model_light: "Rápido, calidad básica. 3GB+ RAM requeridos.",
    model_powerful: "Buen equilibrio entre velocidad y calidad. 4GB+ RAM requeridos.",
    model_advanced: "Máxima calidad. 6GB+ RAM requeridos.",
    model_unavailable: "RAM insuficiente en este dispositivo",
    recommended: "Recomendado",
    old_models_title: "Modelos de IA antiguos: {{size}}",
    old_models_desc:
      "FastMemo ahora usa los modelos Qwen3.5: más rápidos y más listos. Los archivos antiguos ya no se usan: bórralos ahora, o descarga un modelo nuevo y se irán solos.",
    old_models_delete: "Borrar modelos antiguos",
    old_models_confirm: "¿Borrar los modelos de IA antiguos ({{size}})? FastMemo ya no los usa.",
    old_models_deleted: "Modelos antiguos borrados: {{size}} liberados",
    capabilities_title: "¿Qué puedo hacer?",
    cap: {
      generate_title: "Generar un título a partir del contenido",
      summarize: "Resumir una nota de texto en pocas frases",
      fix_grammar: "Corregir ortografía y gramática",
      shorten: "Hacer un texto más corto y conciso",
      translate: "Traducir una nota al idioma que elijas",
      suggest_items: "Sugerir nuevos elementos para una lista",
      suggest_category: "Sugerir la mejor categoría para una nota",
      voice_cleanup: "Limpiar el texto dictado con puntuación",
    },
    unavailable_web: "El Asistente IA solo está disponible en dispositivos móviles.",
    native_rebuild_needed: "El Asistente IA requiere una reconstrucción nativa.\nEjecuta: npx expo run:android",
    unavailable_computer: "La IA no está disponible en este equipo.",
    voice_only: "Solo voz",
    voice_only_hint: "Interactúa con el asistente usando solo tu voz",
    listening: "Escuchando...",
    tap_to_speak: "Toca el micrófono para hablar",
    sending_soon: "Enviando...",
    placeholder: "¿Qué te gustaría hacer?",
    processing: "Pensando...",
    feedback: {
      note_created: 'Nota "{{title}}" creada',
      property_toggled: "{{count}} nota(s) actualizada(s)",
      note_deleted: "{{count}} nota(s) movida(s) a la papelera",
      category_changed: "{{count}} nota(s) movida(s)",
      done: "Hecho",
      note_renamed: 'Nota renombrada a "{{title}}"',
      items_added: "{{count}} elemento(s) agregado(s)",
      category_created: 'Categoría "{{name}}" creada',
      note_restored: "{{count}} nota(s) restaurada(s)",
      category_switched: 'Cambiado a "{{name}}"',
      no_notes_found: "No se encontraron notas",
      category_not_found: "Categoría no encontrada",
      not_todo_note: "Esa nota no es una lista",
      category_exists: "La categoría ya existe",
      setting_changed: "Configuración actualizada",
      help_message:
        'Puedo crear notas, listas y tableros, eliminar, renombrar, convertir y fusionar notas, y más.\nPrueba: "Haz una lista de compras con leche y pan"\nVe todas las funciones en Ajustes > Asistente IA.',
      not_understood: "Solo puedo ayudar con las notas",
      error: "Algo salió mal, intenta de nuevo",
      voice_unavailable: "Voz no disponible",
    },
    editor: {
      generate_title: "Generar título",
      summarize: "Resumir",
      suggest_items: "Sugerir elementos",
      suggest_category: "Sugerir categoría",
      fix_grammar: "Corregir gramática",
      shorten: "Acortar",
      translate: "Traducir",
      translate_to: "Traducir a",
      app_language: "Idioma de la app",
      min_model: "Mínimo",
      before: "Antes",
      after: "Después",
      apply: "Aplicar",
      content_changed: "La nota cambió mientras la IA trabajaba: vuelve a ejecutarla.",
      no_content: "Escribe algo primero",
      no_category_match: "No se encontró una categoría",
      category_unchanged: "La nota ya está en «{{name}}»",
      category_unsure: "La IA duda entre estas dos: elige tú.",
      no_improvement: "La IA no pudo mejorar este texto: no se ha cambiado.",
      too_long: "El texto es demasiado largo para la IA: prueba con una parte más corta.",
      note_too_long: "Nota demasiado larga para este modelo",
      progress: "Parte {{current}} de {{total}}",
      summary_label: "Resumen",
      summary_on_top: "Se añade al principio de la nota; debajo, la nota queda como está.",
      summary_replaces: "Se añade al principio de la nota, en lugar del resumen anterior.",
      error: "No se pudo generar, intenta de nuevo",
    },
  },
  voicerecognition: {
    title: "Reconocimiento de voz",
    enabled: "Activado",
    interimResults: "Transcripción en tiempo real",
    continuous: "Parada manual",
    silence: "Parar tras una pausa",
    silence_hint: "Cuánto silencio termina el dictado",
    silence_value: "{{count}} s",
    not_available: "El reconocimiento de voz no está disponible en este dispositivo",
    language: "Idioma",
    language_default: "Predeterminado (sistema)",
    dictation: {
      listening: "Escuchando…",
      paused: "En pausa",
      hint: 'Habla ahora. Di "coma", "punto", "interrogación" o "nueva línea" para puntuar.',
      insert: "Insertar",
      cancel: "Cancelar",
      ai_cleanup: "Mejorar con IA",
      processing: "Procesando…",
    },
  },
  help: {
    title: "Ayuda",
    search_placeholder: "¿Cómo podemos ayudarte?",
    no_results: "Sin resultados. Prueba con otra palabra.",
    search_placeholders: [
      "Busca o describe lo que necesitas…",
      "¿Cómo creo una nota?",
      "¿Para qué sirve la barra de herramientas?",
      "¿Cómo funciona la sincronización en la nube?",
      "¿Cómo recupero una nota eliminada?",
    ],
    ai_thinking: "Buscando con IA…",
    ai_results: "Resultados de IA · toca para borrar",
    ai_invite_title: "¿No encuentras lo que buscas?",
    ai_invite_subtitle: "Descríbelo con tus palabras y deja que el asistente de IA encuentre el tema adecuado.",
    cat_notes: "Notas",
    cat_editor: "Editor y formato",
    cat_categories: "Categorías",
    cat_trash: "Papelera",
    cat_cloud: "Sincronización en la nube y cifrado",
    cat_data: "Seguridad y datos",
    cat_settings: "Ajustes",
    cat_more: "Más e información",
    cat_ai: "Asistente de IA",
    how_to_create_note: {
      title: "¿Cómo creo una nota?",
      text_1_0: "Toca el botón",
      text_1_1: "en la esquina inferior derecha de la pantalla de inicio.",
      text_2_0: "Se abre una nueva página donde puedes añadir un título y escribir tu nota.",
      text_3_0: "Para guardarla, basta con volver a la pantalla de inicio.",
    },
    how_to_create_todo_note: {
      title: "¿Cómo creo una lista de tareas?",
      text_1_0: "Toca el botón",
      text_1_1: "junto a [+], en la esquina inferior derecha de la pantalla de inicio, y elige 'Lista'.",
      text_2_0: "Se abre una nueva página donde puedes añadir un título y los elementos de tu lista de tareas.",
      text_3_0: "Arrastra los seis puntos a la derecha de un elemento para moverlo hacia arriba o hacia abajo.",
      text_4_0: "Toca la cruz a la derecha para eliminar un elemento.",
      text_5_0: "Los botones de la parte inferior te permiten:",
      text_6_0: "• Añadir: agregar un nuevo elemento a la lista.",
      text_7_0:
        "• Cambiar modo: alterna entre Lista (una lista de tareas clásica) y Pasos (una lista numerada y secuencial que completas en orden).",
      text_8_0: "• Eliminar todo: quitar todos los elementos de la lista.",
      text_9_0: "Para guardarla, basta con volver a la pantalla de inicio.",
    },
    how_to_create_kanban_note: {
      title: "¿Cómo creo un tablero Kanban?",
      text_1_0: "Toca el botón",
      text_1_1: "junto a [+], en la esquina inferior derecha de la pantalla de inicio, y elige 'Kanban'.",
      text_2_0: "Se abre un tablero con una columna lista para usar.",
      text_3_0: "• Añadir una columna: toca 'Añadir columna' a la derecha (hasta 10).",
      text_4_0: "• Renombrar una columna: edita el texto en su encabezado.",
      text_5_0: "• Cambiar el color de una columna: toca el cuadrado de color en su encabezado.",
      text_6_0: "• Añadir una tarjeta: toca 'Añadir tarjeta' en la parte inferior de una columna.",
      text_7_0: "• Mover una tarjeta: mantenla presionada y arrástrala a otra columna.",
      text_8_0: "• Eliminar una tarjeta: toca el icono de la papelera en la tarjeta.",
      text_9_0: "• Eliminar una columna: toca el icono de la papelera en su encabezado.",
      text_10_0: "Para guardar el tablero, basta con volver a la pantalla de inicio.",
    },
    how_to_create_code_note: {
      title: "¿Cómo creo una nota de código?",
      text_1_0: "Toca el botón",
      text_1_1: "junto a [+], en la esquina inferior derecha de la pantalla de inicio, y elige 'Código'.",
      text_2_0: "Obtienes un editor de código real con resaltado de sintaxis.",
      text_3_0:
        "• Pestañas: mantén varios fragmentos en una sola nota; añádelos, renómbralos, elimínalos o arrástralos para reordenarlos (hasta 6).",
      text_4_0: "• Lenguaje: toca la barra de lenguaje para elegir uno, o deja que se detecte automáticamente.",
      text_6_0: "Para guardarla, basta con volver a la pantalla de inicio.",
    },
    what_quick_note: {
      title: "¿Qué es la barra de nota rápida?",
      text_1_0: "Es el campo 'Nota rápida…' en la parte inferior de la pantalla de inicio. Tócalo, escribe y luego toca",
      text_1_1: "para guardar al momento una nota de texto, sin abrir el editor.",
      text_2_0: "La nota va a la categoría que estás viendo y su título sale de sus primeras palabras.",
      text_3_0: "Para añadir formato o imágenes, toca en su lugar",
      text_3_1: "y lo que escribiste se abre en el editor completo.",
      text_4_0: "En el ordenador, Ctrl/⌘+Intro guarda la nota e Intro empieza una línea nueva.",
      text_5_0: "Puedes desactivar la barra en Ajustes → Creación de nota.",
    },
    how_to_edit_note: {
      title: "¿Cómo edito una nota?",
      text_1_0: "Solo toca la nota en la pantalla de inicio para abrirla y hacer tus cambios.",
    },
    how_to_delete_note: {
      title: "¿Cómo elimino una nota?",
      text_1_0: "Mientras ves una nota, toca",
      text_1_1: "en la esquina superior derecha.",
      text_2_0: "Se abre un menú; 'Eliminar' es la primera opción.",
    },
    how_to_select_notes: {
      title: "¿Cómo selecciono varias notas a la vez?",
      text_1_0: "Mantén presionada cualquier nota para empezar a seleccionar.",
      text_2_0:
        "Esto activa el modo de selección, donde puedes actuar sobre varias notas a la vez: eliminarlas, o marcarlas como importantes, de solo lectura o bloqueadas.",
    },
    what_are_hidden_notes: {
      title: "¿Cómo funcionan las notas ocultas?",
      text_1_0: "Abre el menú de opciones de una nota y toca 'Ocultar' para que no aparezca en la pantalla de inicio.",
      text_2_0:
        "Para volver a ver las notas ocultas, activa 'Mostrar notas ocultas' en los ajustes avanzados; necesitarás tu código secreto para hacerlo.",
    },
    what_toolbar_below: {
      title: "¿Qué es la barra de herramientas de abajo?",
      text_1_0: "Te permite dar formato y enriquecer tu texto. Esto es lo que hacen los botones:",
      text_2_0: "• Deshacer / Rehacer: retrocede o avanza por tus últimos cambios.",
      text_3_0: "• Imagen: inserta una imagen desde tu galería.",
      text_heading: "• Encabezado: convierte la línea actual en un encabezado.",
      text_4_0: "• Negrita: pon en negrita el texto seleccionado.",
      text_5_0: "• Cursiva: pon en cursiva el texto seleccionado.",
      text_6_0: "• Tachado: tacha el texto seleccionado.",
      text_7_0: "• Subrayado: subraya el texto seleccionado.",
      text_align: "• Alinear a la izquierda / al centro: alinea el párrafo a la izquierda o al centro.",
      text_8_0: "• Subíndice: baja el texto ligeramente por debajo de la línea.",
      text_9_0: "• Superíndice: sube el texto ligeramente por encima de la línea.",
      text_10_0: "• Lista de viñetas: inicia una lista con viñetas.",
      text_11_0: "• Lista numerada: inicia una lista numerada.",
      text_12_0: "• Código: envuelve el texto en un bloque de código con formato.",
    },
    what_text_notes: {
      title: "Notas de texto",
      text_1_0:
        "La barra tiene estilos de línea (Normal, títulos, cita), listas con casillas, un menú para insertar imágenes, enlaces, enlaces a otras notas y líneas, y en ··· bloques de código, código en línea, resaltado y más. Normal quita todos los estilos.",
      text_2_0: "También puedes escribir en Markdown: consulta Markdown más abajo.",
    },
    what_markdown: {
      title: "Markdown",
      text_1_0:
        "Al principio de una línea: # título, ## subtítulo, - o * viñetas, 1. lista numerada, [] casilla, > cita, y luego un espacio; --- e Intro dibujan una línea.",
      text_2_0:
        "En el texto: **negrita**, *cursiva* o _cursiva_, __subrayado__, ~~tachado~~, ==resaltado==, `código`. El estilo se aplica al escribir los signos de cierre; Deshacer devuelve los signos.",
      text_3_0:
        "Una dirección que empieza por http:// o https:// se convierte en enlace al escribir un espacio o pulsar Intro.",
      text_4_0:
        "Si pegas Markdown, sus títulos, listas, casillas, citas, líneas, bloques de código entre ``` y enlaces [texto](dirección) pasan a ser líneas de la nota. Un solo Deshacer lo quita todo.",
    },
    what_note_links: {
      title: "Enlazar una nota",
      text_1_0: "Escribe [[ en una nota de texto y elige una nota. Al tocar el enlace, se abre.",
    },
    what_lists: {
      title: "Listas",
      text_1_0: "Intro añade el siguiente elemento. El botón de abajo a la izquierda oculta o elimina los completados.",
    },
    what_history: {
      title: "Historial",
      text_1_0: "Desde el menú de una nota puedes ver y restaurar sus versiones anteriores.",
      text_2_0:
        "Fast Memo guarda una antes de que la IA, un agente, una sincronización o un cambio importante reescriban la nota. Se quedan en este dispositivo.",
    },
    what_reminders: {
      title: "Recordatorios",
      text_1_0:
        "Desde el menú de una nota, elige un día y una hora. El aviso llega a los teléfonos que tienen la nota; uno puesto en otro dispositivo llega a un teléfono la próxima vez que se abre Fast Memo en él.",
    },
    what_from_outside: {
      title: "Desde fuera de la app",
      text_1_0:
        "Mantén pulsado el icono de Fast Memo para Nueva nota, Nueva lista y Dictar una nota; añade sus widgets a la pantalla de inicio; comparte texto, enlaces e imágenes con Fast Memo desde otras apps.",
    },
    what_find_replace: {
      title: "¿Cómo busco y reemplazo texto?",
      text_1_0: "Mientras editas una nota de texto o de código, toca el icono de búsqueda en la esquina superior derecha.",
      text_2_0: "Escribe lo que buscas: las flechas saltan entre las coincidencias y muestran cuántas hay.",
      text_3_0: "Activa 'Reemplazar' para cambiar la coincidencia actual, o reemplaza todas las coincidencias a la vez.",
    },
    what_voice_dictation: {
      title: "¿Cómo dicto una nota?",
      text_1_0: "En una nota de texto o una lista de tareas, toca el botón del micrófono y habla.",
      text_2_0: 'Di "coma", "punto", "interrogación" o "nueva línea" para puntuar.',
      text_3_0:
        "Toca 'Insertar' para añadir el texto donde está el cursor. En una lista de tareas, cada línea se convierte en un elemento.",
      text_4_0:
        "Con el Asistente de IA configurado, 'Mejorar con IA' pule el texto (puntuación, mayúsculas, muletillas) antes de insertarlo; en una lista de tareas, en cambio, convierte lo que dijiste en elementos.",
      text_5_0: "Puedes cambiar el idioma o desactivar el dictado en Ajustes → Reconocimiento de voz.",
    },
    what_are_settings_note: {
      title: "¿Cuáles son las opciones de una nota?",
      text_1_0: "Abre una nota y toca el menú ⋮ en la esquina superior derecha. Desde ahí puedes:",
      text_2_0: "• Eliminar: mueve la nota a la papelera.",
      text_3_0: "• Importante: marca la nota para que destaque arriba.",
      text_4_0: "• Proteger: bloquea la nota tras tu código secreto o huella digital.",
      text_5_0: "• Solo lectura: evita que la nota se edite por accidente.",
      text_6_0: "• Ocultar: mantén la nota fuera de la pantalla de inicio hasta que decidas mostrar las notas ocultas.",
      text_7_0:
        "• Hacer sin conexión: mantén la nota solo en este dispositivo, sin sincronizarla nunca con la nube. Con 'Sincronizar en la nube' se sube de nuevo como una nota nueva, con \"(2)\" al final del título.",
      text_8_0: "• Cambiar categoría: mueve la nota a otra categoría.",
      text_9_0: "• Exportar (notas de texto): guarda la nota como archivo .txt, Markdown o PDF.",
      text_10_0: "• Información: consulta el tipo, la categoría y las fechas de la nota.",
    },
    how_create_category: {
      title: "¿Cómo creo una categoría?",
      text_1_0: "En la pantalla de inicio, toca",
      text_1_1: "en la esquina superior izquierda.",
      text_2_0: "Esto abre la página 'Organizar'. Allí, toca",
      text_2_1: "en la esquina inferior derecha.",
      text_3_0: "En la página 'Crear categoría', dale un nombre y elige un icono que no esté ya en uso.",
      text_4_0: "Cuando termines, toca",
      text_4_1: "en la esquina inferior derecha para guardarla.",
    },
    how_edit_category: {
      title: "¿Cómo edito una categoría?",
      text_1_0: "En la pantalla de inicio, toca",
      text_1_1: "en la esquina superior izquierda.",
      text_2_0:
        "En la página 'Organizar', toca la categoría que quieras cambiar; se abre su página de edición, donde puedes renombrarla o elegir un nuevo icono.",
    },
    how_organize_categories: {
      title: "¿Cómo reordeno mis categorías?",
      text_1_0: "En la pantalla de inicio, toca",
      text_1_1: "en la esquina superior izquierda.",
      text_2_0: "Arrastra una categoría por su asa hasta su nuevo lugar: el orden se guarda al instante.",
    },
    how_delete_category: {
      title: "¿Cómo elimino una categoría?",
      text_1_0: "En la pantalla de inicio, mantén presionada una categoría para entrar en el modo de selección.",
      text_2_0: "Luego toca",
      text_2_1: "y elige si quieres eliminar la categoría junto con sus notas, o conservar las notas moviéndolas a 'Todas'.",
    },
    what_are_trashed_notes: {
      title: "¿Qué es la papelera?",
      text_1_0: "Cuando eliminas una nota no desaparece de inmediato: primero va a la papelera.",
      text_2_0:
        "Las notas permanecen ahí 30 días y luego se eliminan definitivamente. En los ajustes básicos puedes conservarlas 3, 7, 15 o 30 días.",
    },
    how_restore_trashed_notes: {
      title: "¿Cómo restauro notas eliminadas?",
      text_1_0: "Abre la página 'Papelera' y toca una nota; se te preguntará si quieres restaurarla.",
      text_2_0: "Para restaurar varias a la vez, mantén presionada una nota, selecciona las que quieras y luego toca",
      text_2_1: "en la esquina superior derecha.",
      text_3_0: "En el menú que aparece, elige 'Restaurar'.",
      text_4_0: "Para recuperarlo todo a la vez, toca",
      text_4_1: "en la esquina superior derecha.",
      text_5_0: "En el menú que aparece, elige 'Restaurar todo'.",
    },
    how_restore_delete_notes: {
      title: "¿Cómo elimino notas de la papelera de forma permanente?",
      text_1_0:
        "Abre la página 'Papelera', mantén presionada una nota para entrar en el modo de selección y luego elige las que quieras quitar.",
      text_2_0: "Toca",
      text_2_1: "en la esquina superior derecha.",
      text_3_0: "En el menú que aparece, elige 'Eliminar'.",
      text_4_0: "Para vaciar toda la papelera a la vez, toca",
      text_4_1: "en la esquina superior derecha.",
      text_5_0: "En el menú que aparece, elige 'Eliminar todo'.",
    },
    what_cloud_sync: {
      title: "¿Qué es la sincronización en la nube?",
      text_1_0:
        "Puedes sincronizar tus notas entre dispositivos conectando tu propio proyecto de Google Firebase o tu propio FastMemo Server (en un PC, NAS, Raspberry Pi o VPS) y activando la sincronización. No hay un servidor central de Fast Memo: tus datos viven solo donde tú elijas.",
      text_2_0:
        "Tus notas se cifran de extremo a extremo en tu dispositivo antes de subirse, así nadie más que tú puede leerlas.",
      text_link: "Lee la guía paso a paso para configurar Google Firebase →",
      text_link_server: "Lee la guía para configurar tu propio FastMemo Server →",
    },
    what_conflict_copy: {
      title: '¿Por qué hay una nota con "(conflicto)"?',
      text_1_0:
        "Si la misma nota se modifica en dos dispositivos antes de sincronizarse, Fast Memo conserva las dos versiones en lugar de elegir una, así no pierdes nada de lo que escribiste.",
      text_2_0:
        'Una de ellas se convierte en una copia con "(conflicto)" al final del título: compáralas, quédate con lo que necesites y elimina la otra.',
    },
    what_encryption: {
      title: "¿Cómo se cifran mis notas?",
      text_1_0:
        "La sincronización en la nube usa cifrado de extremo a extremo. La primera vez que la configuras eliges una contraseña de cifrado, y tu dispositivo deriva de ella la clave que protege tus notas.",
      text_2_0:
        "La clave nunca sale de tu dispositivo y nunca se guarda en la nube, así que ni siquiera alguien con acceso a tu Firebase o a tu servidor puede leer el contenido de tus notas sin tu contraseña.",
      text_3_0:
        "Se cifra el contenido de las notas; los títulos y las fechas permanecen legibles para que la app pueda ordenarlas y sincronizarlas.",
    },
    how_unlock_device: {
      title: "¿Por qué tengo que desbloquear en cada dispositivo?",
      text_1_0:
        "Cada dispositivo desbloquea el cifrado una vez introduciendo tu contraseña. Después, la clave se almacena de forma segura en el dispositivo (Keychain / Keystore), así no tienes que volver a introducirla en cada inicio.",
      text_2_0:
        "Si un dispositivo permanece bloqueado, la sincronización se pausa en él hasta que lo desbloquees, evitando que tus notas se guarden de forma ilegible.",
    },
    forgot_password: {
      title: "Olvidé mi contraseña de cifrado",
      text_1_0:
        "Cuando configuras el cifrado se te muestra una clave de recuperación una sola vez. Guárdala en un lugar seguro.",
      text_2_0:
        "En la pantalla de desbloqueo elige 'Olvidé la contraseña', introduce tu clave de recuperación y establece una nueva contraseña. No se pierde ninguna nota.",
      text_3_0:
        "Si pierdes tanto la contraseña como la clave de recuperación, nadie puede descifrar tus notas en la nube: ese es el sentido del cifrado de extremo a extremo.",
    },
    reset_encryption: {
      title: "¿Qué hace restablecer el cifrado?",
      text_1_0:
        "Restablecer es el último recurso, para cuando se han perdido tanto la contraseña como la clave de recuperación.",
      text_2_0:
        "Crea una configuración de cifrado nueva a partir de las notas que hay actualmente en este dispositivo y reemplaza la copia de la nube. Las notas antiguas de la nube que ya no se pueden descifrar se eliminan.",
      text_3_0:
        "Tus notas locales se conservan y se vuelven a subir, así que este dispositivo no pierde nada, pero tus otros dispositivos tendrán que desbloquear de nuevo con la nueva contraseña.",
    },
    quick_backup: {
      title: "¿Qué es la copia de seguridad rápida?",
      text_1_0:
        "En las pantallas de configuración, desbloqueo y restablecimiento del cifrado encontrarás un botón opcional de 'Copia de seguridad rápida'.",
      text_2_0:
        "Exporta un archivo de tus notas protegido con una frase de contraseña directamente desde este dispositivo, independiente de la nube: una red de seguridad antes de una sincronización importante o un restablecimiento. Tus notas siempre permanecen en este dispositivo de todos modos.",
    },
    what_secret_code: {
      title: "¿Qué es el código secreto?",
      text_1_0:
        "Es el código que estableciste la primera vez que abriste la app, y lo necesitarás para abrir cualquier nota que hayas bloqueado.",
      text_2_0: "Puedes cambiarlo en cualquier momento desde los ajustes básicos.",
    },
    what_import_export: {
      title: "¿Qué son importar y exportar?",
      text_1_0: "Te permiten guardar una copia de tus datos, o recuperarla, aquí mismo en tu dispositivo.",
      text_2_0: "Cuando exportas, se guarda un archivo en la carpeta que elijas.",
      text_3_0:
        "El archivo siempre está cifrado: necesitarás la frase de contraseña que estableciste para volver a importarlo.",
    },
    how_export_note: {
      title: "¿Cómo exporto una sola nota?",
      text_1_0: "Abre una nota de texto, toca el menú de opciones y elige 'Exportar'.",
      text_2_0: "Luego elige el formato que quieras:",
      text_3_0: "• Texto sin formato (.txt): solo el texto, sin formato.",
      text_4_0: "• Markdown (.md): conserva los encabezados y el formato básico.",
      text_5_0: "• PDF: un documento ordenado, listo para compartir.",
      text_6_0: "El archivo se comparte a través de tu dispositivo, así que puedes guardarlo o enviarlo donde quieras.",
    },
    what_wipe_data: {
      title: "¿Qué hace borrar los datos?",
      text_1_0: "Elimina todas tus notas y categorías de este dispositivo de una sola vez.",
      text_2_0: "Primero se te pedirá confirmar, ya que esto no se puede deshacer.",
      text_3_0: "Una vez confirmado, todo se elimina de forma permanente.",
    },
    what_note_creation: {
      title: "¿Qué hace el ajuste de creación de notas?",
      text_1_0:
        "Decide qué ocurre cuando tocas el botón [+] en la pantalla de inicio. En Ajustes → Creación de nota puedes elegir:",
      text_2_0: "• Simple: [+] crea una nota de texto; usa el menú para los demás tipos.",
      text_3_0: "• Inteligente: [+] siempre crea el tipo que elegiste como favorito.",
      text_4_0: "• Adaptativo: [+] crea el mismo tipo que la última nota en la que trabajaste.",
      text_5_0:
        "• Barra de nota rápida: muestra u oculta la barra de notas rápidas en la parte inferior de la pantalla de inicio.",
    },
    what_home_filters: {
      title: "¿Cómo funcionan los filtros de la pantalla de inicio?",
      text_1_0:
        "Toca el icono de filtro en la parte superior de la pantalla de inicio para cambiar cómo se muestran tus notas.",
      text_2_0: "• Ordenar por: ordena por fecha de creación o última actualización, de forma ascendente o descendente.",
      text_3_0:
        "• Búsqueda: escribe en el campo de arriba de la pantalla de inicio. Busca en los títulos y dentro de cada tipo de nota, en todas las categorías, sin tener en cuenta mayúsculas ni acentos. Escribe varias palabras para encontrar las notas que las contienen todas. Las notas protegidas solo se encuentran por su título.",
      text_4_0:
        "• Etiquetas: escribe una palabra con # delante (#trabajo) en cualquier parte de una nota. Escribe # en el campo de búsqueda para ver tus etiquetas, y toca una para encontrar sus notas.",
    },
    what_language: {
      title: "¿Cómo cambio el idioma?",
      text_1_0: "Abre los ajustes básicos y toca 'Idioma' para cambiarlo.",
      text_2_0:
        "Puedes seguir automáticamente el idioma de tu dispositivo, o elegir uno de los siete disponibles: inglés, italiano, español, francés, alemán, chino y japonés.",
    },
    what_version_check: {
      title: "¿La app busca actualizaciones?",
      text_1_0: "Sí: cuando abres Fast Memo comprueba discretamente si hay una versión más reciente disponible.",
      text_2_0:
        "Cuando hay una actualización, una pantalla '¿Qué hay de nuevo?' muestra lo que cambió. También puedes comprobarlo en cualquier momento desde los ajustes.",
      text_3_0:
        "En la app de escritorio, haz clic en 'Instalar': la actualización se descarga e instala sola y luego la app se reinicia. En el teléfono, las pequeñas correcciones también pueden llegar solas y se aplican la próxima vez que abras la app.",
    },
    what_report_problem: {
      title: "¿Cómo informo de un problema?",
      text_1_0: "Ve a Ajustes → Informar de un problema.",
      text_2_0:
        "Elige un tema, describe lo que pasó y, opcionalmente, adjunta algunas capturas de pantalla y la información de tu dispositivo para ayudarnos a investigarlo.",
      text_3_0: "Puedes enviar un informe al día.",
    },
    what_webhooks: {
      title: "¿Qué son los webhooks?",
      text_1_0:
        "Los webhooks son para usuarios avanzados: permiten que Fast Memo notifique a otro servicio cada vez que ocurre algo: una nota creada, actualizada o eliminada, una categoría cambiada, datos exportados, etc.",
      text_2_0: "Cada acción puede llamar a una dirección web de tu elección. Los configuras en Ajustes → Webhooks.",
      text_link: "Lee la guía de webhooks →",
    },
    what_platforms: {
      title: "¿Dónde puedo usar Fast Memo?",
      text_1_0: "Fast Memo funciona tanto en móvil como en escritorio (Windows, macOS y Linux), además de una versión web.",
      text_2_0:
        "Conecta cada dispositivo al mismo proyecto de Google Firebase o al mismo FastMemo Server y tus notas se mantienen sincronizadas en todas partes.",
    },
    what_mcp: {
      title: "¿Hay un servidor MCP?",
      text_1_0:
        "Solo en la app de escritorio: permite que los agentes de IA de este ordenador, como Claude Code, Codex, Claude Desktop o Cursor, busquen, lean y añadan notas.",
      text_2_0:
        "Está desactivado hasta que lo actives en Ajustes → MCP. Allí también encontrarás el texto que copiar para conectar tu agente y un interruptor para cada herramienta.",
      text_3_0: "Las notas bloqueadas y ocultas quedan fuera del alcance de los agentes: nunca se encuentran ni se leen.",
      text_4_0: "Con «Seguir en segundo plano», los agentes llegan a Fast Memo incluso con la ventana cerrada.",
      text_5_0: "Lo que lee un agente se envía al proveedor del modelo que utiliza.",
    },
    what_desktop_shortcuts: {
      title: "¿Hay atajos de teclado en el ordenador?",
      text_1_0: "Sí, en la app de escritorio:",
      text_2_0: "• Ctrl/⌘+N: nueva nota.",
      text_3_0: "• Ctrl/⌘+F: busca en tus notas o encuentra texto en una nota de texto abierta.",
      text_4_0: "• Esc: vuelve atrás; en un campo de texto, el primer Esc solo sale del campo.",
      text_5_0: "• Ctrl/⌘+Intro: guarda la nota rápida.",
      text_8_0:
        "Recorre las notas con las flechas, abre una con Intro, haz clic derecho en una nota para ver su menú, Ctrl/⌘ + clic para seleccionar varias. Ctrl/⌘ + P imprime una nota de texto, Ctrl/⌘ con + y - cambia el zoom. Puedes pegar y arrastrar imágenes a una nota de texto.",
      text_6_0:
        "En un Mac, los mismos comandos están en la barra de menús, junto con los demás tipos de nota y Exportar/Importar datos. Cerrar la ventana deja Fast Memo abierto: haz clic en su icono del Dock para recuperarlo, o sal con ⌘Q.",
      text_7_0: "En Windows y Linux, cerrar la ventana cierra Fast Memo.",
    },
    what_ai_assistant: {
      title: "¿Qué es el Asistente de IA?",
      text_1_0:
        "Fast Memo incluye un Asistente de IA autoalojado que se ejecuta enteramente en tu dispositivo. No se envía ningún dato a servidores externos.",
      text_2_0: "Para configurarlo, ve a Ajustes → Asistente IA, elige un modelo y descárgalo.",
      text_3_0:
        "Una vez activado, aparece un botón con un destello en el editor de notas. Según el tipo de nota, tócalo para generar un título, resumir (el resumen va al principio de la nota), corregir la gramática, acortar el texto, traducirlo al idioma que elijas, sugerir elementos de lista o sugerir una categoría.",
      text_4_0:
        "Algunas acciones necesitan un modelo más grande: en Ajustes → Asistente IA ves lo que puede hacer cada modelo.",
      text_5_0:
        "También puede mejorar tu dictado por voz y, aquí en la Ayuda, encontrar el tema adecuado a partir de tus propias palabras.",
      text_6_0: "La IA funciona sin conexión y admite varios idiomas.",
      text_link: "Lee la guía del Asistente de IA →",
    },
  },
  report: {
    title: "Informar un Problema",
    question: "¿Cuál es el tema del problema?",
    topic: {
      crash: "Crash",
      notes: "Notas",
      categories: "Categorías",
      cloud: "Nube",
      webhooks: "Webhooks",
      export_import: "Exportar/Importar",
      translations: "Traducciones",
      suggestions: "Sugerencias",
      other: "Otro",
    },
    descriptionPlaceholder: "Describe el problema en detalle (obligatorio)",
    deviceInfoCheckbox: "Añadir la información del dispositivo",
    attachments: "Añadir imágenes",
    sendReport: "Enviar Reporte",

    sent_message_1: "Gracias por enviar el informe.",
    sent_message_2: "Podrás enviar otro a partir de:",

    attachments_limit: "Límite de adjuntos:",
    loading: "Cargando...",

    alwaysSent: "Siempre enviados",
    deviceInfoText: "Marca, modelo, tipo de nube, icono de la app. Nunca el contenido de tus notas.",
    seeWhatIsSent: "Ver qué se envía",
    whatIsSent: "Qué se envía",
    shortDescription: "Añade qué estabas haciendo y qué esperabas: con pocas palabras es difícil entenderlo.",
    email: "Email (opcional, para responderte)",
    installCode: "Código de esta instalación: {{code}}",

    sent: {
      appVersion: "App",
      os: "Sistema",
      osVersion: "Versión del sistema",
      appLanguage: "Idioma de la app",
      installId: "Código de instalación",
      brand: "Marca",
      modelName: "Modelo",
      deviceType: "Tipo",
      cloud: "Nube",
      appIcon: "Icono de la app",
      topics: "Tema",
      descriptionLength: "Descripción (caracteres)",
      images: "Imágenes",
      email: "Email",
    },

    messages: {
      email_invalid: {
        title: "Revisa el email",
        text: "La dirección de email no parece correcta.",
      },
      fileNotFound: "No se pudo leer el archivo.",
      invalidType: "Solo se pueden adjuntar imágenes.",
      size: {
        title: "¡Archivo demasiado grande!",
        text: "Las imágenes juntas son demasiado grandes. Quita una.",
      },
      success: {
        title: "¡Éxito!",
        text: "El reporte ha sido enviado exitosamente.",
      },
      error: {
        title: "¡Error!",
        text: "No se pudo enviar el reporte.",
      },
      missing: {
        title: "¡Datos Faltantes!",
        text: "Completa el tema y la descripción del problema.",
      },
    },
  },

  /* popup */
  popup: {
    delete_category: "¿Quieres eliminar esta categoría?\nPuedes MOVER notas a la categoría 'TODAS'",
    restore_single_note: "¿Quieres restaurar este Note?",
    restore_notes: "¿Quieres restaurar esas Notas?",
    delete_notes: "¿Quieres eliminar esas Notas?",
    delete_note: "¿Quieres eliminar esta nota?",
    delete_notes_perma: "¿Quieres eliminar esas notas de forma permanente?",
    restore_all_notes: "¿Quieres restaurar TODAS las notas?",
    delete_all_notes_perma: "¿Quieres eliminar TODAS las notas de forma permanente?",
    select_one_option: "Selecciona una opción",
    passphrase_wrong: "La contraseña que ingresaste es incorrecta.",
    are_you_sure_wipe: "¿Estás seguro de que quieres borrar tus datos?\nPerderás todas las notas y categorías creadas.",
    generic_success_description: "La operación fue exitosa.",
  },

  // The macOS menu bar (Apple's own wording in each language).
  menu: {
    about: "Acerca de {{name}}",
    settings: "Ajustes…",
    services: "Servicios",
    hide: "Ocultar {{name}}",
    hide_others: "Ocultar otros",
    show_all: "Mostrar todo",
    quit: "Salir de {{name}}",
    file: "Archivo",
    new_note: "Nueva nota",
    new_text: "Nueva nota de texto",
    new_todo: "Nueva lista",
    new_kanban: "Nuevo tablero Kanban",
    new_code: "Nueva nota de código",
    export_import: "Exportar/Importar datos…",
    close_window: "Cerrar ventana",
    edit: "Edición",
    undo: "Deshacer",
    redo: "Rehacer",
    cut: "Cortar",
    copy: "Copiar",
    paste: "Pegar",
    select_all: "Seleccionar todo",
    find: "Buscar…",
    view: "Visualización",
    zoom_in: "Ampliar",
    zoom_out: "Reducir",
    actual_size: "Tamaño real",
    fullscreen: "Usar pantalla completa",
    window: "Ventana",
    minimize: "Minimizar",
    zoom: "Zoom",
    help: "Ayuda",
    help_item: "Ayuda de {{name}}",
    tray_open: "Abrir Fast Memo",
    tray_quit: "Salir",
  },

  a11y: {
    whats_new: "Novedades de esta versión",
    prev_month: "Mes anterior",
    next_month: "Mes siguiente",
    back: "Atrás",
    close: "Cerrar",
    save: "Guardar",
    previous: "Anterior",
    next: "Siguiente",
    previous_match: "Coincidencia anterior",
    next_match: "Coincidencia siguiente",
    sync_device: "Sincronizar este dispositivo",
    remove_device: "Eliminar dispositivo",
    remove_attachment: "Quitar adjunto",
    start_over: "Empezar de nuevo",
    delete_digit: "Borrar dígito",
    new_note: "Nueva nota",
    exit_selection: "Salir de la selección",
    note_types: "Elegir tipo de nota",
    organize_categories: "Organizar categorías",
    delete_category: "Eliminar categoría",
    dictate: "Dictar",
    start_listening: "Empezar a escuchar",
    stop_listening: "Dejar de escuchar",
    clear_search: "Borrar búsqueda",
    tag_row: "Etiqueta {{tag}}, notas: {{count}}",
    delete_item: "Eliminar elemento",
    change_column_color: "Cambiar color de la columna",
    move_column_left: "Mover columna a la izquierda",
    move_column_right: "Mover columna a la derecha",
    reorder: "Reordenar",
    move_up: "Mover arriba",
    move_down: "Mover abajo",
    search_in_note: "Buscar en la nota",
    add_item: "Añadir elemento",
    open_full_note: "Abrir como nota completa",
    save_note: "Guardar nota",
    list_menu: "Opciones de la lista",
    more_options: "Más opciones",
    sort_filter: "Ordenar y filtrar",
    hide_keyboard: "Ocultar teclado",
    open_guide: "Abrir la guía",
    page: "Página {{page}}",
    item: "Elemento",
    image: {
      picture: "Imagen",
      small: "Pequeña",
      medium: "Mediana",
      large: "Grande",
      full: "Ancho completo",
      align_left: "Alinear a la izquierda",
      align_center: "Centrar",
      align_right: "Alinear a la derecha",
    },
  },

  /* generic */
  All: "Todo",
  delete_and_move: "Eliminar y Mover",
  delete_with_notes: "Eliminar con Notas",
  ok: "Ok",
  confirm: "Confirma",
  cancel: "Cancelar",
  delete: "Borrar",
  restore: "Restaurar",
  warning: "Advertencia",
  error: "Error",
  import: "Importar",
  export: "Exportar",
  retry: "Rever",
  wipe: "Borrar todo",
  wipeWithCloud: "Borrar + Cloud",
  loading: "Cargando...",

  developeroptions: {
    title: "Opciones de desarrollador",
    warning:
      "Estas opciones pueden comprometer la sincronización en la nube de notas específicas o afectar el rendimiento de la app.",
    unlimited_text_space: "Espacio de texto ilimitado",
    unlimited_text_space_desc: "Límite actual: 1 MB",
    unlimited_kanban_columns: "Columnas Kanban ilimitadas",
    unlimited_kanban_columns_desc: "Límite actual: 10 columnas",
    unlimited_trash_time: "Tiempo de papelera ilimitado",
    unlimited_trash_time_desc: "Límite actual: 30 días",
    change_app_icon: "Cambiar icono de la app",
    change_app_icon_desc: "Iconos de temporada para la pantalla de inicio",
    ai_eval: "Evaluación de IA",
    ai_eval_desc: "Ejecuta textos fijos en el modelo seleccionado: tiempos y respuestas",
  },

  appicon: {
    title: "Icono de la app",
    default: "Predeterminado",
    halloween: "Halloween",
    christmas: "Navidad",
    easter: "Pascua",
    summer: "Verano",
    close_title: "Cambiar icono",
    close_description: "Para aplicar el nuevo icono, Fast Memo se cierra. Vuelve a abrirla desde la pantalla de inicio.",
    close_confirm: "Cambiar y cerrar",
    failed: "No se pudo cambiar el icono.",
    unavailable: "No disponible en este dispositivo",
  },

  aieval: {
    title: "Evaluación de IA",
    run: "Ejecutar todo",
    stop: "Detener",
    share: "Compartir resultados",
    progress: "{{done}} / {{total}} completados",
    load: "Modelo cargado en {{ms}} ms",
    no_model: "Primero descarga este modelo en Asistente IA.",
    unavailable: "La IA en el dispositivo no está disponible aquí.",
    failed: "El modelo no se cargó.",
  },

  /* toast */
  disconnected: "Te han desconectado de la nube",
  dataSynced: "Datos sincronizados",
  noInternetConnection: "Sin conexión a Internet",
  devicesLimitReached: "Límite de dispositivos excedido",
  noteLimitReached: "Límite de notas alcanzado",
  developerModeActivated: "Modo desarrollador activado!",
  developerModeAlready: "El modo desarrollador ya está activo",
  developerModeTaps: "{{remaining}} toque(s) para activar el modo desarrollador",

  crash: {
    title: "Algo salió mal",
    text: "Tus notas guardadas siguen en el dispositivo. Vuelve a abrir la app; si vuelve a ocurrir, envíanos un informe.",
    reopen: "Volver a abrir Fast Memo",
    report: "Enviar un informe",
    what: "¿Qué estabas haciendo?",
    send: "Enviar",
    sending: "Enviando…",
    sent: "Informe enviado",
    failed: "No se pudo enviar. Comprueba la conexión e inténtalo de nuevo.",
    code: "Código: {{code}}",
  },

  history: {
    current: "Versión actual",
    today: "Hoy",
    yesterday: "Ayer",
    reason: {
      ai: "Antes del asistente de IA",
      agent: "Antes de un agente de IA",
      sync: "Antes de la sincronización",
      edit: "Antes de tus cambios",
      replace: "Antes de «Reemplazar todo»",
      cleanup: "Antes de eliminar las completadas",
      restore: "Antes de una restauración",
    },
    footer: "Versiones guardadas: {{count}}. Se quedan en este dispositivo.",
    empty_title: "No hay versiones anteriores",
    empty_text:
      "Fast Memo guarda una antes de que la IA, un agente, una sincronización o un cambio importante reescriban esta nota.",
    restore: "Restaurar",
    close: "Cerrar",
    restored: "Versión restaurada",
  },

  launch: {
    dictation_off: "El reconocimiento de voz está desactivado: actívalo en los ajustes",
  },
  widget: {
    new_list: "Nueva lista",
    dictate: "Dictar",
    set: "Esta nota ya está en el widget",
    removed: "Quitada del widget",
    new_note: "Nueva nota…",
    empty_title: "Ninguna nota elegida",
    empty_text: "Abre una nota y elige «Mostrar en el widget»",
  },
  reminder: {
    channel: "Recordatorios",
    notification_body: "Recordatorio",
    notification_title: "Recordatorio",
    notification_private: "Tienes un recordatorio en una nota protegida",
    ask_sync_title: "Una nota tiene un recordatorio",
    ask_sync_text: "¿Avisar también en este teléfono?",
    not_now: "Ahora no",
    denied_title: "Este teléfono no avisará",
    denied_text:
      "Las notificaciones de Fast Memo están desactivadas. El recordatorio sigue en la nota y puede sonar en tus otros teléfonos.",
    open_settings: "Abrir ajustes",
    exact_title: "Llegar a tiempo",
    exact_text:
      "Para sonar a la hora exacta, Fast Memo necesita el acceso «Alarmas y recordatorios». Sin él, Android puede entregar el aviso con retraso, hasta una hora.",
    late_note: "Sin el acceso «Alarmas y recordatorios» el aviso puede llegar con retraso.",
    in_hour: "En una hora",
    tonight: "Esta noche",
    tomorrow: "Mañana por la mañana",
    monday: "Lunes",
    choose: "Elegir día y hora…",
    hours_field: "Horas",
    minutes_field: "Minutos",
    set: "Establecer",
    remove: "Quitar recordatorio",
    current: "Programado para {{when}}",
    past: "Elige un momento que no haya pasado",
    card: "Recordatorio: {{when}}",
    set_toast: "Recordatorio establecido",
    removed_toast: "Recordatorio quitado",
    desktop_note: "El aviso llega a los teléfonos que tienen esta nota.",
  },
  share: {
    nothing: "Fast Memo puede guardar texto, enlaces e imágenes",
    saved: "Lo que compartiste está en una nota nueva",
  },
  empty: {
    notes_title: "Aún no hay notas",
    notes_text: "Toca + para escribir la primera, o usa la nota rápida de abajo.",
    notes_text_no_quick: "Toca + para escribir la primera.",
    category_title: "Aquí aún no hay nada",
    category_text: "Las notas que crees en esta categoría aparecen aquí.",
    search_title: "No se encontraron notas",
    search_text: "Prueba con otras palabras.",
    trash_title: "La papelera está vacía",
    trash_text: "Las notas eliminadas se quedan aquí {{days}} días.",
    trash_text_unlimited: "Las notas eliminadas se quedan aquí hasta que las quites.",
    categories_title: "Aún no hay categorías",
    categories_text: "Toca + para crear la primera.",
    list_title: "Aún no hay elementos",
    list_text: "Toca + para añadir el primero.",
    list_text_read_only: "Esta lista no tiene elementos.",
  },

  empty_title: "(Sin título)",
};

export default es;
