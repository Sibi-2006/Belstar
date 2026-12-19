(() => {
  "use strict";

  const STORAGE_KEY = "ro_weekly_report_filler_v1";

  const BRANCHES = ["SIRKALI", "KOLLIDAM"];
  const SIX_DAYS = ["Saturday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

  const SHEETS = [
    {
      id: "summary",
      name: "RO's Weekly Summary",
      excelName: "RO's Weekly Summary",
      desc: "Daily summary of branches visited, RAT, LUC, OD, Risk alerts, NS & EWS, STR, and Collections amount.",
      columns: [
        { key: "Sl No", label: "Sl No", type: "number", auto: "slno" },
        { key: "Day's", label: "Day's", type: "select", options: SIX_DAYS },
        { key: "Date of Visit", label: "Date of Visit", type: "date", required: true },
        { key: "Zone", label: "Zone", type: "text", defaultKey: "zone" },
        { key: "Region", label: "Region", type: "text", defaultKey: "region" },
        { key: "Branch", label: "Branch", type: "select", options: BRANCHES, defaultKey: "branch" },
        { key: "No. of Branch visited", label: "No. of Branch visited", type: "number", defaultVal: 1 },
        { key: "RAT", label: "RAT", type: "number", defaultVal: 0, sum: true },
        { key: "LUC", label: "LUC", type: "number", defaultVal: 0, sum: true },
        { key: "OD ", label: "OD", type: "number", defaultVal: 0, sum: true },
        { key: "Count of Risk alerts", label: "Count of Risk alerts", type: "number", defaultVal: 0, sum: true },
        { key: "NS & EWS", label: "NS & EWS", type: "number", defaultVal: 0, sum: true },
        { key: "STR", label: "STR", type: "number", defaultVal: 0, sum: true },
        { key: "Collections amount", label: "Collections amount", type: "number", defaultVal: 0, sum: true }
      ]
    },
    {
      id: "rat",
      name: "RAT",
      excelName: "RAT",
      desc: "Risk Assessment Tool — loan application approvals, rejections, and verification remarks.",
      columns: [
        { key: "Date", label: "Date", type: "date" },
        { key: "State", label: "State", type: "text", defaultKey: "state" },
        { key: "Zone", label: "Zone", type: "text", defaultKey: "zone" },
        { key: "Region", label: "Region", type: "text", defaultKey: "region" },
        { key: "Branch", label: "Branch", type: "select", options: BRANCHES, defaultKey: "branch" },
        { key: "Risk Officers Name", label: "Risk Officers Name", type: "text", defaultKey: "officer" },
        { key: "Employee ID", label: "Employee ID", type: "text", defaultKey: "empid" },
        { key: "Loan Application Number", label: "Loan Application Number", type: "text" },
        { key: "Approved/Rejected", label: "Approved/Rejected", type: "select", options: ["APPROVED", "REJECTED"] },
        { key: "Rejected Remarks", label: "Rejected Remarks", type: "textarea", span: "full" }
      ]
    },
    {
      id: "luc",
      name: "LUC",
      excelName: "LUC",
      desc: "Loan Utilization Check — match/mismatch verification and customer usage remarks.",
      columns: [
        { key: "Date", label: "Date", type: "date" },
        { key: "State", label: "State", type: "text", defaultKey: "state" },
        { key: "Zone", label: "Zone", type: "text", defaultKey: "zone" },
        { key: "Region", label: "Region", type: "text", defaultKey: "region" },
        { key: "Branch", label: "Branch", type: "select", options: BRANCHES, defaultKey: "branch" },
        { key: "Risk Officers Name-RRMs Name", label: "Risk Officers Name-RRMs Name", type: "text", defaultKey: "officer" },
        { key: "EMP ID", label: "EMP ID", type: "text", defaultKey: "empid" },
        { key: "LOAN ID ", label: "LOAN ID", type: "text" },
        { key: "Match-Mismatch", label: "Match-Mismatch", type: "select", options: ["MATCH", "MISMATCH"] },
        { key: "REMARKS", label: "REMARKS", type: "textarea", span: "full" }
      ]
    },
    {
      id: "od",
      name: "OD",
      excelName: "OD ",
      desc: "Overdue (OD) visits — category, visit remarks, and PTP date / collection amount.",
      columns: [
        { key: "Date", label: "Date", type: "date" },
        { key: "State", label: "State", type: "text", defaultKey: "state" },
        { key: "Zone", label: "Zone", type: "text", defaultKey: "zone" },
        { key: "Region", label: "Region", type: "text", defaultKey: "region" },
        { key: "Branch", label: "Branch", type: "select", options: BRANCHES, defaultKey: "branch" },
        { key: "Risk Officers Name/RRMs Name", label: "Risk Officers Name/RRMs Name", type: "text", defaultKey: "officer" },
        { key: "EMP ID", label: "EMP ID", type: "text", defaultKey: "empid" },
        { key: "LOAN NUMBER ", label: "LOAN NUMBER", type: "text" },
        { key: "Category", label: "Category", type: "text" },
        { key: "Only PTPs/  Collection amount if any", label: "Only PTPs / Collection amount if any", type: "text" },
        { key: "Visit remarks", label: "Visit remarks", type: "textarea", span: "full" }
      ]
    },
    {
      id: "risk_alerts",
      name: "Risk alerts",
      excelName: "Risk alerts",
      desc: "Detailed risk alert log (30 columns grouped by Alert Info, Location, Observation, and Action).",
      columns: [
        { section: "Alert Details" },
        { key: "SI NO", label: "SI NO", type: "number", auto: "slno" },
        { key: "Alert control No", label: "Alert control No", type: "text" },
        { key: "Start Date", label: "Start Date", type: "date" },
        { key: "End Date", label: "End Date", type: "date" },
        { key: "Alert Reported Date", label: "Alert Reported Date", type: "date" },
        { key: "Alert Category", label: "Alert Category", type: "text" },
        { section: "Location & Hierarchy" },
        { key: "Circle", label: "Circle", type: "text" },
        { key: "Circle Heads", label: "Circle Heads", type: "text" },
        { key: "Zonal Head", label: "Zonal Head", type: "text" },
        { key: "Zone", label: "Zone", type: "text", defaultKey: "zone" },
        { key: "State", label: "State", type: "text", defaultKey: "state" },
        { key: "Region", label: "Region", type: "text", defaultKey: "region" },
        { key: "Branch", label: "Branch", type: "select", options: BRANCHES, defaultKey: "branch" },
        { key: "Branch Type", label: "Branch Type", type: "text" },
        { key: "Audit centre", label: "Audit centre", type: "text" },
        { section: "Officer & Observation" },
        { key: "Risk Officer Name", label: "Risk Officer Name", type: "text", defaultKey: "officer" },
        { key: "ID", label: "ID", type: "text", defaultKey: "empid" },
        { key: "Department", label: "Department", type: "text" },
        { key: "Employee Name", label: "Employee Name", type: "text" },
        { key: "Observation", label: "Observation", type: "textarea", span: "2" },
        { key: "Alert Summary", label: "Alert Summary", type: "textarea", span: "2" },
        { section: "Response & Action" },
        { key: "Response from Concern Department", label: "Response from Concern Department", type: "textarea", span: "2" },
        { key: "Previous Staff Action Report", label: "Previous Staff Action Report", type: "textarea", span: "2" },
        { key: "Supporting Documents", label: "Supporting Documents", type: "text" },
        { key: "Response Status", label: "Response Status", type: "text" },
        { key: "Date of Received", label: "Date of Received", type: "date" },
        { key: "Alert Status", label: "Alert Status", type: "text" },
        { key: "Action Taken", label: "Action Taken", type: "text" },
        { key: "Action", label: "Action", type: "text" },
        { key: "Risk Manager", label: "Risk Manager", type: "text" }
      ]
    },
    {
      id: "ews",
      name: "EWS",
      excelName: "EWS",
      desc: "Early Warning Signals — investigation remarks and visit categories.",
      columns: [
        { key: "State", label: "State", type: "text", defaultKey: "state" },
        { key: "Zone", label: "Zone", type: "text", defaultKey: "zone" },
        { key: "Region", label: "Region", type: "text", defaultKey: "region" },
        { key: "Branch", label: "Branch", type: "select", options: BRANCHES, defaultKey: "branch" },
        { key: "Risk Officers Name/RRMs Name", label: "Risk Officers Name/RRMs Name", type: "text", defaultKey: "officer" },
        { key: "Emp ID", label: "Emp ID", type: "text", defaultKey: "empid" },
        { key: "Loan Number", label: "Loan Number", type: "text" },
        { key: "Category of visits", label: "Category of visits", type: "text" },
        { key: "Date", label: "Date", type: "date" },
        { key: "Investigation remarks", label: "Investigation remarks", type: "textarea", span: "full" }
      ]
    },
    {
      id: "ns",
      name: "NS",
      excelName: "NS",
      desc: "Non-Starter (NS) loan records (45 columns grouped into 4 sections).",
      columns: [
        { section: "Branch & Location" },
        { key: "Branch Model", label: "Branch Model", type: "text" },
        { key: "Name of the State", label: "Name of the State", type: "text", defaultKey: "state" },
        { key: "Name of the Region", label: "Name of the Region", type: "text", defaultKey: "region" },
        { key: "Branch Name", label: "Branch Name", type: "select", options: BRANCHES, defaultKey: "branch" },
        { key: "ClusterName", label: "ClusterName", type: "text" },
        { key: "Village Name", label: "Village Name", type: "text" },
        { key: "SHG / JLG Group ID", label: "SHG / JLG Group ID", type: "text" },
        { key: "Group Name", label: "Group Name", type: "text" },
        { section: "Member & KYC Details" },
        { key: "Unique Member ID", label: "Unique Member ID", type: "text" },
        { key: "Member Name / Customer name", label: "Member Name / Customer name", type: "text" },
        { key: "Member Date of Birth", label: "Member Date of Birth", type: "date" },
        { key: "Member Age", label: "Member Age", type: "number" },
        { key: "Customer Mobile Number", label: "Customer Mobile Number", type: "text" },
        { key: "Primary KYC Type", label: "Primary KYC Type", type: "text" },
        { key: "Primary KYC ID", label: "Primary KYC ID", type: "text" },
        { key: "Address 1", label: "Address 1", type: "text" },
        { key: "Address 2", label: "Address 2", type: "text" },
        { key: "Address 3", label: "Address 3", type: "text" },
        { key: "Pin Code", label: "Pin Code", type: "text" },
        { key: "Nominee name belongs to customer", label: "Nominee name belongs to customer", type: "text" },
        { section: "Loan Details" },
        { key: "Unique Loan No.", label: "Unique Loan No.", type: "text" },
        { key: "Loan cycle", label: "Loan cycle", type: "number" },
        { key: "Loan disbursement date", label: "Loan disbursement date", type: "date" },
        { key: "Loan disbursed amount", label: "Loan disbursed amount", type: "number" },
        { key: "First Instalment Date", label: "First Instalment Date", type: "date" },
        { key: "Maturity Date", label: "Maturity Date", type: "date" },
        { key: "Revised No. of. Installments", label: "Revised No. of. Installments", type: "number" },
        { key: "Remaining Instalments", label: "Remaining Instalments", type: "number" },
        { key: "Rate of Interest charged to customer", label: "Rate of Interest charged to customer", type: "number" },
        { key: "Purpose of the loan disbursed", label: "Purpose of the loan disbursed", type: "text" },
        { key: "Product Description", label: "Product Description", type: "text" },
        { key: "Field officer / Sales officer / credit officer name", label: "Field / Sales / Credit officer name", type: "text" },
        { key: "Employee ID", label: "Employee ID", type: "text", defaultKey: "empid" },
        { section: "Financials & Status" },
        { key: "Total Principal Collected as on Reporting date", label: "Total Principal Collected", type: "number" },
        { key: "Total Interest Collected as on Reporting date", label: "Total Interest Collected", type: "number" },
        { key: "Total Morat Interest Collected as on Reporting date", label: "Total Morat Interest Collected", type: "number" },
        { key: "Principal outstanding as on reporting date", label: "Principal outstanding", type: "number" },
        { key: "Days Past Due", label: "Days Past Due", type: "number" },
        { key: "Standard / NPA / Doubtful / Loss assets", label: "Standard / NPA / Doubtful / Loss assets", type: "text" },
        { key: "OD Amount", label: "OD Amount", type: "number" },
        { key: "EMI amount", label: "EMI amount", type: "number" },
        { key: "Loan Status", label: "Loan Status", type: "text" },
        { key: "EMI Status", label: "EMI Status", type: "text" },
        { key: "DPD Category", label: "DPD Category", type: "text" },
        { key: "Remarks", label: "Remarks", type: "textarea", span: "full" }
      ]
    },
    {
      id: "negative_area",
      name: "Negative Area name",
      excelName: "Negative Area name",
      desc: "List of identified negative areas by branch.",
      columns: [
        { key: "State", label: "State", type: "text", defaultKey: "state" },
        { key: "Zone", label: "Zone", type: "text", defaultKey: "zone" },
        { key: "Region", label: "Region", type: "text", defaultKey: "region" },
        { key: "Branch", label: "Branch", type: "select", options: BRANCHES, defaultKey: "branch" },
        { key: "Negative area name", label: "Negative area name", type: "text", span: "2" }
      ]
    },
    {
      id: "ring_leaders",
      name: "Ring Leaders Information",
      excelName: "Ring Leaders Information",
      desc: "Ring leader names, mobile numbers, and visit remarks.",
      columns: [
        { key: "State", label: "State", type: "text", defaultKey: "state" },
        { key: "Zone", label: "Zone", type: "text", defaultKey: "zone" },
        { key: "Region", label: "Region", type: "text", defaultKey: "region" },
        { key: "Branch", label: "Branch", type: "select", options: BRANCHES, defaultKey: "branch" },
        { key: "Ring leader Name", label: "Ring leader Name", type: "text" },
        { key: "Mob number", label: "Mob number", type: "text" },
        { key: "Visit remarks", label: "Visit remarks", type: "textarea", span: "full" }
      ]
    },
    {
      id: "other_obs",
      name: "Other observations",
      excelName: "Other observations",
      desc: "Critical findings, political threats, recurring locality incidents, and anticipated risks.",
      columns: [
        { key: "State", label: "State", type: "text", defaultKey: "state" },
        { key: "Zone", label: "Zone", type: "text", defaultKey: "zone" },
        { key: "Region", label: "Region", type: "text", defaultKey: "region" },
        { key: "Branch", label: "Branch", type: "select", options: BRANCHES, defaultKey: "branch" },
        { key: "Critical findings if any, in brief", label: "Critical findings if any, in brief", type: "textarea", span: "2" },
        { key: "Political threats", label: "Political threats", type: "textarea", span: "2" },
        { key: "Recurring incidents in branch locality", label: "Recurring incidents in branch locality", type: "textarea", span: "2" },
        { key: "Anticipated risks if any", label: "Anticipated risks if any", type: "textarea", span: "2" }
      ]
    }
  ];

  const DEFAULT_PROFILE = {
    state: "TAMILNADU",
    zone: "CHIDAMBARAM",
    region: "CHIDAMBARAM",
    branch: "SIRKALI",
    branches: "SIRKALI, KOLLIDAM",
    officer: "SELVAKUMAR",
    empid: "E036381"
  };

  function getBranchesList() {
    const raw = (state && state.defaults && state.defaults.branches) || DEFAULT_PROFILE.branches;
    const list = String(raw)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    return list.length > 0 ? list : BRANCHES;
  }

  // App state
  let state = loadState();
  let activeSheetId = SHEETS[0].id;
  let editingIndex = null;
  let searchQuery = "";
  let branchFilter = "ALL";
  let dateFilter = "ALL";
  let sortMode = "default";
  let lastUsedDate = {};
  let lastDeleted = null;
  let lastGeneratedAt = "";
  const CUSTOM_TPL_KEY = "belstar_custom_remarks_v1";
  const THEME_KEY = "belstar_theme_v1";
  let customTemplates = loadCustomTemplates();

  function loadCustomTemplates() {
    try {
      const raw = localStorage.getItem(CUSTOM_TPL_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCustomTemplates() {
    try {
      localStorage.setItem(CUSTOM_TPL_KEY, JSON.stringify(customTemplates));
    } catch { }
  }

  const CORE_SHEETS = new Set(["summary", "rat", "luc", "od"]);
  const LOAN_KEYS = {
    rat: "Loan Application Number",
    luc: "LOAN ID ",
    od: "LOAN NUMBER "
  };
  const REMARK_TEMPLATES = {
    rat: {
      field: "Rejected Remarks",
      items: [
        "Customer and her husband all KYC documents verification done; take loan for house renovation work related usage.",
        "Customer and her husband all KYC documents verification done; take loan for gold loan takeover related usage.",
        "Customer stay at rental house; our staff updated to own house.",
        "Customer and husband name/DOB mismatch at Aadhaar and Voter ID; CIBIL not checked."
      ]
    },
    luc: {
      field: "REMARKS",
      items: [
        "Customer told to take loan for medical treatment related usage.",
        "Customer told to take loan for business related usage."
      ]
    },
    od: {
      field: "Visit remarks",
      items: [
        "Customer told low income source; next week take commitment.",
        "Due to lack of sufficient income in the family, unable to pay the installment amount."
      ]
    }
  };

  // DOM refs
  const sheetNavEl = document.getElementById("sheet-nav");
  const activeSheetTitleEl = document.getElementById("active-sheet-title");
  const activeSheetDescEl = document.getElementById("active-sheet-desc");
  const sheetHeaderActionsEl = document.getElementById("sheet-header-actions");
  const formTitleEl = document.getElementById("form-title");
  const entryFormEl = document.getElementById("entry-form");
  const formFieldsEl = document.getElementById("form-fields");
  const btnSubmitEl = document.getElementById("btn-submit");
  const btnCancelEditEl = document.getElementById("btn-cancel-edit");
  const btnApplyDefaultsEl = document.getElementById("btn-apply-defaults");
  const btnClearFormEl = document.getElementById("btn-clear-form");
  const rowCountBadgeEl = document.getElementById("row-count-badge");
  const kpiStripEl = document.getElementById("kpi-strip");
  const branchChipsEl = document.getElementById("branch-chips");
  const dateFilterEl = document.getElementById("date-filter");
  const sortSelectEl = document.getElementById("sort-select");
  const searchInputEl = document.getElementById("search-input");
  const tableHeadEl = document.getElementById("table-head");
  const tableBodyEl = document.getElementById("table-body");
  const tableFootEl = document.getElementById("table-foot");
  const emptyStateEl = document.getElementById("empty-state");
  const saveStatusEl = document.getElementById("save-status");
  const toastEl = document.getElementById("toast");

  // Modal refs
  const defaultsModalEl = document.getElementById("defaults-modal");

  function createEmptyData() {
    const data = {};
    SHEETS.forEach((s) => {
      data[s.id] = [];
    });
    return data;
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        const data = createEmptyData();
        SHEETS.forEach((s) => {
          if (Array.isArray(parsed.data?.[s.id])) data[s.id] = parsed.data[s.id];
        });
        const defaults = { ...DEFAULT_PROFILE, ...(parsed.defaults || {}) };
        if (defaults.branch === "SRIKALI") defaults.branch = "SIRKALI";
        return {
          defaults,
          data
        };
      }
    } catch {
      // Ignore storage errors
    }
    return {
      defaults: { ...DEFAULT_PROFILE },
      data: createEmptyData()
    };
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      const now = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
      saveStatusEl.textContent = `Saved locally at ${now}`;
    } catch {
      saveStatusEl.textContent = "Could not save locally";
    }
  }

  function showToast(msg, undoCallback = null) {
    toastEl.innerHTML = "";
    const span = document.createElement("span");
    span.textContent = msg;
    toastEl.appendChild(span);

    if (undoCallback) {
      const undoBtn = document.createElement("button");
      undoBtn.type = "button";
      undoBtn.className = "toast-undo-btn";
      undoBtn.textContent = "Undo";
      undoBtn.addEventListener("click", () => {
        undoCallback();
        toastEl.classList.add("hidden");
      });
      toastEl.appendChild(undoBtn);
    }

    toastEl.classList.remove("hidden");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => toastEl.classList.add("hidden"), undoCallback ? 5000 : 2800);
  }

  function getActiveSheet() {
    return SHEETS.find((s) => s.id === activeSheetId) || SHEETS[0];
  }

  function getDataColumns(sheet) {
    return sheet.columns.filter((c) => !c.section);
  }

  function toExcelDate(isoDate) {
    if (!isoDate) return "";
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(isoDate);
    if (!m) return isoDate;
    return `${m[3]}.${m[2]}.${m[1]}`;
  }

  function fromExcelDate(val) {
    if (!val) return "";
    const s = String(val).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(s)) return s;
    const dot = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(s);
    if (dot) {
      return `${dot[3]}-${dot[2].padStart(2, "0")}-${dot[1].padStart(2, "0")}`;
    }
    const slash = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(s);
    if (slash) {
      return `${slash[3]}-${slash[1].padStart(2, "0")}-${slash[2].padStart(2, "0")}`;
    }
    return s;
  }

  function renderNav() {
    sheetNavEl.innerHTML = "";
    SHEETS.forEach((sheet) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "sheet-nav-btn" + (sheet.id === activeSheetId ? " active" : "");
      const count = state.data[sheet.id].length;
      btn.innerHTML = `<span class="sheet-nav-name">${escapeHtml(sheet.name)}</span><span class="count-pill">${count}</span>`;
      btn.addEventListener("click", () => {
        activeSheetId = sheet.id;
        editingIndex = null;
        searchQuery = "";
        branchFilter = "ALL";
        dateFilter = "ALL";
        sortMode = "default";
        if (sortSelectEl) sortSelectEl.value = "default";
        searchInputEl.value = "";
        renderAll();
      });
      sheetNavEl.appendChild(btn);
    });
  }

  function renderHeader() {
    const sheet = getActiveSheet();
    activeSheetTitleEl.textContent = sheet.name;
    activeSheetDescEl.textContent = sheet.desc;
    sheetHeaderActionsEl.innerHTML = "";

    if (sheet.id === "summary") {
      if (lastGeneratedAt) {
        const badge = document.createElement("span");
        badge.className = "last-gen-badge";
        badge.textContent = `Last generated: ${lastGeneratedAt}`;
        sheetHeaderActionsEl.appendChild(badge);
      }
      const genBtn = document.createElement("button");
      genBtn.type = "button";
      genBtn.className = "btn btn-primary btn-sm";
      genBtn.textContent = "Generate Summary";
      genBtn.title = "Generate date-wise summary from other sheets (Saturday to Friday)";
      genBtn.addEventListener("click", () => {
        showLoader("Generating 6-day weekly summary...", 550, generateSummary);
      });
      sheetHeaderActionsEl.appendChild(genBtn);

      const shareBtn = document.createElement("button");
      shareBtn.type = "button";
      shareBtn.className = "btn btn-secondary btn-sm";
      shareBtn.textContent = "Share Summary";
      shareBtn.title = "Share weekly summary text via WhatsApp / Email or copy to clipboard";
      shareBtn.addEventListener("click", shareSummaryText);
      sheetHeaderActionsEl.appendChild(shareBtn);
    }
  }

  function renderForm(rowValues = null) {
    const sheet = getActiveSheet();
    formFieldsEl.innerHTML = "";

    const isEditing = editingIndex !== null;
    formTitleEl.textContent = isEditing ? `Edit Entry #${editingIndex + 1}` : `Add New Entry — ${sheet.name}`;
    btnSubmitEl.textContent = isEditing ? "Update Row" : "Add Row";
    btnCancelEditEl.classList.toggle("hidden", !isEditing);

    const nextSlNo = state.data[sheet.id].length + 1;

    sheet.columns.forEach((col) => {
      if (col.section) {
        const div = document.createElement("div");
        div.className = "section-divider";
        div.textContent = col.section;
        formFieldsEl.appendChild(div);
        return;
      }

      const field = document.createElement("div");
      field.className = "field" + (col.span === "full" ? " span-full" : col.span === "2" ? " span-2" : "");

      const id = `field-${sheet.id}-${col.key.replace(/[^a-zA-Z0-9]/g, "_")}`;
      const label = document.createElement("label");
      label.htmlFor = id;
      label.textContent = col.label;
      field.appendChild(label);

      let input;
      if (col.type === "select") {
        input = document.createElement("select");
        const emptyOpt = document.createElement("option");
        emptyOpt.value = "";
        emptyOpt.textContent = "-- Select --";
        input.appendChild(emptyOpt);
        const opts = (col.key === "Branch" || col.key === "Branch Name")
          ? getBranchesList()
          : (col.options || []);
        opts.forEach((optVal) => {
          const opt = document.createElement("option");
          opt.value = optVal;
          opt.textContent = optVal;
          input.appendChild(opt);
        });
      } else if (col.type === "textarea") {
        input = document.createElement("textarea");
      } else {
        input = document.createElement("input");
        input.type = col.type === "number" ? "number" : col.type === "date" ? "date" : "text";
        if (col.type === "number") input.step = "any";
      }

      input.id = id;
      input.name = col.key;
      if (col.required || col.type === "date") {
        input.required = true;
      }

      let value = "";
      if (rowValues) {
        value = rowValues[col.key] ?? "";
        if (col.type === "date") value = fromExcelDate(value);
      } else if (col.type === "date" && lastUsedDate[sheet.id] && CORE_SHEETS.has(sheet.id)) {
        value = lastUsedDate[sheet.id];
      } else if (col.auto === "slno") {
        value = nextSlNo;
      } else if (col.defaultKey && state.defaults[col.defaultKey]) {
        value = state.defaults[col.defaultKey];
      } else if (col.defaultVal !== undefined) {
        value = col.defaultVal;
      }

      input.value = value;

      // Auto-select Day's when Date of Visit changes in summary sheet
      if (sheet.id === "summary" && col.key === "Date of Visit") {
        input.addEventListener("change", () => {
          if (!input.value) return;
          const d = new Date(input.value + "T00:00:00");
          if (!isNaN(d.getTime())) {
            const dayName = d.toLocaleDateString("en-US", { weekday: "long" });
            const dayEl = entryFormEl.elements["Day's"];
            if (dayEl) dayEl.value = dayName;
          }
        });
      }

      field.appendChild(input);

      // Add one-tap remark template chips (built-in + custom saved) for RAT, LUC, OD
      const tpl = REMARK_TEMPLATES[sheet.id];
      if (tpl && tpl.field === col.key) {
        const chipWrap = document.createElement("div");
        chipWrap.className = "remark-chips";
        const builtIn = tpl.items;
        const custom = customTemplates[sheet.id] || [];
        const allItems = [...builtIn, ...custom];
        builtIn.forEach((text) => {
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "remark-chip";
          btn.textContent = text.length > 52 ? text.slice(0, 50) + "…" : text;
          btn.title = text;
          btn.addEventListener("click", () => {
            input.value = text;
            input.focus();
          });
          chipWrap.appendChild(btn);
        });
        custom.forEach((text, cIdx) => {
          const wrap = document.createElement("span");
          wrap.className = "remark-chip-wrap";
          const btn = document.createElement("button");
          btn.type = "button";
          btn.className = "remark-chip";
          btn.textContent = text.length > 48 ? text.slice(0, 46) + "…" : text;
          btn.title = text;
          btn.addEventListener("click", () => {
            input.value = text;
            input.focus();
          });
          const del = document.createElement("button");
          del.type = "button";
          del.className = "remark-chip-del";
          del.textContent = "×";
          del.title = "Remove saved remark";
          del.addEventListener("click", () => {
            customTemplates[sheet.id].splice(cIdx, 1);
            saveCustomTemplates();
            renderForm(editingIndex !== null ? state.data[activeSheetId][editingIndex] : null);
            showToast("Custom remark removed.");
          });
          wrap.appendChild(btn);
          wrap.appendChild(del);
          chipWrap.appendChild(wrap);
        });

        const addBtn = document.createElement("button");
        addBtn.type = "button";
        addBtn.className = "remark-chip add-chip";
        addBtn.textContent = "+ Save Remark";
        addBtn.title = "Save the current remark text as a reusable chip";
        addBtn.addEventListener("click", () => {
          const val = input.value.trim();
          if (!val) {
            showToast("Type a remark first, then tap + Save Remark.");
            return;
          }
          if (!customTemplates[sheet.id]) customTemplates[sheet.id] = [];
          if (!allItems.includes(val)) {
            customTemplates[sheet.id].push(val);
            saveCustomTemplates();
            renderForm(editingIndex !== null ? state.data[activeSheetId][editingIndex] : null);
            showToast("Custom remark saved!");
          } else {
            showToast("Remark already saved as a chip.");
          }
        });
        chipWrap.appendChild(addBtn);

        field.appendChild(chipWrap);
      }

      formFieldsEl.appendChild(field);
    });
  }

  function readFormValues() {
    const sheet = getActiveSheet();
    const cols = getDataColumns(sheet);
    const record = {};
    cols.forEach((col) => {
      const el = entryFormEl.elements[col.key];
      if (!el) return;
      let val = el.value.trim();
      if (col.type === "date" && val) {
        val = toExcelDate(val);
      } else if (col.type === "number" && val !== "") {
        val = Number(val);
      }
      record[col.key] = val;
    });
    return record;
  }

  function renderTable() {
    const sheet = getActiveSheet();
    const cols = getDataColumns(sheet);
    const rows = state.data[sheet.id];

    const q = searchQuery.trim().toLowerCase();
    const showBranchChips = CORE_SHEETS.has(sheet.id);
    if (branchChipsEl) {
      branchChipsEl.classList.toggle("hidden", !showBranchChips);
      branchChipsEl.querySelectorAll(".chip").forEach((c) => {
        c.classList.toggle("active", c.dataset.branch === branchFilter);
      });
    }

    function shareSummaryText() {
      const ratTotal = state.data.rat.length;
      const ratApp = state.data.rat.filter((r) => String(r["Approved/Rejected"] || "").toUpperCase() === "APPROVED").length;
      const ratRej = state.data.rat.filter((r) => String(r["Approved/Rejected"] || "").toUpperCase() === "REJECTED").length;
      const lucTotal = state.data.luc.length;
      const lucMis = state.data.luc.filter((r) => String(r["Match-Mismatch"] || "").toUpperCase() === "MISMATCH").length;
      const odTotal = state.data.od.length;

      const lines = [
        "Belstar Weekly Report Summary",
        `Officer: ${state.defaults.officer || "-"} (${state.defaults.empid || "-"})`,
        `RAT: ${ratTotal} (Approved: ${ratApp}, Rejected: ${ratRej})`,
        `LUC: ${lucTotal} (Mismatch: ${lucMis})`,
        `OD Visits: ${odTotal}`
      ];
      const text = lines.join("\n");

      const fallbackCopy = () => {
        const ta = document.createElement("textarea");
        ta.value = text;
        ta.setAttribute("readonly", "");
        ta.style.position = "fixed";
        ta.style.opacity = "0";
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        let copied = false;
        try {
          copied = document.execCommand("copy");
        } catch { }
        document.body.removeChild(ta);
        if (copied) {
          showToast("Summary copied to clipboard!");
        } else {
          window.prompt("Copy this summary:", text);
        }
      };

      if (navigator.share) {
        navigator.share({ title: "Belstar Weekly Report Summary", text }).catch(() => fallbackCopy());
      } else if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text)
          .then(() => showToast("Summary copied to clipboard!"))
          .catch(() => fallbackCopy());
      } else {
        fallbackCopy();
      }
    }

    if (dateFilterEl) {
      dateFilterEl.addEventListener("change", () => {
        dateFilter = dateFilterEl.value;
        renderTable();
      });
    }

    const scrollTopBtnEl = document.getElementById("btn-scroll-top");
    if (scrollTopBtnEl) {
      window.addEventListener("scroll", () => {
        scrollTopBtnEl.classList.toggle("hidden", window.scrollY < 260);
      }, { passive: true });
      scrollTopBtnEl.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    if (sortSelectEl) {
      sortSelectEl.classList.toggle("hidden", !showBranchChips);
      sortSelectEl.value = sortMode;
    }

    const dateColForFilter = cols.find((c) => c.type === "date");
    if (dateFilterEl) {
      if (showBranchChips && dateColForFilter) {
        const uniqueDates = Array.from(
          new Set(rows.map((r) => String(r[dateColForFilter.key] || "").trim()).filter(Boolean))
        ).sort((a, b) => fromExcelDate(a).localeCompare(fromExcelDate(b)));
        if (dateFilter !== "ALL" && !uniqueDates.includes(dateFilter)) dateFilter = "ALL";
        dateFilterEl.innerHTML = `<option value="ALL">All Dates</option>` +
          uniqueDates.map((d) => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join("");
        dateFilterEl.value = dateFilter;
        dateFilterEl.classList.remove("hidden");
      } else {
        dateFilterEl.classList.add("hidden");
      }
    }

    const filtered = rows
      .map((row, idx) => ({ row, idx }))
      .filter(({ row }) => {
        if (showBranchChips && branchFilter !== "ALL") {
          const br = String(row["Branch"] ?? "").toUpperCase();
          if (!br.includes(branchFilter)) return false;
        }
        if (showBranchChips && dateFilter !== "ALL" && dateColForFilter) {
          if (String(row[dateColForFilter.key] || "").trim() !== dateFilter) return false;
        }
        if (!q) return true;
        return cols.some((c) => String(row[c.key] ?? "").toLowerCase().includes(q));
      });

    if (showBranchChips && sortMode !== "default") {
      const dateCol = cols.find((c) => c.type === "date");
      filtered.sort((a, b) => {
        if (sortMode === "branch") {
          return String(a.row["Branch"] || "").localeCompare(String(b.row["Branch"] || ""));
        }
        if (dateCol) {
          const da = fromExcelDate(a.row[dateCol.key] || "");
          const db = fromExcelDate(b.row[dateCol.key] || "");
          return sortMode === "date-desc" ? db.localeCompare(da) : da.localeCompare(db);
        }
        return 0;
      });
    }

    rowCountBadgeEl.textContent = (q || (showBranchChips && branchFilter !== "ALL"))
      ? `${filtered.length} / ${rows.length}`
      : String(rows.length);

    // Header
    tableHeadEl.innerHTML = "";
    const trHead = document.createElement("tr");
    const thAction = document.createElement("th");
    thAction.textContent = "Actions";
    trHead.appendChild(thAction);

    cols.forEach((col) => {
      const th = document.createElement("th");
      th.textContent = col.label;
      trHead.appendChild(th);
    });
    tableHeadEl.appendChild(trHead);

    // Body
    tableBodyEl.innerHTML = "";
    emptyStateEl.classList.toggle("hidden", filtered.length > 0);

    filtered.forEach(({ row, idx }) => {
      const tr = document.createElement("tr");

      const tdAct = document.createElement("td");
      tdAct.dataset.label = "Actions";
      tdAct.className = "actions-cell";
      tdAct.innerHTML = `
        <div class="row-actions">
          <button type="button" class="row-btn" data-action="edit" data-idx="${idx}">Edit</button>
          <button type="button" class="row-btn" data-action="dup" data-idx="${idx}" title="Duplicate row">Copy</button>
          <button type="button" class="row-btn danger" data-action="del" data-idx="${idx}">Del</button>
        </div>
      `;
      tr.appendChild(tdAct);

      cols.forEach((col) => {
        const td = document.createElement("td");
        td.dataset.label = col.label;
        const val = row[col.key] ?? "";
        const strVal = String(val);
        td.title = strVal;

        if ((col.key === "Approved/Rejected" || col.key === "Match-Mismatch") && strVal) {
          const upper = strVal.toUpperCase();
          const cls = upper === "APPROVED" || upper === "MATCH"
            ? "status-approved"
            : upper === "REJECTED"
              ? "status-rejected"
              : "status-mismatch";
          td.innerHTML = `<span class="status-chip ${cls}">${escapeHtml(strVal)}</span>`;
        } else {
          td.textContent = strVal;
        }
        tr.appendChild(td);
      });

      tableBodyEl.appendChild(tr);
    });

    // Footer TOTAL row for RO's Weekly Summary
    tableFootEl.innerHTML = "";
    if (sheet.id === "summary" && rows.length > 0) {
      const trFoot = document.createElement("tr");
      const tdLabel = document.createElement("td");
      tdLabel.textContent = "TOTAL";
      trFoot.appendChild(tdLabel);

      cols.forEach((col) => {
        const td = document.createElement("td");
        td.dataset.label = col.label;
        if (col.sum) {
          const total = rows.reduce((acc, r) => acc + (Number(r[col.key]) || 0), 0);
          td.textContent = String(total);
        } else if (col.key === "Day's") {
          td.textContent = "TOTAL";
        } else {
          td.textContent = "";
          td.className = "empty-foot-cell";
        }
        trFoot.appendChild(td);
      });
      tableFootEl.appendChild(trFoot);
    }
  }

  function renderKpis() {
    if (!kpiStripEl) return;
    if (activeSheetId !== "summary") {
      kpiStripEl.classList.add("hidden");
      return;
    }
    const ratRows = state.data.rat;
    const approved = ratRows.filter((r) => String(r["Approved/Rejected"] || "").toUpperCase() === "APPROVED").length;
    const rejected = ratRows.filter((r) => String(r["Approved/Rejected"] || "").toUpperCase() === "REJECTED").length;
    const lucMismatch = state.data.luc.filter((r) => String(r["Match-Mismatch"] || "").toUpperCase() === "MISMATCH").length;
    const odCount = state.data.od.length;

    kpiStripEl.classList.remove("hidden");
    kpiStripEl.innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Total RAT</div>
        <div class="kpi-value">${ratRows.length}</div>
      </div>
      <div class="kpi-card approved">
        <div class="kpi-label">RAT Approved</div>
        <div class="kpi-value">${approved}</div>
      </div>
      <div class="kpi-card rejected">
        <div class="kpi-label">RAT Rejected</div>
        <div class="kpi-value">${rejected}</div>
      </div>
      <div class="kpi-card warning">
        <div class="kpi-label">LUC Mismatch</div>
        <div class="kpi-value">${lucMismatch}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Total OD Visits</div>
        <div class="kpi-value">${odCount}</div>
      </div>
    `;
  }

  function renderProfileCard() {
    const nameEl = document.getElementById("profile-name");
    if (nameEl) nameEl.textContent = "Profile";
  }

  function renderAll() {
    renderNav();
    renderProfileCard();
    renderHeader();
    renderKpis();
    renderForm(editingIndex !== null ? state.data[activeSheetId][editingIndex] : null);
    renderTable();
  }

  function generateSummary() {
    const WEEK_DAYS = [
      { dayName: "Saturday", offset: 0 },
      { dayName: "Monday", offset: 2 },
      { dayName: "Tuesday", offset: 3 },
      { dayName: "Wednesday", offset: 4 },
      { dayName: "Thursday", offset: 5 },
      { dayName: "Friday", offset: 6 }
    ];

    const byDate = {};

    const ensureDate = (dateVal) => {
      const d = String(dateVal || "").trim();
      if (!d) return null;
      if (!byDate[d]) {
        const iso = fromExcelDate(d);
        const dt = new Date(iso + "T00:00:00");
        const dayName = !isNaN(dt.getTime())
          ? dt.toLocaleDateString("en-US", { weekday: "long" })
          : "";
        byDate[d] = {
          date: d,
          iso: /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso : d,
          dayName,
          branches: new Set(),
          zones: new Set(),
          regions: new Set(),
          rat: 0,
          luc: 0,
          od: 0,
          alerts: 0,
          ews: 0
        };
      }
      return byDate[d];
    };

    const addMeta = (bucket, row) => {
      if (row["Branch"]) bucket.branches.add(String(row["Branch"]).trim());
      if (row["Zone"]) bucket.zones.add(String(row["Zone"]).trim());
      if (row["Region"]) bucket.regions.add(String(row["Region"]).trim());
    };

    state.data.rat.forEach((r) => {
      const b = ensureDate(r["Date"]);
      if (b) { b.rat++; addMeta(b, r); }
    });
    state.data.luc.forEach((r) => {
      const b = ensureDate(r["Date"]);
      if (b) { b.luc++; addMeta(b, r); }
    });
    state.data.od.forEach((r) => {
      const b = ensureDate(r["Date"]);
      if (b) { b.od++; addMeta(b, r); }
    });
    state.data.risk_alerts.forEach((r) => {
      const b = ensureDate(r["Alert Reported Date"]);
      if (b) { b.alerts++; addMeta(b, r); }
    });
    state.data.ews.forEach((r) => {
      const b = ensureDate(r["Date"]);
      if (b) { b.ews++; addMeta(b, r); }
    });

    const entries = Object.values(byDate).sort((a, b) => a.iso.localeCompare(b.iso));

    // Determine the Saturday starting date for the 6-day report
    let baseSaturday;
    if (entries.length > 0 && /^\d{4}-\d{2}-\d{2}$/.test(entries[0].iso)) {
      const first = new Date(entries[0].iso + "T00:00:00");
      // Distance back to Saturday (0=Sun, 1=Mon, ..., 6=Sat)
      const diffToSat = (first.getDay() + 1) % 7;
      baseSaturday = new Date(first);
      baseSaturday.setDate(first.getDate() - diffToSat);
    } else {
      const today = new Date();
      const diffToSat = (today.getDay() + 1) % 7;
      baseSaturday = new Date(today);
      baseSaturday.setDate(today.getDate() - diffToSat);
    }

    const fmtDate = (d) => {
      const dd = String(d.getDate()).padStart(2, "0");
      const mm = String(d.getMonth() + 1).padStart(2, "0");
      const yyyy = d.getFullYear();
      return `${dd}.${mm}.${yyyy}`;
    };

    state.data.summary = WEEK_DAYS.map((wd, i) => {
      const dt = new Date(baseSaturday);
      dt.setDate(baseSaturday.getDate() + wd.offset);
      const dateStr = fmtDate(dt);
      const match = byDate[dateStr];

      const branchList = match ? Array.from(match.branches).filter(Boolean) : [];
      const zoneList = match ? Array.from(match.zones).filter(Boolean) : [];
      const regionList = match ? Array.from(match.regions).filter(Boolean) : [];

      return {
        "Sl No": i + 1,
        "Day's": wd.dayName,
        "Date of Visit": dateStr,
        "Zone": zoneList.join(" & ") || state.defaults.zone,
        "Region": regionList.join(" & ") || state.defaults.region,
        "Branch": branchList.join(" & ") || "",
        "No. of Branch visited": branchList.length,
        "RAT": match ? match.rat : 0,
        "LUC": match ? match.luc : 0,
        "OD ": match ? match.od : 0,
        "Count of Risk alerts": match ? match.alerts : 0,
        "NS & EWS": match ? match.ews : 0,
        "STR": 0,
        "Collections amount": 0
      };
    });

    lastGeneratedAt = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    saveState();
    renderAll();
    showToast("6-day summary generated (Saturday to Friday).");
  }

  function exportExcel() {
    if (typeof XLSX === "undefined") {
      showToast("Excel library failed to load. Check your internet connection.");
      return;
    }

    const wb = XLSX.utils.book_new();

    SHEETS.forEach((sheet) => {
      const cols = getDataColumns(sheet);
      const headers = cols.map((c) => c.key);
      const rows = state.data[sheet.id].map((r) => cols.map((c) => r[c.key] ?? ""));

      if (sheet.id === "summary" && rows.length > 0) {
        const totalRow = cols.map((c) => {
          if (c.key === "Day's") return "TOTAL";
          if (c.sum) return state.data.summary.reduce((acc, r) => acc + (Number(r[c.key]) || 0), 0);
          return "";
        });
        rows.push(totalRow);
      }

      const aoa = [headers, ...rows];
      const ws = XLSX.utils.aoa_to_sheet(aoa);

      // Style header row (row 1) with sky blue background
      const headerStyle = {
        fill: { patternType: "solid", fgColor: { rgb: "87CEEB" } },
        font: { name: "Calibri", sz: 11, bold: true, color: { rgb: "0F2544" } },
        alignment: { vertical: "center", horizontal: "center", wrapText: true },
        border: {
          top: { style: "thin", color: { rgb: "0F2544" } },
          bottom: { style: "thin", color: { rgb: "0F2544" } },
          left: { style: "thin", color: { rgb: "B0C4DE" } },
          right: { style: "thin", color: { rgb: "B0C4DE" } }
        }
      };

      for (let c = 0; c < headers.length; c++) {
        const addr = XLSX.utils.encode_cell({ r: 0, c });
        if (ws[addr]) ws[addr].s = headerStyle;
      }

      // Center numeric data cells in rows
      const numCenterStyle = {
        alignment: { vertical: "center", horizontal: "center" }
      };
      for (let r = 1; r < aoa.length; r++) {
        for (let c = 0; c < headers.length; c++) {
          const addr = XLSX.utils.encode_cell({ r, c });
          const cell = ws[addr];
          if (cell && (cols[c].type === "number" || cell.t === "n")) {
            cell.s = { ...(cell.s || {}), ...numCenterStyle };
          }
        }
      }

      // Enable Excel auto-filter on header row
      if (headers.length > 0) {
        const lastCol = XLSX.utils.encode_col(headers.length - 1);
        ws["!autofilter"] = { ref: `A1:${lastCol}${aoa.length}` };
      }

      // Reasonable column widths
      ws["!cols"] = headers.map((h) => ({ wch: Math.min(Math.max(h.length + 4, 14), 40) }));

      // Merge B:F and style TOTAL row for RO's Weekly Summary
      if (sheet.id === "summary" && rows.length > 1) {
        const totalRowIdx = aoa.length - 1;
        ws["!merges"] = [{ s: { r: totalRowIdx, c: 1 }, e: { r: totalRowIdx, c: 5 } }];
        const totalStyle = {
          fill: { patternType: "solid", fgColor: { rgb: "DCE6F2" } },
          font: { name: "Calibri", sz: 11, bold: true, color: { rgb: "0F2544" } },
          alignment: { vertical: "center", horizontal: "center" },
          border: {
            top: { style: "thin", color: { rgb: "0F2544" } },
            bottom: { style: "double", color: { rgb: "0F2544" } }
          }
        };
        for (let c = 0; c < headers.length; c++) {
          const addr = XLSX.utils.encode_cell({ r: totalRowIdx, c });
          if (ws[addr]) ws[addr].s = totalStyle;
        }
      }

      XLSX.utils.book_append_sheet(wb, ws, sheet.excelName);
    });

    const officerSlug = String(state.defaults.officer || "Officer").trim().replace(/\s+/g, "_") || "Officer";
    XLSX.writeFile(wb, `${officerSlug}_RiskOfficer_Weekly_Report_Submission.xlsx`);
    showToast("Excel workbook exported successfully!");
  }

  function importExcel(file) {
    if (typeof XLSX === "undefined") {
      showToast("Excel library failed to load. Check your internet connection.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const wb = XLSX.read(e.target.result, { type: "array" });
        let importedSheets = 0;

        SHEETS.forEach((sheet) => {
          const matchName = wb.SheetNames.find(
            (n) => n === sheet.excelName || n.trim().toLowerCase() === sheet.excelName.trim().toLowerCase()
          );
          if (!matchName) return;

          const ws = wb.Sheets[matchName];
          const json = XLSX.utils.sheet_to_json(ws, { defval: "" });
          const cols = getDataColumns(sheet);

          const cleaned = json
            .filter((rawRow) => {
              // Skip TOTAL row in summary sheet
              if (sheet.id === "summary" && String(rawRow["Day's"] || "").trim().toUpperCase() === "TOTAL") {
                return false;
              }
              return Object.values(rawRow).some((v) => String(v).trim() !== "");
            })
            .map((rawRow) => {
              const obj = {};
              cols.forEach((c) => {
                // Match exact key or trimmed key
                const val = rawRow[c.key] !== undefined
                  ? rawRow[c.key]
                  : rawRow[c.key.trim()] !== undefined
                    ? rawRow[c.key.trim()]
                    : "";
                obj[c.key] = val;
              });
              return obj;
            });

          state.data[sheet.id] = cleaned;
          importedSheets++;
        });

        saveState();
        editingIndex = null;
        renderAll();
        showToast(`Imported data from ${importedSheets} sheet(s).`);
      } catch (err) {
        showToast("Could not read that Excel file. Please check the format.");
      }
    };
    reader.readAsArrayBuffer(file);
  }

  function loadSampleData() {
    if (!confirm("Load sample data? This will replace your current entries.")) return;

    state.defaults = { ...DEFAULT_PROFILE };
    state.data = createEmptyData();

    state.data.summary = [
      { "Sl No": 1, "Day's": "Saturday", "Date of Visit": "05.12.2026", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SIRKALI", "No. of Branch visited": 1, "RAT": 1, "LUC": 2, "OD ": 1, "Count of Risk alerts": 0, "NS & EWS": 0, "STR": 0, "Collections amount": 0 },
      { "Sl No": 2, "Day's": "Monday", "Date of Visit": "07.12.2026", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SIRKALI", "No. of Branch visited": 1, "RAT": 1, "LUC": 0, "OD ": 0, "Count of Risk alerts": 0, "NS & EWS": 0, "STR": 0, "Collections amount": 0 },
      { "Sl No": 3, "Day's": "Tuesday", "Date of Visit": "08.12.2026", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SIRKALI", "No. of Branch visited": 1, "RAT": 1, "LUC": 0, "OD ": 1, "Count of Risk alerts": 0, "NS & EWS": 0, "STR": 0, "Collections amount": 0 }
    ];

    state.data.rat = [
      { "Date": "05.12.2026", "State": "TAMILNADU", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SRIKLAI", "Risk Officers Name": "SELVAKUMAR", "Employee ID": "E036381", "Loan Application Number": "220726013194", "Approved/Rejected": "REJECTED", "Rejected Remarks": "Husband name mismatch at Aadhar and voter ID; CIBIL not checked." },
      { "Date": "07.12.2026", "State": "TAMILNADU", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SRIKLAI", "Risk Officers Name": "SELVAKUMAR", "Employee ID": "E036381", "Loan Application Number": "220726013214", "Approved/Rejected": "APPROVED", "Rejected Remarks": "All KYC documents verification done; house renovation usage." },
      { "Date": "08.12.2026", "State": "TAMILNADU", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SRIKLAI", "Risk Officers Name": "SELVAKUMAR", "Employee ID": "E036381", "Loan Application Number": "220726013240", "Approved/Rejected": "APPROVED", "Rejected Remarks": "All KYC documents verification done; house renovation usage." }
    ];

    state.data.luc = [
      { "Date": "05.12.2026", "State": "TAMILNADU", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SIRKALI", "Risk Officers Name-RRMs Name": "SELVAKUMAR", "EMP ID": "E036381", "LOAN ID ": "220700104165", "Match-Mismatch": "MISMATCH", "REMARKS": "Customer told to take loan for medical treatment related usage." },
      { "Date": "05.12.2026", "State": "TAMILNADU", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SIRKALI", "Risk Officers Name-RRMs Name": "SELVAKUMAR", "EMP ID": "E036381", "LOAN ID ": "220700104188", "Match-Mismatch": "MISMATCH", "REMARKS": "Customer told to take loan for food hotel business related usage." }
    ];

    state.data.od = [
      { "Date": "05.12.2026", "State": "TAMILNADU", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SIRKALI", "Risk Officers Name/RRMs Name": "SELVAKUMAR", "EMP ID": "E036381", "LOAN NUMBER ": "220700103332", "Category": "CASH FLOW ISSUSE JOBLESS", "Only PTPs/  Collection amount if any": "18.01.2027", "Visit remarks": "Customer told low income source; next week take commitment." },
      { "Date": "08.12.2026", "State": "TAMILNADU", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SIRKALI", "Risk Officers Name/RRMs Name": "SELVAKUMAR", "EMP ID": "E036381", "LOAN NUMBER ": "220700102386", "Category": "CASH FLOW ISSUSE JOBLESS", "Only PTPs/  Collection amount if any": "23.01.2027", "Visit remarks": "Lack of sufficient income in the family over the past three months." }
    ];

    state.data.ring_leaders = [
      { "State": "TAMILNADU", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "SIRKALI", "Ring leader Name": "DEVI", "Mob number": "9344988926", "Visit remarks": "More than five customers take loans from various financial institutions and pay a small amount to Devi." },
      { "State": "TAMILNADU", "Zone": "CHIDAMBARAM", "Region": "CHIDAMBARAM", "Branch": "KOLLIDAM", "Ring leader Name": "VASUKI", "Mob number": "8489274557", "Visit remarks": "More than five customers take loans from various financial institutions and pay a small amount to Vasuki." }
    ];

    editingIndex = null;
    saveState();
    renderAll();
    showToast("Sample data loaded.");
  }

  function openDefaultsModal() {
    document.getElementById("def-state").value = state.defaults.state || "";
    document.getElementById("def-zone").value = state.defaults.zone || "";
    document.getElementById("def-region").value = state.defaults.region || "";
    document.getElementById("def-branch").value = state.defaults.branch || "";
    document.getElementById("def-officer").value = state.defaults.officer || "";
    document.getElementById("def-empid").value = state.defaults.empid || "";
    const defBranchesEl = document.getElementById("def-branches");
    if (defBranchesEl) defBranchesEl.value = state.defaults.branches || DEFAULT_PROFILE.branches;
    defaultsModalEl.classList.remove("hidden");
  }

  function closeDefaultsModal() {
    defaultsModalEl.classList.add("hidden");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Event Listeners
  entryFormEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const record = readFormValues();
    const list = state.data[activeSheetId];

    // Remember last used date for faster batch entry on core sheets
    if (CORE_SHEETS.has(activeSheetId)) {
      const dateCol = getDataColumns(getActiveSheet()).find((c) => c.type === "date");
      if (dateCol && record[dateCol.key]) {
        lastUsedDate[activeSheetId] = fromExcelDate(record[dateCol.key]);
      }
    }

    // Warn on duplicate Loan ID / Loan Application Number in RAT, LUC, OD
    const loanKey = LOAN_KEYS[activeSheetId];
    if (loanKey && record[loanKey]) {
      const dupIdx = list.findIndex((r, i) => i !== editingIndex && String(r[loanKey] || "").trim() === String(record[loanKey]).trim());
      if (dupIdx !== -1) {
        if (!confirm(`Loan number "${record[loanKey]}" already exists in row #${dupIdx + 1}. Save anyway?`)) {
          return;
        }
      }
    }

    if (editingIndex !== null) {
      list[editingIndex] = record;
      editingIndex = null;
      showToast("Row updated.");
    } else {
      list.push(record);
      showToast("Row added.");
    }

    saveState();
    renderAll();
  });

  btnCancelEditEl.addEventListener("click", () => {
    editingIndex = null;
    renderForm();
  });

  btnApplyDefaultsEl.addEventListener("click", () => {
    const sheet = getActiveSheet();
    getDataColumns(sheet).forEach((col) => {
      if (col.defaultKey && entryFormEl.elements[col.key]) {
        entryFormEl.elements[col.key].value = state.defaults[col.defaultKey] || "";
      }
    });
    showToast("Officer defaults applied.");
  });

  btnClearFormEl.addEventListener("click", () => {
    editingIndex = null;
    entryFormEl.reset();
    renderForm();
  });

  tableBodyEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const idx = Number(btn.dataset.idx);
    const action = btn.dataset.action;
    const list = state.data[activeSheetId];

    if (action === "edit") {
      editingIndex = idx;
      renderForm(list[idx]);
      entryFormEl.scrollIntoView({ behavior: "smooth", block: "start" });
    } else if (action === "dup") {
      const copy = { ...list[idx] };
      if ("Sl No" in copy) copy["Sl No"] = list.length + 1;
      if ("SI NO" in copy) copy["SI NO"] = list.length + 1;
      list.push(copy);
      saveState();
      renderAll();
      showToast("Row duplicated.");
    } else if (action === "del") {
      const removed = list.splice(idx, 1)[0];
      lastDeleted = { sheetId: activeSheetId, idx, row: removed };
      if (editingIndex === idx) editingIndex = null;
      saveState();
      renderAll();
      showToast("Row deleted.", () => {
        if (!lastDeleted) return;
        state.data[lastDeleted.sheetId].splice(lastDeleted.idx, 0, lastDeleted.row);
        lastDeleted = null;
        saveState();
        renderAll();
        showToast("Row restored.");
      });
    }
  });

  searchInputEl.addEventListener("input", () => {
    searchQuery = searchInputEl.value;
    renderTable();
  });

  if (branchChipsEl) {
    branchChipsEl.addEventListener("click", (e) => {
      const chip = e.target.closest("button[data-branch]");
      if (!chip) return;
      branchFilter = chip.dataset.branch;
      renderTable();
    });
  }

  function shareSummaryText() {
    const ratTotal = state.data.rat.length;
    const ratApp = state.data.rat.filter((r) => String(r["Approved/Rejected"] || "").toUpperCase() === "APPROVED").length;
    const ratRej = state.data.rat.filter((r) => String(r["Approved/Rejected"] || "").toUpperCase() === "REJECTED").length;
    const lucTotal = state.data.luc.length;
    const lucMis = state.data.luc.filter((r) => String(r["Match-Mismatch"] || "").toUpperCase() === "MISMATCH").length;
    const odTotal = state.data.od.length;

    const lines = [
      "Belstar Weekly Report Summary",
      `Officer: ${state.defaults.officer || "-"} (${state.defaults.empid || "-"})`,
      `RAT: ${ratTotal} (Approved: ${ratApp}, Rejected: ${ratRej})`,
      `LUC: ${lucTotal} (Mismatch: ${lucMis})`,
      `OD Visits: ${odTotal}`
    ];
    const text = lines.join("\n");

    const fallbackCopy = () => {
      const ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      let copied = false;
      try {
        copied = document.execCommand("copy");
      } catch { }
      document.body.removeChild(ta);
      if (copied) {
        showToast("Summary copied to clipboard!");
      } else {
        window.prompt("Copy this summary:", text);
      }
    };

    if (navigator.share) {
      navigator.share({ title: "Belstar Weekly Report Summary", text }).catch(() => fallbackCopy());
    } else if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text)
        .then(() => showToast("Summary copied to clipboard!"))
        .catch(() => fallbackCopy());
    } else {
      fallbackCopy();
    }
  }

  if (dateFilterEl) {
    dateFilterEl.addEventListener("change", () => {
      dateFilter = dateFilterEl.value;
      renderTable();
    });
  }

  const scrollTopBtnEl = document.getElementById("btn-scroll-top");
  if (scrollTopBtnEl) {
    window.addEventListener("scroll", () => {
      scrollTopBtnEl.classList.toggle("hidden", window.scrollY < 260);
    }, { passive: true });
    scrollTopBtnEl.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  if (sortSelectEl) {
    sortSelectEl.addEventListener("change", () => {
      sortMode = sortSelectEl.value;
      renderTable();
    });
  }

  document.getElementById("btn-new-week").addEventListener("click", () => {
    if (!confirm("Start a new week? This clears Summary, RAT, LUC, and OD while keeping your Officer Defaults and all other sheets.")) return;
    ["summary", "rat", "luc", "od"].forEach((id) => {
      state.data[id] = [];
    });
    lastUsedDate = {};
    editingIndex = null;
    saveState();
    renderAll();
    showToast("Started a new week! Other sheets kept safe.");
  });

  document.getElementById("btn-backup").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    const today = new Date().toISOString().slice(0, 10);
    a.download = `Belstar_Report_Backup_${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Draft backup downloaded.");
  });

  document.getElementById("input-restore").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (!parsed || !parsed.data) throw new Error("Invalid backup");
        const data = createEmptyData();
        SHEETS.forEach((s) => {
          if (Array.isArray(parsed.data[s.id])) data[s.id] = parsed.data[s.id];
        });
        const defaults = { ...DEFAULT_PROFILE, ...(parsed.defaults || {}) };
        if (defaults.branch === "SRIKALI") defaults.branch = "SIRKALI";
        state = { defaults, data };
        editingIndex = null;
        saveState();
        renderAll();
        showToast("Draft restored from backup.");
      } catch {
        showToast("Invalid backup JSON file.");
      }
    };
    reader.readAsText(file);
    e.target.value = "";
  });

  document.getElementById("btn-delete-sheet").addEventListener("click", () => {
    if (state.data[activeSheetId].length === 0) return;
    if (!confirm(`Clear all rows in "${getActiveSheet().name}"?`)) return;
    state.data[activeSheetId] = [];
    editingIndex = null;
    saveState();
    renderAll();
    showToast("Sheet cleared.");
  });

  // Ctrl + Enter shortcut inside entry form to save quickly
  entryFormEl.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === "Enter") {
      e.preventDefault();
      if (typeof entryFormEl.requestSubmit === "function") {
        entryFormEl.requestSubmit();
      } else {
        btnSubmitEl.click();
      }
    }
  });

  // Dark mode toggle (persisted)
  const btnThemeEl = document.getElementById("btn-theme");
  function applyTheme(dark) {
    document.body.classList.toggle("dark", dark);
    if (btnThemeEl) btnThemeEl.textContent = dark ? "Light Mode" : "Dark Mode";
  }
  applyTheme(localStorage.getItem(THEME_KEY) === "dark");
  if (btnThemeEl) {
    btnThemeEl.addEventListener("click", () => {
      const next = !document.body.classList.contains("dark");
      applyTheme(next);
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
    });
  }

  document.getElementById("btn-export").addEventListener("click", () => {
    const coreCount = state.data.rat.length + state.data.luc.length + state.data.od.length;
    const sumRat = state.data.summary.reduce((a, r) => a + (Number(r["RAT"]) || 0), 0);
    const sumLuc = state.data.summary.reduce((a, r) => a + (Number(r["LUC"]) || 0), 0);
    const sumOd = state.data.summary.reduce((a, r) => a + (Number(r["OD "]) || 0), 0);
    const outOfSync = coreCount > 0 && (
      state.data.summary.length === 0 ||
      sumRat !== state.data.rat.length ||
      sumLuc !== state.data.luc.length ||
      sumOd !== state.data.od.length
    );

    if (outOfSync) {
      if (confirm("RO's Weekly Summary looks out of sync with RAT / LUC / OD. Generate 6-day Summary first and export?")) {
        showLoader("Generating summary & exporting Excel...", 650, () => {
          generateSummary();
          exportExcel();
        });
        return;
      }
    }
    showLoader("Exporting Belstar Excel Report...", 650, exportExcel);
  });
  document.getElementById("btn-clear-all").addEventListener("click", () => {
    if (!confirm("Reset all 10 sheets? This clears all saved rows.")) return;
    state.data = createEmptyData();
    editingIndex = null;
    saveState();
    renderAll();
    showToast("All sheets reset.");
  });

  document.getElementById("input-import").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (file) importExcel(file);
    e.target.value = "";
  });

  const btnProfileToggleEl = document.getElementById("btn-profile-toggle");
  const profileMenuEl = document.getElementById("profile-menu");
  if (btnProfileToggleEl && profileMenuEl) {
    btnProfileToggleEl.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = profileMenuEl.classList.contains("hidden");
      profileMenuEl.classList.toggle("hidden", !willOpen);
      btnProfileToggleEl.setAttribute("aria-expanded", String(willOpen));
    });
    document.addEventListener("click", (e) => {
      if (!profileMenuEl.contains(e.target) && !btnProfileToggleEl.contains(e.target)) {
        profileMenuEl.classList.add("hidden");
        btnProfileToggleEl.setAttribute("aria-expanded", "false");
      }
    });
    profileMenuEl.addEventListener("click", () => {
      profileMenuEl.classList.add("hidden");
      btnProfileToggleEl.setAttribute("aria-expanded", "false");
    });
  }

  document.getElementById("btn-defaults").addEventListener("click", openDefaultsModal);
  document.getElementById("btn-close-modal").addEventListener("click", closeDefaultsModal);
  document.getElementById("btn-cancel-defaults").addEventListener("click", closeDefaultsModal);
  defaultsModalEl.addEventListener("click", (e) => {
    if (e.target === defaultsModalEl) closeDefaultsModal();
  });

  document.getElementById("btn-save-defaults").addEventListener("click", () => {
    state.defaults = {
      state: document.getElementById("def-state").value.trim(),
      zone: document.getElementById("def-zone").value.trim(),
      region: document.getElementById("def-region").value.trim(),
      branch: document.getElementById("def-branch").value.trim(),
      officer: document.getElementById("def-officer").value.trim(),
      empid: document.getElementById("def-empid").value.trim(),
      branches: (document.getElementById("def-branches")?.value || "").trim() || DEFAULT_PROFILE.branches
    };
    saveState();
    closeDefaultsModal();
    renderProfileCard();
    renderForm();
    showToast("Officer defaults saved.");
  });

  // Unique loading screen helper
  const loadingScreenEl = document.getElementById("loading-screen");
  const loadingTextEl = document.getElementById("loading-text");

  function showLoader(message = "Loading...", durationMs = 550, callback = null) {
    if (!loadingScreenEl) {
      if (callback) callback();
      return;
    }
    if (loadingTextEl) loadingTextEl.textContent = message;
    loadingScreenEl.classList.remove("is-hidden");
    setTimeout(() => {
      if (callback) callback();
      setTimeout(() => {
        loadingScreenEl.classList.add("is-hidden");
      }, 150);
    }, durationMs);
  }

  // Initial render + hide startup loader smoothly
  renderAll();
  setTimeout(() => {
    if (loadingScreenEl) loadingScreenEl.classList.add("is-hidden");
  }, 850);
})();
