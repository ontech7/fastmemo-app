const zh = {
  languageCode: "zh",
  languageName: "普通话",

  date: {
    mon: "周一",
    tue: "周二",
    wed: "周三",
    thu: "周四",
    fri: "星期五",
    sat: "周六",
    sun: "星期日",
  },
  changelog: {
    title: "什么是新的？",
    updated_to: "已更新到 {{version}}",
    whats_new: "新功能",
    new_in: "{{version}} 新功能",
    new_in_hint: "感谢使用 Fast Memo",
    show_more: "显示更多",
    show_less: "收起",
    more_count: "还有 {{count}} 项",
    previous: "早期版本",

    web: {
      description_2_2_1: `• 30 个新的日常分类图标：家庭、美食、健康、旅行、宠物、账单等，输入名称时自动推荐。
• "全部"在分类栏中始终排在第一位，在组织页面中有自己的图标和一把锁。
• 创建分类：确认按钮现在位于顶部，不再遮挡图标。`,
      description_2_2_0: `• 全新编辑器：标题、引用、复选框、代码块、高亮和 Markdown，还可粘贴或拖入图片。
• 笔记互链：输入 [[ 链接另一条笔记，点击即可打开。
• 提醒：在笔记中设置，会在你的手机上响起。
• 统一搜索：在所有笔记和分类中查找词语，并直接打开到所在位置。
• 历史记录：回到笔记的早期版本。
• 键盘：方向键浏览笔记，Enter 打开，Delete 移到回收站。
• 右键与多选：笔记上的右键菜单，以及 Ctrl/Cmd + 点击和 Shift + 点击多选。
• 打印与 PDF：通过系统对话框，生成真正的文字而不再是图片。
• 窗口缩放：Ctrl/Cmd + 和 −，重新打开时保持。
• 拖动排序：看板、列表和分类，更加流畅。
• 列表：Enter 新建下一项，已完成的项目可以隐藏或删除。
• 代码笔记：查找和替换。
• 副本：从菜单复制一条笔记。
• 多项修复与改进。`,

      description_2_1_0: `• AI 助手也来到电脑上：纠正、缩短、翻译和总结，全部在你的设备上完成。
• 通过 MCP 将 Claude 或 Cursor 等 AI 智能体连接到你的笔记：默认关闭，已锁定和已隐藏的笔记始终无法访问。
• 更像应用的窗口：深色标题栏，没有浏览器菜单和快捷键。
• 多项修复与改进。`,

      description_2_0_0: `• 与你自己的 FastMemo Server 同步，替代 Firebase。
• 设备之间实时同步。
• 键盘快捷键，Mac 上还有菜单栏。
• 点击图片即可调整大小、旋转或保存。
• 应用更快，并有多项修复。`,

      description_1_2_0: `• 端到端加密的云同步：你的笔记使用你自己的密钥加密。
• 新增"快速笔记"栏，可从主屏幕即时记录笔记。
• 全新改版的帮助页面，支持 AI 智能搜索。
• 多项修复与改进。`,

      description_1_1_1: `• 新增离线笔记：仅将笔记保存在本设备，不同步到云端。
• 语音识别 2.0：改进语音听写，支持 AI 自动整理文本。
• AI 助手现在可以根据笔记标题推荐分类。
• 文本编辑器新增撤销/重做和删除线。
• 桌面端解锁现已支持 Touch ID 和 Windows Hello。
• 其他修复。`,

      description_1_0_0: `• Fast Memo Desktop 首个稳定版本（已结束 BETA）。
• 全新现代化设计，全应用焕新，采用全新 Geist 字体、玻璃质感界面和渐变效果。
• 重新设计的引导流程，新增介绍步骤。
• 新增笔记创建设置，可自定义新笔记的默认选项。
• 为 To-Do 笔记新增分步模式。
• 其他修复。`,

      description_0_3_0: `• 新增代码笔记类型，内置代码编辑器，支持语法高亮、多标签页和语言自动检测。
• 文本笔记新增查找和替换功能。
• 新增笔记导出功能。
• 其他修复。`,

      description_0_2_0: `• 看板列现在可以移动了。
• 改进了动画效果。
• 各种修复。`,

      description_0_1_1: `• 修复了应用启动时的云同步问题。
• 每次同步后，笔记现在都会正确排序。`,

      description_0_1_0: `• Fast Memo Desktop 的第一个版本（BETA），具有所有移动功能。`,
    },

    mobile: {
      description_4_1_0: `• 全新编辑器：标题、引用、复选框、代码块、高亮和 Markdown。
• 笔记互链：输入 [[ 链接另一条笔记，轻点即可打开。
• 提醒：在你选择的时间收到通知，直接从笔记设置。
• 统一搜索：在所有笔记和分类中查找词语，并直接打开到所在位置。
• 小组件：从主屏幕新建笔记，或让一条笔记始终可见。
• 历史记录：回到笔记的早期版本。
• 分享到 Fast Memo：来自其他应用的文字、链接和照片都会成为一条笔记。
• 拖动排序：看板、列表和分类，更加流畅。
• 列表：Enter 新建下一项，已完成的项目可以隐藏或删除。
• 代码笔记：查找和替换。
• 照片与副本：直接在文字笔记中拍照，或复制一条笔记。
• 图标快捷方式：新建笔记、新建列表和语音输入。
• 应用更快，并有多项修复。`,

      description_4_0_0: `• 与你自己的 FastMemo Server 同步，替代 Firebase。
• 设备之间实时同步。
• AI 助手采用新的 Qwen3.5 模型：纠正、缩短、翻译和总结。
• 点按图片即可调整大小、旋转或分享。
• 应用更快，并有多项修复。`,

      description_3_2_0: `• 端到端加密的云同步：你的笔记使用你自己的密钥加密。
• 新增"快速笔记"栏，可从主屏幕即时记录笔记。
• 全新改版的帮助页面，支持 AI 智能搜索。
• 多项修复与改进。`,

      description_3_1_1: `• 新增离线笔记：仅将笔记保存在本设备，不同步到云端。
• 语音识别 2.0：改进语音听写，支持 AI 自动整理文本。
• AI 助手现在可以根据笔记标题推荐分类。
• 文本编辑器新增撤销/重做和删除线。
• 其他修复。`,

      description_3_0_0: `• 全新现代化设计，全应用焕新，采用全新 Geist 字体、玻璃质感界面和渐变效果。
• 重新设计的引导流程，新增介绍步骤。
• 新增笔记创建设置，可自定义新笔记的默认选项。
• 为 To-Do 笔记新增分步模式。
• 焕新应用图标和启动画面。
• 其他修复。`,

      description_2_9_1: `• 新增代码笔记类型，内置代码编辑器，支持语法高亮、多标签页和语言自动检测。
• 新增Qwen 2.5 7B模型，支持设备RAM检测。代码新AI功能：解释代码和添加注释。
• 文本笔记新增查找和替换功能。
• 新增笔记导出功能。
• 其他修复。`,

      description_2_8_0: `• 新增自托管AI助手（Qwen 2.5），为笔记提供智能功能。请在设置 -> AI助手中配置。
• 看板列现在可以移动了。
• 改进了动画效果。
• 各种修复。`,

      description_2_7_1: `• 修复了应用启动时的云同步问题。
• 每次同步后，笔记现在都会正确排序。`,

      description_2_7_0: `• 修复了在移动端、平板和桌面端的看板拖放功能。
• 对移动端和桌面端应用进行了统一。
• 桌面应用正式发布。`,

      description_2_6_2: `• 新增看板类型笔记。
• 重新设计主页在点击“+”时的界面。
• 笔记类型现在以顶部徽章显示。
• 各种修复。`,

      description_2_5_3: `• 各种修复。`,

      description_2_5_2: `• 新增按创建日期和更新日期重新排序笔记的功能。
• 新增直接从设置更改语言的功能。
• 重新设计了模态框。
• 各种修复。`,

      description_2_4_2: `• 优化并改进了应用的内部结构，使其更快更稳定。
• 添加了语音识别功能，用于转录笔记（文本和列表）。
• 新增深度搜索功能（文本和列表）。
• 各种修复。`,

      description_2_3_0: `• 添加了日语。
• 将Webhooks更新到BETA 2.0版本。
• 各种修复。`,

      description_2_2_1: `• 添加了隐藏笔记的功能。
• 添加了在设置 → 反馈和帮助中报告问题的功能。
• 其他修复。`,

      description_2_1_0: `• 添加了注释字母的数量和最大注释尺寸。
• 添加了待办事项注释中的项目数量。
• 添加了云设备的最大限制(3)。
• 其他修复。`,

      description_2_0_0: `• 添加了与Google Firebase 的云同步。
• 添加了Webhooks 管理（针对专家用户）。
• 添加了文本注释的左对齐和居中对齐选项。
• 更改了所有元素的大小。
• 为某些选项添加密码。
• 更改密码屏幕的设计。
• 更改了待办事项注释的样式。
• 其他修复。`,

      description_1_4_0: `• 添加了待办事项类型注释。
• 其他修复。`,

      description_1_3_0: `• 添加了意大利语、西班牙语、法语、德语和中文的翻译。
• 为类别添加了新图标。
• 其他修复。`,

      description_1_2_1: `• 在生产中发布。
• 添加注释、临时注释、类别等。
• 添加密码。
• 其他修复。`,
    },
  },
  intro: {
    step1: "一键添加笔记。",
    step2: "使用底部工具栏丰富您的文本。",
    step3: "创建待办事项列表来管理您的任务。",
    step4: "使用看板视图可视化您的想法。",
    step5: "记录您的代码片段。",
    step6: "根据您的需要创建您自己的类别。",
    step7: "输入密码来隐藏你的笔记。",
    step8: "在您的设备之间同步笔记：使用您自己的 Firebase 或您自己的服务器。",
    title: "什么是 Fast Memo?",
    continue: "继续",
  },
  setupcode: {
    title: "密码",
    firstCode_1: "创建密码以隐藏您的笔记。",
    firstCode_2: "您将能够从设置切换到指纹。",
    repeatCode: "重复你的密码。",
    savedCode: "您的密码已保存！",
    error: "输入的代码不匹配。再试一次。",
  },
  secretcode: {
    title: "密码",
    oldCode: "输入您的旧密码。",
    newCode: "现在输入您的新密码。",
    repeatCode: "重复您的新密码。",
    savedCode: "您的新密码已保存！",
    unlockCode: "插入您的密码",
    error: "您输入的代码不匹配。再试一次。",
  },
  tour: {
    step: "第 {{current}} 步，共 {{total}} 步",
    skip: "跳过",
    got_it: "知道了",
    create_title: "你的第一条笔记",
    create_text: "点按 + 开始书写。旁边的箭头可打开其他类型：列表、看板和代码。",
    write_title: "直接写吧",
    write_text: "内容会在输入时自动保存。写完后，点按左上角的箭头。",
    explore_title: "最后一个提示",
    explore_text: "长按笔记即可选中：你可以将其标为重要、锁定、隐藏或删除。分类、回收站和设置都在左侧栏中。",
  },
  home: {
    notes: "笔记",
    search: "搜索内容...",
    search_in: "{{category}} 中",
    search_elsewhere: "其他分类",
    tags_title: "笔记中的标签",
    quickNote: "快速笔记…",
    selected_count: "已选 {{count}}",

    filters: {
      orderBy: "排序方式:",
      createdAt: "创建日期",
      updatedAt: "更新日期",
    },
  },
  note: {
    photo_denied: "Fast Memo 无法使用相机：请在系统设置中允许",
    photo_failed: "无法打开相机",
    not_found: "未找到笔记",
    format: {
      undo: "撤销",
      redo: "重做",
      style: "行样式",
      bold: "粗体",
      italic: "斜体",
      underline: "下划线",
      lists: "列表",
      insert: "插入",
      more: "更多",
      normal: "正文",
      h1: "标题 1",
      h2: "标题 2",
      quote: "引用",
      code_block: "代码块",
      bullets: "项目符号列表",
      numbers: "编号列表",
      checks: "复选框",
      image: "图片",
      photo: "照片",
      link: "链接",
      note_link: "链接到笔记",
      rule: "分隔线",
      inline_code: "行内代码",
      highlight: "高亮",
      strike: "删除线",
      align_left: "左对齐",
      center: "居中",
      sub: "下标",
      sup: "上标",
    },
    link: {
      title: "链接",
      text: "文本",
      address: "地址",
      invalid: "只能链接网址、电子邮件地址和电话号码。",
      open: "打开",
      edit: "编辑",
      remove: "移除链接",
      search_notes: "搜索笔记…",
    },
    update_to_open: "更新 Fast Memo 以打开此笔记",
    duplicated: "笔记已复制",
    duplicate_failed: "无法复制笔记",
    title_placeholder: "标题",
    description_placeholder: "在这里写点东西...",
    characters: "文本字符",
    progress: "已完成 <hl>{{done}}</hl>/{{total}}",
    mode_free: "列表",
    mode_steps: "步骤",
    hide_done: "隐藏已完成",
    show_done: "显示已完成",
    delete_done: "删除已完成",
    delete_done_title: "删除已完成的项目？",
    delete_done_text: "此列表中已完成的项目将被删除。",
    hidden_done: "已隐藏的已完成项：{{count}}",
    emptied_to_trash: "空笔记已移到回收站",
    show: "显示",
    ongoing: "进行中",
    created: "创建: ",
    updated: "修改: ",
    type: {
      todo: "列表",
      kanban: "看板",
      text: "文本",
      code: "代码",
    },
    settings: {
      reminder: "提醒",
      widget_show: "在小组件中显示",
      widget_remove: "从小组件中移除",
      open: "打开",
      move_to_trash: "移到回收站",
      delete: "删除",
      important: "重要的",
      protect: "保护",
      readonly: "只读",
      hide: "隐藏",
      make_offline: "设为离线",
      sync_to_cloud: "同步到云端",
      made_offline: "笔记现已离线",
      synced_as_duplicate: "已作为副本同步到云端",
      duplicate: "复制",
      history: "历史记录",
      changecategory: "更改类别",
      share: "分享",
      export: "导出",
      export_description: "选择导出格式",
      export_print: "打印或存储为 PDF",
      export_txt: "纯文本 (.txt)",
      info: "信息",
    },
    info: {
      title: "信息",
      type: "类型",
      category: "类别",
      created: "创建时间",
      updated: "更新时间",
      flags: "标记",
      no_flags: "无",
      offline: "离线",
      close: "关闭",
    },
    find_replace: {
      search_placeholder: "搜索...",
      replace_placeholder: "替换为...",
      replace_short: "替换",
      replace_one: "替换",
      replace_all: "全部",
    },
    image: {
      size: "大小",
      size_s: "小",
      size_m: "中",
      size_l: "大",
      size_full: "全宽",
      align: "对齐",
      view: "查看",
      rotate: "旋转",
      share: "分享",
      save: "保存",
      delete: "删除",
      failed: "无法修改或分享此图片",
      not_added: "无法添加图片",
    },
  },
  kanban: {
    add_column: "添加列",
    add_card: "添加卡片",
    column_name_placeholder: "列名",
    delete_column: "删除列",
    move_to: "移动到",
    no_columns: "没有列。\n添加一个以开始。",
    no_cards: "没有卡片",
    columns_count: "列",
    cards_count: "卡片",
    delete_column_confirm: "删除列“{{name}}”及其所有卡片（{{count}}）？",
    unnamed_column: "未命名",
  },
  code: {
    add_tab: "添加标签",
    tab_title_placeholder: "文件名",
    code_placeholder: "在此输入代码...",
    max_tabs_reached: "最多6个标签",
    delete_tab: "删除标签",
    delete_tab_confirm: "确定要删除此标签吗？此操作无法撤销。",
    language: "语言",
    plain_text: "纯文本",
  },
  changecategory: {
    title: "更改类别",
  },
  cloudsync: {
    conflict_suffix: "（冲突）",
    note_too_large: "“{{title}}”对此云来说太大：现已离线，仅保存在此设备上。",
    notes_too_large: "{{count}} 条笔记对此云来说太大：现已离线，仅保存在此设备上。",
    unreachable_server: "无法连接服务器",
    unreachable_firebase: "无法连接 Firebase",
    unreachable_pending: "{{count}} 条待发送",
    unreachable_body: "你的更改会保留在此设备上，恢复连接后会自动发送。",
    unreachable_pending_notes: "待发送的笔记：{{count}} 条。",
    unreachable_last: "上次同步：{{time}}。",
    unreachable_vpn: "如果你通过 VPN（例如 WireGuard）连接，请检查它是否已开启。",
    reachable_server: "服务器连接正常",
    reachable_firebase: "Firebase 连接正常",
    unreachable_check_server: "请检查你的 FastMemo Server 是否已开启。",
    unreachable_check_firebase: "请检查网络连接，然后重试。",
    conflict_copies: "同步前已在两台设备上编辑：两个版本都已保留（其中一个为副本）",
    open_on: "已在 {{devices}} 上打开",
    note_deleted_elsewhere: "此笔记已移至回收站。编辑它即可恢复。",
    title: "云同步",
    syncing_1: "同步进行中...",
    syncing_2: "等到完成",
    enable: "启用云同步",
    save: "保存设置",
    edit: "编辑设置",
    resync: "重新同步数据",
    resync_confirm_title: "重新同步数据？",
    resync_confirm_desc: "此操作会将您的笔记和类别上传到云端，并下载云端已存储的笔记和类别，将两者合并。是否继续？",
    deleteDevices: "管理设备",
    handshakeFailed: "连接尝试失败",
    handshakeFailedDesc: "无法连接到 Firebase 服务器。",
    example: "例如：{{value}}",
    provider: {
      title: "同步到",
      firebase: "Google Firebase",
      firebase_desc: "您自己的 Firebase 项目：免费、设置快捷，由 Google 托管。",
      server: "FastMemo 服务器",
      server_desc: "您自己的服务器（电脑、NAS、树莓派、VPS）：笔记始终掌握在您手中。",
    },
    server: {
      url: "服务器地址",
      key: "访问密钥",
      http_warning: "HTTP 未加密：通过 Tailscale 或 WireGuard 等 VPN 使用没问题，它们会加密流量。否则建议使用 HTTPS。",
      http_blocked: "在浏览器中，FastMemo 只能连接 HTTPS 地址。如需使用 HTTP，请使用 Android 或桌面应用。",
      http_confirm_title: "通过 HTTP 连接？",
      http_confirm_desc:
        "HTTP 未加密。通过 Tailscale 或 WireGuard 等 VPN 使用没问题：隧道已经加密了流量。在开放网络中，能看到流量的人可能读取你的笔记标题和设备凭据；笔记内容仍保持端到端加密。",
      http_confirm_ok: "使用 HTTP",
      handshake_failed_desc:
        "无法连接到服务器，或访问密钥错误。请检查地址（例如 https://notes.example.com）、密钥，以及服务器是否正在运行。没有 HTTPS 的服务器，请在地址前输入 http://。网页版需要 HTTPS 地址。",
    },
    vault: {
      setup_title: "保护您的笔记",
      setup_desc: "您正在为云同步开启端到端加密。请选择一个加密密码——它是保护您笔记隐私的钥匙。",
      migrate_title: "开启加密",
      migrate_desc:
        "我们正在将您的云同步升级为端到端加密。请选择一个加密密码——云端已有的笔记将用它重新加密，并且您需要在每台设备上输入一次该密码。",
      point_private: "只有您能读取您的笔记——我们不能，存储它们的服务也不能。笔记在上传前就已在您的设备上加密。",
      point_password: "您的笔记受一个由您选择、只有您知道的加密密码保护。",
      point_devices: "您需要在每台同步的设备上输入一次此密码。",
      point_norecover: "我们无法为您重置密码。如果您忘记了密码，将需要我们接下来显示的恢复密钥——请将其妥善保管。",
      unlock_title: "解锁您的笔记",
      unlock_desc: "输入您的加密密码，以便在此设备上读取和同步笔记。",
      unlock_action: "解锁",
      recover_title: "恢复访问",
      recover_desc: "忘记了密码？请输入您的恢复密钥并选择一个新的加密密码。",
      recovery_title: "恢复密钥",
      recovery_desc: "请把它记下来并妥善保管。如果您忘记了密码，这是找回笔记的唯一途径——而且我们不会再次显示它。",
      recovery_saved: "我已保存",
      change_title: "更改密码",
      change_desc:
        "输入当前密码并选择一个新密码。您的笔记保持加密且不会被改动，已解锁的设备也会继续正常工作——只有密码本身会改变。今后，任何新设备都需要使用新密码解锁。",
      change_action: "更改密码",
      change_success: "加密密码已更改",
      changePassphrase: "更改密码",
      reset_title: "重置加密",
      reset_desc:
        "仅在您同时丢失了密码和恢复密钥时使用。此操作会删除云端的加密笔记并重新开始。此设备上的笔记会保留，并使用新密码重新上传。",
      reset_action: "重置加密",
      resetVault: "重置加密",
      passphrase_placeholder: "加密密码",
      passphrase_confirm_placeholder: "确认密码",
      current_passphrase_placeholder: "当前密码",
      new_passphrase_placeholder: "新密码",
      recovery_key_placeholder: "恢复密钥",
      passphrase_too_short: "请至少使用 8 个字符",
      passphrase_mismatch: "两次输入的密码不一致",
      wrong_passphrase: "密码错误，请重试",
      wrong_recovery_key: "该恢复密钥无效",
      forgot_passphrase: "忘记密码？",
      continue: "继续",
      creating: "正在设置加密…",
      migrating: "正在加密您的笔记…",
      unlocking: "正在解锁…",
      saving: "正在保存…",
      finishing: "即将完成…",
      uploading: "正在加密并上传您的笔记…",
      resetting: "正在重置…",
      error_generic: "出了点问题，请重试。",
      verify_failed: "无法检查加密状态。请检查网络连接后重试。",
      locked_prompt: "您的笔记已锁定——请在云设置中解锁以进行同步。",
      setup_prompt: "请在云设置中设置端到端加密，以保护并同步您的笔记。",
      setup_action: "开启加密",
      setup_cta_hint: "您的笔记尚未加密。开启端到端加密来保护它们——只需片刻。",
      locked_cta_title: "同步已暂停",
      locked_cta_hint: "您的笔记在此设备上已加密并锁定，因此云同步已暂停。输入您的加密密码即可解锁并恢复同步。",
      enable_hint: "云同步采用端到端加密——只有您能读取您的笔记，我们和存储它们的服务都不能。",
      prompt_title: "同步已暂停",
      prompt_desc: "您的笔记尚未同步。请在云设置中完成加密设置以重新开启同步。",
      prompt_close: "关闭",
      prompt_go: "前往云同步",
      backup_hint: "提示：继续之前，请先导出一份笔记的加密备份。这是可选的，但万一出现问题，它是一个安全的后备方案。",
      backup_action: "快速备份",
    },
  },
  synceddevices: {
    title: "连接的设备",
    lastSync: "上次同步：",
    error_fetching: "无法加载设备",
    error_body: "读取时出了点问题，请稍后重试。",
    offline_body: "恢复联网后，你的设备会显示在这里。",
    upToDate: "已是最新",
    pending: "{{count}} 项待同步",
    mostRecent: "最新",
    count: "（{{count}}/{{limit}}）台设备",
    remove_title: "移除此设备？",
    remove_description: "{{name}} 将断开同步。其笔记会保留在该设备上，但在重新连接之前不会同步。",
    remove_confirm: "移除",
  },
  createcategory: {
    title_create: "创建类别",
    title_update: "更新类别",
    name_title: "姓名",
    name_placeholder: "在此处输入类别名称...",
    icon_title: "图标",
    suggested_title: "推荐",
    notes_num: "笔记: ",
  },
  organizecategory: {
    title: "组织",
  },
  trashednotes: {
    title: "垃圾笔记",
    countdown: "删除: {{days}} 乔尼, {{hours}} 矿石 e {{minutes}} 分钟",
    settings: {
      delete_all: "删除所有",
      restore_all: "恢复所有",
      delete_selected: "删除所选",
      restore_selected: "恢复选择",
    },
  },
  webhooks: {
    title: "网络钩子",
    addTextNote: "添加文本注释",
    addTodoNote: "添加待办事项",
    addKanbanNote: "添加看板笔记",
    addCodeNote: "添加代码笔记",
    updateNote: "更新笔记",
    temporaryDeleteNote: "临时删除笔记",
    deleteNote: "删除笔记",
    restoreNote: "恢复笔记",
    createCategory: "创建类别",
    deleteCategory: "删除类别",
    updateCategory: "更新类别",
    exportData: "导出数据",
    exporData: "导出数据",
    importData: "导入数据",
    wipeData: "擦除数据",
  },
  mcp: {
    title: "MCP 服务器",
    enable_label: "允许 AI 代理使用 Fast Memo",
    enable_line: "这台电脑上的 AI 代理（如 Claude Code）可以搜索、读取和添加笔记。",
    provider_warning: "代理读取的内容会发送给它所使用的模型的提供商。",
    tools_section: "工具",
    tools: {
      fastmemo_create_note: "创建笔记",
      fastmemo_list_categories: "列出分类",
      fastmemo_search_notes: "搜索笔记",
      fastmemo_read_note: "读取笔记",
      fastmemo_set_note_flags: "设置笔记标记",
      fastmemo_help: "阅读帮助",
      fastmemo_check_update: "检查更新",
      fastmemo_edit_note: "编辑笔记",
      fastmemo_trash_note: "将笔记移到回收站",
    },
    tool_lines: {
      fastmemo_create_note: "添加文本、待办、看板或代码笔记。",
      fastmemo_list_categories: "显示你的分类名称。",
      fastmemo_search_notes: "按标题或内容查找笔记。已锁定和已隐藏的笔记永远不会被找到。",
      fastmemo_read_note: "读取笔记内容。已锁定和已隐藏的笔记无法读取。",
      fastmemo_set_note_flags: "将笔记标记为重要、只读或锁定。",
      fastmemo_help: "阅读 Fast Memo 的帮助主题。",
      fastmemo_check_update: "告诉你是否有更新的版本。不会安装任何东西。",
      fastmemo_trash_note: "将笔记移到临时回收站，你可以从中恢复。",
    },
    edit_note_line: "关闭时，代理只能编辑它在同一会话中创建的笔记。",
    background_label: "在后台继续运行",
    background_line:
      "开启：关闭窗口后，Fast Memo 继续运行，并在托盘中显示图标。关闭：关闭窗口即退出应用，代理只有在窗口打开时才能访问它。",
    connect_section: "连接代理",
    connect_intro: "用下面的文本把 Fast Memo 添加到你的代理。MCP 开启时才能使用。",
    client_claude_code: "Claude Code",
    client_codex: "Codex",
    client_json: "Claude Desktop 和 Cursor",
    json_files:
      "对于 Claude Desktop，把这段 JSON 保存到 claude_desktop_config.json（设置、开发者、编辑配置）;对于 Cursor，保存到 ~/.cursor/mcp.json。如果文件里已有其他服务器，只需把 fastmemo 条目添加到 mcpServers 中。",
    copy: "复制",
    copied: "已复制",
    copy_failed: "无法复制。请选中文本后手动复制。",
    copy_label: "复制用于 {{client}} 的文本",
    moved_warning: "Fast Memo 不在“应用程序”文件夹中。如果你移动它，连接将失效：请先把它放进“应用程序”，然后重新复制文本。",
    save_failed: "无法应用更改：{{error}}",
    load_failed: "无法读取设置：{{error}}",
  },
  generalsettings: {
    zoom_value: "缩放：{{percent}}%",
    title: "设置",
    basic: "基本",
    cloudsync: "云同步",
    temporary_trash_lifespan: "临时垃圾持续时间",
    days: "天",
    change_secret_code: "更改密码",
    enable_fingerprint: "启用指纹",
    fingerprint_reason: "解锁你的笔记",
    advanced: "高级",
    show_hidden: "显示隐藏的注释",
    export_import_data: "导出/导入数据",
    export_import_popup_title: "秘密密码",
    export_import_placeholder_input: "输入秘密代码...",
    export_popup_description: "在这里写下您的秘密密码。请记住保存它，否则您将无法恢复您的笔记。",
    import_popup_description: "在这里写下您的秘密密码以导入您的笔记。",
    webhooks: "网络钩子",
    mcp: "MCP",
    voice_recognition: "语音识别",
    ai_assistant: "AI助手",
    note_creation: "创建笔记",
    wipe_data: "抹掉数据",
    developer_options: "开发者选项",
    about: "关于",
    about_the_app: "关于应用程序",
    about_the_developer: "关于开发商",
    check_updates: "检查更新",
    checking_updates: "检查中...",
    update_available: "有可用更新",
    update_confirm: "您想现在安装吗？",
    update_installing: "正在下载更新：安装后应用将重新启动。",
    update_install: "安装",
    update_downloading: "正在下载 v{{version}}",
    update_download_hint: "您可以继续使用应用：下载完成后将打开安装程序。",
    update_hide: "隐藏",
    update_check_failed: "无法检查更新：请稍后再试。",
    update_not_allowed: "没有该权限，Fast Memo 无法安装更新。",
    update_download_failed: "无法下载更新：请稍后再试。",
    update_not_verified: "下载的文件不是与本应用签名一致的 Fast Memo 更新：未安装。",
    update_size: "下载大小：{{size}} MB",
    no_updates: "您正在使用最新版本。",
    feedback_and_help: "反馈和帮助",
    help: "帮助",
    changelog: "变更日志",
    report: "报告问题",
    suggest: "推荐给朋友",
  },
  info: {
    title: "信息",
    fastmemo: "Fast Memo",
    app: "应用程序",
    version: "版本",
    libraries: "图书馆",
  },
  note_creation: {
    title: "创建笔记",
    mode_section: "模式",
    default_type_section: "默认笔记类型",
    quick_note_section: "快速笔记",
    quick_note_label: "快速笔记栏",
    quick_note_description: "在主屏幕底部显示一个栏，无需打开完整编辑器即可随手写下并保存文字笔记。点按、输入并发送。",
    mode: {
      simple: "简单",
      simple_description: "点按创建文本笔记。使用菜单选择其他类型。",
      smart: "智能",
      smart_description: "点按始终创建下方所选类型。",
      adaptive: "自适应",
      adaptive_description: "点按创建与上一条笔记相同的类型。",
    },
  },
  aboutdeveloper: {
    title: "关于我",
    role: "Senior Software Engineer",
    information: "信息",
    developer: "开发商",
    website: "网站",
    openLink: "打开链接",
  },
  ai: {
    title: "AI助手",
    model: "模型",
    status: "状态",
    settings: "设置",
    enabled: "已启用",
    downloaded: "已下载",
    not_downloaded: "未下载",
    downloading: "下载中...",
    download_model: "下载模型",
    download_notification: "FastMemo 的 AI 模型",
    download_waiting: "正在等待网络...",
    download_failed: "下载失败，请重试。",
    download_no_space: "空间不足，无法保存模型：请释放一些空间后重试。",
    download_background: "你可以离开此页面或关闭屏幕：下载会继续进行，进度显示在通知中。",
    download_background_desktop: "你可以离开此页面：下载会继续进行。如果关闭应用，请再次点击“下载模型”：下载会从中断处继续。",
    cancel: "取消",
    delete_model: "删除模型",
    info: "AI助手完全在您的设备上运行。不会向外部服务器发送任何数据。模型只需下载一次（约530 MB起）并保存在本地。",
    model_light: "快速，基础质量。需要3GB以上RAM。",
    model_powerful: "速度与质量的平衡。需要4GB以上RAM。",
    model_advanced: "最佳质量。需要6GB以上RAM。",
    model_unavailable: "此设备RAM不足",
    recommended: "推荐",
    old_models_title: "旧 AI 模型：{{size}}",
    old_models_desc:
      "FastMemo 现在使用 Qwen3.5 模型：更快、更聪明。旧文件已不再使用：现在就删除，或下载新模型后它们会自动删除。",
    old_models_delete: "删除旧模型",
    old_models_confirm: "删除旧 AI 模型（{{size}}）？FastMemo 已不再使用它们。",
    old_models_deleted: "已删除旧模型：释放 {{size}}",
    capabilities_title: "我能做什么？",
    cap: {
      generate_title: "根据笔记内容生成标题",
      summarize: "将文本笔记总结为几句话",
      fix_grammar: "修正拼写和语法",
      shorten: "让文本更简短精炼",
      translate: "将笔记翻译成你选择的语言",
      suggest_items: "为清单建议新项目",
      suggest_category: "为笔记建议最佳类别",
      voice_cleanup: "用标点整理口述文本",
    },
    unavailable_web: "AI助手仅在移动设备上可用。",
    native_rebuild_needed: "AI助手需要原生重建。\n运行: npx expo run:android",
    unavailable_computer: "此电脑上无法使用AI。",
    voice_only: "仅语音",
    voice_only_hint: "仅使用语音与助手交互",
    listening: "正在聆听...",
    tap_to_speak: "点击麦克风说话",
    sending_soon: "发送中...",
    placeholder: "你想做什么？",
    processing: "思考中...",
    feedback: {
      note_created: '笔记"{{title}}"已创建',
      property_toggled: "{{count}}条笔记已更新",
      note_deleted: "{{count}}条笔记已移至回收站",
      category_changed: "{{count}}条笔记已移动",
      done: "完成",
      note_renamed: '笔记已重命名为"{{title}}"',
      items_added: "已添加{{count}}个项目",
      category_created: '分类"{{name}}"已创建',
      note_restored: "已恢复{{count}}条笔记",
      category_switched: '已切换到"{{name}}"',
      no_notes_found: "未找到匹配的笔记",
      category_not_found: "未找到分类",
      not_todo_note: "该笔记不是清单",
      category_exists: "分类已存在",
      setting_changed: "设置已更新",
      help_message:
        '我可以创建笔记、清单和看板，删除、重命名、转换和合并笔记等。\n试试："创建一个包含牛奶和面包的购物清单"\n所有功能请查看设置 > AI助手。',
      not_understood: "我只能帮助处理笔记",
      error: "出现问题，请重试",
      voice_unavailable: "语音不可用",
    },
    editor: {
      generate_title: "生成标题",
      summarize: "总结",
      suggest_items: "建议项目",
      suggest_category: "建议类别",
      fix_grammar: "修正语法",
      shorten: "缩短",
      translate: "翻译",
      translate_to: "翻译为",
      app_language: "应用语言",
      min_model: "最低",
      before: "之前",
      after: "之后",
      apply: "应用",
      content_changed: "AI 处理期间笔记已更改，请重新运行。",
      no_content: "请先写点内容",
      no_category_match: "未找到匹配的类别",
      category_unchanged: "笔记已在“{{name}}”中",
      category_unsure: "AI 在这两个之间拿不定主意，请选择一个。",
      no_improvement: "AI 无法改进这段文字，内容保持不变。",
      too_long: "文本太长，AI 无法处理：请尝试较短的部分。",
      note_too_long: "笔记太长，此模型无法处理",
      progress: "第 {{current}} / {{total}} 部分",
      summary_label: "摘要",
      summary_on_top: "添加在笔记顶部，下面的笔记保持不变。",
      summary_replaces: "添加在笔记顶部，替换之前的摘要。",
      error: "无法生成，请重试",
    },
  },
  voicerecognition: {
    title: "语音识别",
    enabled: "已启用",
    interimResults: "实时转录",
    continuous: "手动停止",
    silence: "停顿后停止",
    silence_hint: "静音多久后结束听写",
    silence_value: "{{count}} 秒",
    not_available: "此设备不支持语音识别",
    language: "语言",
    language_default: "默认（系统）",
    dictation: {
      listening: "正在聆听…",
      paused: "已暂停",
      hint: "请开始说话。",
      insert: "插入",
      cancel: "取消",
      ai_cleanup: "用AI整理",
      processing: "处理中…",
    },
  },
  help: {
    title: "帮助",
    search_placeholder: "有什么可以帮您的？",
    no_results: "没有结果，请换个词试试。",
    search_placeholders: [
      "搜索或描述你的需求…",
      "如何创建笔记？",
      "工具栏有什么用？",
      "云同步如何工作？",
      "如何恢复已删除的笔记？",
    ],
    ai_thinking: "正在用 AI 搜索…",
    ai_results: "AI 结果 · 点按清除",
    ai_invite_title: "没找到你想要的？",
    ai_invite_subtitle: "用你自己的话描述，让 AI 助手帮你找到合适的主题。",
    cat_notes: "笔记",
    cat_editor: "编辑器与格式",
    cat_categories: "分类",
    cat_trash: "回收站",
    cat_cloud: "云同步与加密",
    cat_data: "安全与数据",
    cat_settings: "设置",
    cat_more: "更多与信息",
    cat_ai: "AI 助手",
    how_to_create_note: {
      title: "如何创建笔记？",
      text_1_0: "点击主页右下角的",
      text_1_1: "按钮。",
      text_2_0: "会打开一个新页面，您可以在其中添加标题并撰写笔记。",
      text_3_0: "只需返回主页即可保存。",
    },
    how_to_create_todo_note: {
      title: "如何创建待办清单？",
      text_1_0: "点击主页右下角 [+] 旁边的",
      text_1_1: "按钮，然后选择「列表」。",
      text_2_0: "会打开一个新页面，您可以在其中添加标题和待办事项。",
      text_3_0: "拖动事项右侧的六个圆点，即可上下移动它。",
      text_4_0: "点击右侧的叉号可删除该事项。",
      text_5_0: "底部的按钮可以让您：",
      text_6_0: "• 添加 — 向清单中添加新事项。",
      text_7_0: "• 切换模式 — 在列表（经典的待办清单）和步骤（按顺序完成的带编号顺序列表）之间切换。",
      text_8_0: "• 全部删除 — 删除清单中的所有事项。",
      text_9_0: "只需返回主页即可保存。",
    },
    how_to_create_kanban_note: {
      title: "如何创建看板？",
      text_1_0: "点击主页右下角 [+] 旁边的",
      text_1_1: "按钮，然后选择「看板」。",
      text_2_0: "会打开一个看板，其中已有一列可供使用。",
      text_3_0: "• 添加列 — 点击右侧的「添加列」（最多 10 列）。",
      text_4_0: "• 重命名列 — 编辑列标题中的文本。",
      text_5_0: "• 更改列的颜色 — 点击列标题中的彩色方块。",
      text_6_0: "• 添加卡片 — 点击列底部的「添加卡片」。",
      text_7_0: "• 移动卡片 — 长按卡片，然后将其拖到另一列。",
      text_8_0: "• 删除卡片 — 点击卡片上的垃圾桶图标。",
      text_9_0: "• 删除列 — 点击列标题中的垃圾桶图标。",
      text_10_0: "只需返回主页即可保存看板。",
    },
    how_to_create_code_note: {
      title: "如何创建代码笔记？",
      text_1_0: "点击主页右下角 [+] 旁边的",
      text_1_1: "按钮，然后选择「代码」。",
      text_2_0: "您会获得一个带语法高亮的真正代码编辑器。",
      text_3_0: "• 标签页 — 在一条笔记中保存多个代码片段；可添加、重命名、删除或拖动排序（最多 6 个）。",
      text_4_0: "• 语言 — 点击语言栏选择一种语言，或让其自动检测。",
      text_6_0: "只需返回主页即可保存。",
    },
    what_quick_note: {
      title: "什么是快速笔记栏？",
      text_1_0: "它是主页底部的「快速笔记…」输入框。点击它，输入内容，然后点击",
      text_1_1: "按钮即可立即保存一条文本笔记，无需打开编辑器。",
      text_2_0: "笔记会保存到您当前查看的分类中，标题取自内容开头的几个字。",
      text_3_0: "如需添加格式或图片，请改为点击",
      text_3_1: "按钮，您写的内容就会在完整编辑器中打开。",
      text_4_0: "在电脑上，Ctrl/⌘+Enter 保存笔记，Enter 换行。",
      text_5_0: "您可以在设置 → 创建笔记中关闭此栏。",
    },
    how_to_edit_note: {
      title: "如何编辑笔记？",
      text_1_0: "只需在主页上点击笔记将其打开，即可进行修改。",
    },
    how_to_delete_note: {
      title: "如何删除笔记？",
      text_1_0: "查看笔记时，点击右上角的",
      text_1_1: "。",
      text_2_0: "会打开一个菜单 —「删除」是第一个选项。",
    },
    how_to_select_notes: {
      title: "如何一次选择多条笔记？",
      text_1_0: "长按任意一条笔记即可开始选择。",
      text_2_0: "这会开启选择模式，您可以对多条笔记一起操作 — 删除它们，或将其标记为重要、只读或锁定。",
    },
    what_are_hidden_notes: {
      title: "隐藏笔记是如何工作的？",
      text_1_0: "打开某条笔记的选项菜单，点击「隐藏」，即可将其从主页上隐藏起来。",
      text_2_0: "要再次查看隐藏的笔记，请在高级设置中开启「显示隐藏笔记」 — 您需要输入密码才能完成此操作。",
    },
    what_toolbar_below: {
      title: "底部的工具栏是什么？",
      text_1_0: "它可以让您格式化并丰富文本。各个按钮的作用如下：",
      text_2_0: "• 撤销/重做 — 后退或前进到您最近的更改。",
      text_3_0: "• 图片 — 从图库中插入一张图片。",
      text_heading: "• 标题 — 将当前行设为标题。",
      text_4_0: "• 粗体 — 将所选文本设为粗体。",
      text_5_0: "• 斜体 — 将所选文本设为斜体。",
      text_6_0: "• 删除线 — 给所选文本添加删除线。",
      text_7_0: "• 下划线 — 给所选文本添加下划线。",
      text_align: "• 左对齐 / 居中 — 将段落靠左或居中对齐。",
      text_8_0: "• 下标 — 将文本稍微下移到基线以下。",
      text_9_0: "• 上标 — 将文本稍微上移到基线以上。",
      text_10_0: "• 项目符号列表 — 开始一个项目符号列表。",
      text_11_0: "• 编号列表 — 开始一个编号列表。",
      text_12_0: "• 代码 — 将文本包裹在格式化的代码块中。",
    },
    what_text_notes: {
      title: "文本笔记",
      text_1_0:
        "工具栏有行样式（正文、标题、引用）、带复选框的列表、插入图片、链接、其他笔记链接和线条的菜单，以及 ··· 中的代码块、行内代码、高亮等。正文会去掉所有样式。",
      text_2_0: "也可以用 Markdown 书写：请看下方的 Markdown。",
    },
    what_markdown: {
      title: "Markdown",
      text_1_0:
        "在行首输入：# 标题、## 副标题、- 或 * 项目符号、1. 编号列表、[] 复选框、> 引用，然后输入空格；--- 加回车会画一条线。",
      text_2_0:
        "在文字中：**粗体**、*斜体* 或 _斜体_、__下划线__、~~删除线~~、==高亮==、`代码`。输入结束符号时应用样式；撤销会恢复这些符号。",
      text_3_0: "以 http:// 或 https:// 开头的地址在输入空格或按回车后会变成链接。",
      text_4_0:
        "粘贴 Markdown 时，其中的标题、列表、复选框、引用、线条、``` 之间的代码块和 [文字](地址) 链接会变成笔记的行。撤销一次即可全部撤回。",
    },
    what_note_links: {
      title: "链接笔记",
      text_1_0: "在文本笔记中输入 [[ 并选择一条笔记。点按链接即可打开它。",
    },
    what_lists: {
      title: "列表",
      text_1_0: "按回车键添加下一项。左下角的按钮可以隐藏或删除已完成的项目。",
    },
    what_history: {
      title: "历史记录",
      text_1_0: "在笔记的菜单中可以查看并恢复其早期版本。",
      text_2_0: "在 AI、代理、同步或重大修改改写笔记之前，Fast Memo 会保留一个版本。它们仅保存在此设备上。",
    },
    what_reminders: {
      title: "提醒",
      text_1_0:
        "在笔记的菜单中选择日期和时间。提醒会出现在拥有该笔记的手机上；在其他设备上设置的提醒，会在下次打开 Fast Memo 时到达手机。",
    },
    what_from_outside: {
      title: "从应用外部",
      text_1_0:
        "长按 Fast Memo 图标可使用新建笔记、新建列表和听写一条笔记；将它的小部件添加到主屏幕；从其他应用向 Fast Memo 分享文本、链接和图片。",
    },
    what_find_replace: {
      title: "如何查找和替换文本？",
      text_1_0: "在编辑文本笔记或代码笔记时，点击右上角的搜索图标。",
      text_2_0: "输入您要查找的内容：箭头可在匹配项之间跳转，并显示共有多少个。",
      text_3_0: "开启「替换」可替换当前匹配项，或一次性替换所有匹配项。",
    },
    what_voice_dictation: {
      title: "如何用语音输入笔记？",
      text_1_0: "在文本笔记或待办清单中，点击麦克风按钮并开始说话。",
      text_2_0: "说话时文字会实时显示，您可以在插入前先检查。",
      text_3_0: "点击「插入」将文字添加到光标所在位置。在待办清单中，每一行都会成为一个项目。",
      text_4_0:
        "设置好 AI 助手后，「用AI整理」会在插入前润色文字（标点、语气词等）；在待办清单中，它则会把您说的内容变成多个项目。",
      text_5_0: "您可以在设置 → 语音识别中更改语言或关闭语音输入。",
    },
    what_are_settings_note: {
      title: "笔记选项有哪些？",
      text_1_0: "打开一条笔记，点击右上角的 ⋮ 菜单。您可以在那里：",
      text_2_0: "• 删除 — 将笔记移到回收站。",
      text_3_0: "• 重要 — 标记笔记，使其在顶部突出显示。",
      text_4_0: "• 保护 — 用密码或指纹锁定笔记。",
      text_5_0: "• 只读 — 防止笔记被意外编辑。",
      text_6_0: "• 隐藏 — 将笔记从主页上隐藏，直到您选择显示隐藏笔记。",
      text_7_0:
        "• 设为离线 — 让笔记只保存在本设备上，绝不同步到云端。选择「同步到云端」后，它会作为一条新笔记重新上传，标题末尾加上「(2)」。",
      text_8_0: "• 更改分类 — 将笔记移到另一个分类。",
      text_9_0: "• 导出（文本笔记） — 将笔记保存为 .txt、Markdown 或 PDF 文件。",
      text_10_0: "• 信息 — 查看笔记的类型、分类和日期。",
    },
    how_create_category: {
      title: "如何创建分类？",
      text_1_0: "在主页上，点击左上角的",
      text_1_1: "。",
      text_2_0: "这会打开「整理」页面。在那里，点击右下角的",
      text_2_1: "。",
      text_3_0: "在「创建分类」页面，给它起个名字，并选择一个尚未使用的图标。",
      text_4_0: "完成后，点击右下角的",
      text_4_1: "即可保存。",
    },
    how_edit_category: {
      title: "如何编辑分类？",
      text_1_0: "在主页上，点击左上角的",
      text_1_1: "。",
      text_2_0: "在「整理」页面，点击您想修改的分类 — 会打开它的编辑页面，您可以在其中重命名或选择新图标。",
    },
    how_organize_categories: {
      title: "如何重新排列我的分类？",
      text_1_0: "在主页上，点击左上角的",
      text_1_1: "。",
      text_2_0: "拖动分类的手柄，把它移到新位置：顺序会立即保存。",
    },
    how_delete_category: {
      title: "如何删除分类？",
      text_1_0: "在主页上，长按一个分类进入选择模式。",
      text_2_0: "然后点击",
      text_2_1: "并选择是将分类连同其笔记一起删除，还是将笔记移到「全部」中以保留它们。",
    },
    what_are_trashed_notes: {
      title: "回收站是什么？",
      text_1_0: "删除笔记时，它不会立即消失 — 而是先进入回收站。",
      text_2_0: "笔记默认会在那里保留 30 天，然后被永久删除。您可以在基本设置中选择保留 3、7、15 或 30 天。",
    },
    how_restore_trashed_notes: {
      title: "如何恢复已删除的笔记？",
      text_1_0: "打开「回收站」页面并点击一条笔记 — 系统会询问您是否要恢复它。",
      text_2_0: "若要一次恢复多条，请长按一条笔记，选中您想要的那些，然后点击右上角的",
      text_2_1: "。",
      text_3_0: "在出现的菜单中，选择「恢复」。",
      text_4_0: "若要一次性恢复全部，请点击右上角的",
      text_4_1: "。",
      text_5_0: "在出现的菜单中，选择「全部恢复」。",
    },
    how_restore_delete_notes: {
      title: "如何从回收站永久删除笔记？",
      text_1_0: "打开「回收站」页面，长按一条笔记进入选择模式，然后选中要删除的那些。",
      text_2_0: "点击右上角的",
      text_2_1: "。",
      text_3_0: "在出现的菜单中，选择「删除」。",
      text_4_0: "若要一次性清空整个回收站，请点击右上角的",
      text_4_1: "。",
      text_5_0: "在出现的菜单中，选择「全部删除」。",
    },
    what_cloud_sync: {
      title: "什么是云同步？",
      text_1_0:
        "您可以连接自己的 Google Firebase 项目或自己的 FastMemo Server（运行在电脑、NAS、树莓派或 VPS 上）并启用同步，在各设备间同步笔记。没有 Fast Memo 中央服务器——您的数据只存在于您选择的地方。",
      text_2_0: "您的笔记在上传前会在设备上进行端到端加密，因此除您之外没有人能读取它们。",
      text_link: "阅读设置 Google Firebase 的分步指南 →",
      text_link_server: "阅读设置自己的 FastMemo Server 的指南 →",
    },
    what_conflict_copy: {
      title: "为什么有一条笔记标着「（冲突）」？",
      text_1_0:
        "如果同一条笔记在两台设备同步之前都被修改过，Fast Memo 会保留两个版本，而不是只选其中一个，因此您写的内容不会丢失。",
      text_2_0: "其中一个会变成标题末尾带有「（冲突）」的副本：比较两者，保留您需要的内容，然后删除另一个。",
    },
    what_encryption: {
      title: "我的笔记是如何加密的？",
      text_1_0: "云同步使用端到端加密。首次设置时您需要选择一个加密密码，设备会由此派生出保护笔记的密钥。",
      text_2_0:
        "该密钥永远不会离开您的设备，也不会存储在云端，因此即使有人能访问您的 Firebase 或服务器，没有您的密码也无法读取笔记内容。",
      text_3_0: "笔记内容会被加密；标题和日期保持可读，以便应用进行排序和同步。",
    },
    how_unlock_device: {
      title: "为什么每台设备都需要解锁？",
      text_1_0:
        "每台设备通过输入密码解锁加密一次。之后密钥会安全地存储在设备上（Keychain / Keystore），因此您无需在每次启动时重新输入。",
      text_2_0: "如果某台设备保持锁定，该设备上的同步将暂停，直到您解锁——这可以防止笔记被保存为无法读取的内容。",
    },
    forgot_password: {
      title: "我忘记了加密密码",
      text_1_0: "设置加密时，系统会向您显示一个一次性恢复密钥。请妥善保管。",
      text_2_0: "在解锁界面选择「忘记密码」，输入您的恢复密钥并设置新密码。不会丢失任何笔记。",
      text_3_0: "如果您同时丢失了密码和恢复密钥，云端笔记将无法被任何人解密——这正是端到端加密的意义。",
    },
    reset_encryption: {
      title: "重置加密会做什么？",
      text_1_0: "重置是最后的手段，用于密码和恢复密钥都丢失的情况。",
      text_2_0: "它会根据本设备上当前的笔记创建一套全新的加密，并替换云端副本。无法再被解密的旧云端笔记将被删除。",
      text_3_0: "您的本地笔记会被保留并重新上传，因此本设备不会丢失任何内容——但您的其他设备需要使用新密码重新解锁。",
    },
    quick_backup: {
      title: "什么是快速备份？",
      text_1_0: "在加密的设置、解锁和重置界面中，您会看到一个可选的「快速备份」按钮。",
      text_2_0:
        "它会直接从本设备导出一个受口令保护的笔记文件，独立于云端——在大规模同步或重置之前提供额外保障。无论如何，您的笔记始终保留在本设备上。",
    },
    what_secret_code: {
      title: "什么是密码？",
      text_1_0: "这是您首次打开应用时设置的密码，打开任何已锁定的笔记时都需要它。",
      text_2_0: "您可以随时在基本设置中更改它。",
    },
    what_import_export: {
      title: "什么是导入和导出？",
      text_1_0: "它们可以让您就在本设备上保存一份数据副本，或将其恢复回来。",
      text_2_0: "导出时，文件会保存到您选择的文件夹中。",
      text_3_0: "该文件始终是加密的——再次导入时需要您设置的口令。",
    },
    how_export_note: {
      title: "如何导出单条笔记？",
      text_1_0: "打开一条文本笔记，点击选项菜单并选择「导出」。",
      text_2_0: "然后选择您想要的格式：",
      text_3_0: "• 纯文本（.txt） — 只有文本，不含格式。",
      text_4_0: "• Markdown（.md） — 保留标题和基本格式。",
      text_5_0: "• PDF — 一份整洁的文档，可随时分享。",
      text_6_0: "文件会通过您的设备进行分享，因此您可以随意保存或发送它。",
    },
    what_wipe_data: {
      title: "擦除数据会做什么？",
      text_1_0: "它会一次性从本设备上移除您所有的笔记和分类。",
      text_2_0: "由于此操作无法撤销，系统会先要求您确认。",
      text_3_0: "确认后，所有内容都将被永久删除。",
    },
    what_note_creation: {
      title: "笔记创建设置有什么作用？",
      text_1_0: "它决定您点击主页上的 [+] 按钮时会发生什么。在设置 → 创建笔记中，您可以选择：",
      text_2_0: "• 简单 — [+] 创建一条文本笔记；其他类型请使用菜单。",
      text_3_0: "• 智能 — [+] 始终创建您设为常用的那种类型。",
      text_4_0: "• 自适应 — [+] 创建与您上次操作的笔记相同的类型。",
      text_5_0: "• 快速笔记栏 — 显示或隐藏主页底部的快速笔记栏。",
    },
    what_home_filters: {
      title: "主页筛选器是如何工作的？",
      text_1_0: "点击主页顶部的筛选图标，可以更改笔记的显示方式。",
      text_2_0: "• 排序方式 — 按创建日期或最后更新时间排序，升序或降序。",
      text_3_0:
        "• 搜索：在主页顶部的输入框中输入。它会在标题和每种笔记的内容中搜索，覆盖所有分类，不区分大小写和重音。输入多个词可找到同时包含这些词的笔记。受保护的笔记只能通过标题找到。",
      text_4_0:
        "• 标签：在笔记中的任意位置写一个前面带 # 的词（#工作）。在搜索框中输入 # 可查看您的标签，点击其中一个即可找到它的笔记。",
    },
    what_language: {
      title: "如何更改语言？",
      text_1_0: "打开基本设置，点击「语言」即可切换。",
      text_2_0: "您可以自动跟随设备的语言，或从可用的七种语言中选择一种：英语、意大利语、西班牙语、法语、德语、中文和日语。",
    },
    what_version_check: {
      title: "应用会检查更新吗？",
      text_1_0: "会的——当您打开 Fast Memo 时，它会悄悄检查是否有更新版本可用。",
      text_2_0: "有更新时，会显示一个「更新内容？」界面，告诉您有哪些变化。您也可以随时在设置中检查。",
      text_3_0:
        "在桌面应用中点击「安装」后，更新会自动下载并安装，然后应用会重新启动。在手机上，小的修复也可能自动送达，并在您下次打开应用时生效。",
    },
    what_report_problem: {
      title: "如何报告问题？",
      text_1_0: "前往设置 → 报告问题。",
      text_2_0: "选择一个主题，描述发生的情况，并可选择附上几张截图和您的设备信息，以帮助我们排查。",
      text_3_0: "每天可以提交一份报告。",
    },
    what_webhooks: {
      title: "什么是 Webhook？",
      text_1_0:
        "Webhook 面向高级用户：它们可以让 Fast Memo 在发生某些事件时通知另一个服务——例如创建、更新或删除笔记，更改分类，导出数据等等。",
      text_2_0: "每个操作都可以调用您指定的一个网址。您可以在设置 → 网络钩子中进行设置。",
      text_link: "阅读 Webhook 指南 →",
    },
    what_platforms: {
      title: "我可以在哪里使用 Fast Memo？",
      text_1_0: "Fast Memo 可在移动端和桌面端（Windows、macOS 和 Linux）使用，还有网页版。",
      text_2_0: "将每台设备连接到同一个 Google Firebase 项目或同一个 FastMemo Server，您的笔记就能在各处保持同步。",
    },
    what_mcp: {
      title: "有 MCP 服务器吗？",
      text_1_0:
        "仅限桌面应用：它让这台电脑上的 AI 代理（如 Claude Code、Codex、Claude Desktop 或 Cursor）搜索、读取和添加笔记。",
      text_2_0: "在你于 设置 → MCP 中开启之前，它一直是关闭的。在那里你还能找到用于连接代理的复制文本，以及每个工具的开关。",
      text_3_0: "锁定和隐藏的笔记不在代理的访问范围内：它们永远不会被找到或读取。",
      text_4_0: "开启“在后台继续运行”后，即使窗口关闭，代理也能访问 Fast Memo。",
      text_5_0: "代理读取的内容会发送给它所使用的模型的提供商。",
    },
    what_desktop_shortcuts: {
      title: "电脑上有键盘快捷键吗？",
      text_1_0: "有，在桌面应用中：",
      text_2_0: "• Ctrl/⌘+N — 新建笔记。",
      text_3_0: "• Ctrl/⌘+F — 搜索笔记，或在打开的文本笔记中查找文字。",
      text_4_0: "• Esc — 返回；在文本框中，第一次按 Esc 只会离开该文本框。",
      text_5_0: "• Ctrl/⌘+Enter — 保存快速笔记。",
      text_8_0:
        "用方向键浏览笔记，按 Enter 打开，右键点击笔记打开它的菜单，Ctrl/⌘ + 点击可选择多条。Ctrl/⌘ + P 打印文本笔记，Ctrl/⌘ 加 + 和 - 可调整缩放。你可以把图片粘贴或拖放到文本笔记中。",
      text_6_0:
        "在 Mac 上，菜单栏中也有相同的命令，以及其他笔记类型和导出/导入数据。关闭窗口后 Fast Memo 仍会继续运行：点击程序坞中的图标即可重新打开，或按 ⌘Q 退出。",
      text_7_0: "在 Windows 和 Linux 上，关闭窗口会退出 Fast Memo。",
    },
    what_ai_assistant: {
      title: "什么是 AI 助手？",
      text_1_0: "Fast Memo 包含一个完全在设备上运行的自托管 AI 助手。不会向外部服务器发送任何数据。",
      text_2_0: "要设置它，请前往设置 → AI助手，选择一个模型并下载。",
      text_3_0:
        "启用后，笔记编辑器中会出现一个星光按钮。根据笔记类型，点击它可以生成标题、总结（摘要会放在笔记顶部）、修正语法、缩短文本、将其翻译成您选择的语言、建议清单项目或建议分类。",
      text_4_0: "部分操作需要更大的模型：在设置 → AI助手中可以查看每个模型能做什么。",
      text_5_0: "它还能整理您的语音输入，并在此帮助页面中根据您自己的描述找到合适的主题。",
      text_6_0: "AI 可离线工作，并支持多种语言。",
      text_link: "阅读 AI 助手指南 →",
    },
  },
  report: {
    title: "报告问题",
    question: "问题的主题是什么？",
    topic: {
      crash: "崩溃",
      notes: "笔记",
      categories: "分类",
      cloud: "云",
      webhooks: "Webhooks",
      export_import: "导出/导入",
      translations: "翻译",
      suggestions: "建议",
      other: "其他",
    },
    descriptionPlaceholder: "请详细描述问题（必填）",
    deviceInfoCheckbox: "添加设备信息",
    attachments: "添加图片",
    sendReport: "发送报告",

    sent_message_1: "感谢您提交报告。",
    sent_message_2: "可以再次发送的时间：",

    attachments_limit: "附件限制：",
    loading: "加载中...",

    alwaysSent: "始终发送",
    deviceInfoText: "品牌、型号、云类型、应用图标。绝不包含笔记内容。",
    seeWhatIsSent: "查看发送的内容",
    whatIsSent: "发送的内容",
    shortDescription: "请补充你当时在做什么、期望发生什么：只有几个字很难理解。",
    email: "电子邮件（可选，用于回复你）",
    installCode: "此安装的代码：{{code}}",

    sent: {
      appVersion: "应用",
      os: "系统",
      osVersion: "系统版本",
      appLanguage: "应用语言",
      installId: "安装代码",
      brand: "品牌",
      modelName: "型号",
      deviceType: "类型",
      cloud: "云",
      appIcon: "应用图标",
      topics: "主题",
      descriptionLength: "描述（字符数）",
      images: "图片",
      email: "电子邮件",
    },

    messages: {
      email_invalid: {
        title: "请检查电子邮件",
        text: "电子邮件地址似乎不正确。",
      },
      fileNotFound: "无法读取该文件。",
      invalidType: "只能附加图片。",
      size: {
        title: "文件太大！",
        text: "图片总大小过大。请移除一张。",
      },
      success: {
        title: "成功！",
        text: "报告已成功发送。",
      },
      error: {
        title: "错误！",
        text: "无法发送报告。",
      },
      missing: {
        title: "缺少数据！",
        text: "请填写问题的主题和描述。",
      },
    },
  },

  /* popup */
  popup: {
    delete_category: "你想删除这个类别吗？\n您可以将笔记移动到'全部'类别",
    restore_single_note: "你想恢复这个笔记吗？",
    restore_notes: "你想恢复那些笔记吗？",
    delete_notes: "你想删除那些笔记吗",
    delete_note: "你想删除这条笔记吗？",
    delete_notes_perma: "你想永久删除那些笔记吗？",
    restore_all_notes: "你想恢复所有的笔记吗？",
    delete_all_notes_perma: "你想永久删除所有笔记吗？",
    select_one_option: "请选择一个选项",
    passphrase_wrong: "您输入的密码错误。",
    are_you_sure_wipe: "您确定要擦除数据吗？\n您将丢失所有创建的笔记和类别。",
    generic_success_description: "操作成功。",
  },

  // The macOS menu bar (Apple's own wording in each language).
  menu: {
    about: "关于 {{name}}",
    settings: "设置…",
    services: "服务",
    hide: "隐藏 {{name}}",
    hide_others: "隐藏其他",
    show_all: "全部显示",
    quit: "退出 {{name}}",
    file: "文件",
    new_note: "新建笔记",
    new_text: "新建文本笔记",
    new_todo: "新建列表",
    new_kanban: "新建看板",
    new_code: "新建代码笔记",
    export_import: "导出/导入数据…",
    close_window: "关闭窗口",
    edit: "编辑",
    undo: "撤销",
    redo: "重做",
    cut: "剪切",
    copy: "拷贝",
    paste: "粘贴",
    select_all: "全选",
    find: "查找…",
    view: "显示",
    zoom_in: "放大",
    zoom_out: "缩小",
    actual_size: "实际大小",
    fullscreen: "进入全屏幕",
    window: "窗口",
    minimize: "最小化",
    zoom: "缩放",
    help: "帮助",
    help_item: "{{name}} 帮助",
    tray_open: "打开 Fast Memo",
    tray_quit: "退出",
  },

  a11y: {
    whats_new: "此版本的新功能",
    prev_month: "上个月",
    next_month: "下个月",
    back: "返回",
    close: "关闭",
    save: "保存",
    previous: "上一个",
    next: "下一个",
    previous_match: "上一个匹配项",
    next_match: "下一个匹配项",
    sync_device: "同步此设备",
    remove_device: "移除设备",
    remove_attachment: "移除附件",
    start_over: "重新开始",
    delete_digit: "删除数字",
    new_note: "新建笔记",
    exit_selection: "退出选择",
    note_types: "选择笔记类型",
    organize_categories: "整理类别",
    delete_category: "删除类别",
    dictate: "听写",
    start_listening: "开始聆听",
    stop_listening: "停止聆听",
    clear_search: "清除搜索",
    tag_row: "标签 {{tag}}，笔记：{{count}}",
    delete_item: "删除项目",
    change_column_color: "更改列颜色",
    move_column_left: "向左移动列",
    move_column_right: "向右移动列",
    reorder: "重新排序",
    move_up: "上移",
    move_down: "下移",
    search_in_note: "在笔记中搜索",
    add_item: "添加项目",
    open_full_note: "以完整笔记打开",
    save_note: "保存笔记",
    list_menu: "列表选项",
    more_options: "更多选项",
    sort_filter: "排序和筛选",
    hide_keyboard: "隐藏键盘",
    open_guide: "打开指南",
    page: "第 {{page}} 页",
    item: "项目",
    image: {
      picture: "图片",
      small: "小",
      medium: "中",
      large: "大",
      full: "全宽",
      align_left: "左对齐",
      align_center: "居中",
      align_right: "右对齐",
    },
  },

  /* generic */
  All: "全部",
  delete_and_move: "删除和移动",
  delete_with_notes: "用笔记删除",
  ok: "好的",
  confirm: "他证实",
  cancel: "取消",
  delete: "删除",
  restore: "恢复",
  warning: "警告",
  error: "错误",
  import: "进口",
  export: "出口",
  retry: "重试",
  wipe: "全部擦除",
  wipeWithCloud: "擦除所有+云",
  loading: "加载中...",

  developeroptions: {
    title: "开发者选项",
    warning: "这些选项可能会影响特定笔记的云同步或应用性能。",
    unlimited_text_space: "无限文本空间",
    unlimited_text_space_desc: "当前限制：1 MB",
    unlimited_kanban_columns: "无限看板列",
    unlimited_kanban_columns_desc: "当前限制：10 列",
    unlimited_trash_time: "无限回收站时间",
    unlimited_trash_time_desc: "当前限制：30 天",
    change_app_icon: "更改应用图标",
    change_app_icon_desc: "主屏幕的季节图标",
    ai_eval: "AI 评估",
    ai_eval_desc: "在所选模型上运行固定文本：耗时和回答",
  },

  appicon: {
    title: "应用图标",
    default: "默认",
    halloween: "万圣节",
    christmas: "圣诞节",
    easter: "复活节",
    summer: "夏日",
    close_title: "更换图标",
    close_description: "应用新图标需要关闭 Fast Memo。请从主屏幕重新打开。",
    close_confirm: "更换并关闭",
    failed: "无法更换图标。",
    unavailable: "此设备不支持",
  },

  aieval: {
    title: "AI 评估",
    run: "全部运行",
    stop: "停止",
    share: "分享结果",
    progress: "已完成 {{done}} / {{total}}",
    load: "模型加载耗时 {{ms}} 毫秒",
    no_model: "请先在 AI 助手中下载此模型。",
    unavailable: "此处无法使用设备端 AI。",
    failed: "模型未能加载。",
  },

  /* toast */
  disconnected: "您已与 Cloud 断开连接",
  dataSynced: "数据已同步",
  noInternetConnection: "没有网络连接",
  devicesLimitReached: "超出设备限制",
  noteLimitReached: "已达到备注限制",
  developerModeActivated: "开发者模式已激活！",
  developerModeAlready: "开发者模式已处于活动状态",
  developerModeTaps: "还需点击 {{remaining}} 次以启用开发者模式",

  crash: {
    title: "出了点问题",
    text: "已保存的笔记仍在设备上。请重新打开应用；如果再次发生，请向我们发送报告。",
    reopen: "重新打开 Fast Memo",
    report: "发送报告",
    what: "你当时在做什么？",
    send: "发送",
    sending: "正在发送…",
    sent: "报告已发送",
    failed: "无法发送。请检查网络连接后重试。",
    code: "代码：{{code}}",
  },

  history: {
    current: "当前版本",
    today: "今天",
    yesterday: "昨天",
    reason: {
      ai: "AI 助手修改前",
      agent: "AI 代理修改前",
      sync: "同步前",
      edit: "编辑前",
      replace: "“全部替换”前",
      cleanup: "删除已完成项前",
      restore: "恢复前",
    },
    footer: "已保留的版本：{{count}}。仅保存在此设备上。",
    empty_title: "没有更早的版本",
    empty_text: "在 AI、代理、同步或重大修改改写这条笔记之前，Fast Memo 会保留一个版本。",
    restore: "恢复",
    close: "关闭",
    restored: "已恢复版本",
  },

  launch: {
    dictation_off: "语音识别已关闭：请在设置中开启",
  },
  widget: {
    new_list: "新建清单",
    dictate: "语音输入",
    set: "此笔记已显示在小组件中",
    removed: "已从小组件中移除",
    new_note: "新建笔记…",
    empty_title: "未选择笔记",
    empty_text: "打开一条笔记并选择“在小组件中显示”",
  },
  reminder: {
    channel: "提醒",
    notification_body: "提醒",
    notification_title: "提醒",
    notification_private: "你在一条受保护的笔记上有一个提醒",
    ask_sync_title: "一条笔记有提醒",
    ask_sync_text: "也在这部手机上提醒吗？",
    not_now: "以后再说",
    denied_title: "这部手机不会提醒",
    denied_text: "Fast Memo 的通知已关闭。提醒仍保留在笔记上，可以在你的其他手机上响起。",
    open_settings: "打开设置",
    exact_title: "准时提醒",
    exact_text: "要在准确的时间响起，Fast Memo 需要“闹钟和提醒”权限。没有它，Android 可能会延迟发送提醒，最多一小时。",
    late_note: "没有“闹钟和提醒”权限，提醒可能会延迟到达。",
    in_hour: "一小时后",
    tonight: "今晚",
    tomorrow: "明天早上",
    monday: "周一",
    choose: "选择日期和时间…",
    hours_field: "小时",
    minutes_field: "分钟",
    set: "设置",
    remove: "移除提醒",
    current: "已设置为 {{when}}",
    past: "请选择一个尚未过去的时间",
    card: "提醒：{{when}}",
    set_toast: "提醒已设置",
    removed_toast: "提醒已移除",
    desktop_note: "提醒会发送到拥有此笔记的手机上。",
  },
  share: {
    nothing: "Fast Memo 可以保存文本、链接和图片",
    saved: "你分享的内容在一条新笔记中",
  },
  empty: {
    notes_title: "还没有笔记",
    notes_text: "点按 + 写下第一条，或使用下方的快速笔记。",
    notes_text_no_quick: "点按 + 写下第一条。",
    category_title: "这里还什么都没有",
    category_text: "你在此类别中创建的笔记会显示在这里。",
    search_title: "没有找到笔记",
    search_text: "换个词试试。",
    trash_title: "回收站是空的",
    trash_text: "删除的笔记会在这里保留 {{days}} 天。",
    trash_text_unlimited: "删除的笔记会一直保留在这里，直到你将其移除。",
    categories_title: "还没有类别",
    categories_text: "点按 + 创建第一个类别。",
    list_title: "还没有项目",
    list_text: "点按 + 添加第一项。",
    list_text_read_only: "此列表没有项目。",
  },

  empty_title: "（无题）",
};

export default zh;
