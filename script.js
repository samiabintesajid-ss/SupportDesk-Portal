const sampleTickets = [
  {
    id: "TK-104",
    subject: "Promo code did not apply at checkout",
    category: "Billing & Payments",
    priority: "Medium",
    status: "Open",
    updated: "2h ago",
    created: "Dec 11, 2026",
    assignee: "Sara",
    messages: [
      {
        sender: "Tariq Mahmood",
        initials: "TM",
        isAgent: false,
        time: "10:15 AM",
        text: "Hi, I applied SAVE20 before paying, but the invoice still charged full price. Attached my receipt."
      },
      {
        sender: "Sara - Support Specialist",
        initials: "SS",
        isAgent: true,
        time: "10:42 AM",
        text: "Hi Tariq! I checked your order and can confirm the code was valid. I have initiated a $12 refund to your card—it will reflect in 2–3 business days. Let me know if you need anything else!"
      }
    ]
  },
  {
    id: "TK-103",
    subject: "Unable to update delivery address for Friday",
    category: "Delivery",
    priority: "High",
    status: "In Progress",
    updated: "4h ago",
    created: "Dec 11, 2026",
    assignee: "Sara",
    messages: [
      {
        sender: "Tariq Mahmood",
        initials: "TM",
        isAgent: false,
        time: "08:30 AM",
        text: "I tried changing my Friday delivery slot to my office address, but the save button stays disabled."
      },
      {
        sender: "Sara - Support Specialist",
        initials: "SS",
        isAgent: true,
        time: "09:10 AM",
        text: "Thanks for flagging this! Our logistics team is manually updating the route manifest now."
      }
    ]
  },
  {
    id: "TK-102",
    subject: "App crashes when uploading receipt photo",
    category: "Technical Issue",
    priority: "High",
    status: "Open",
    updated: "1d ago",
    created: "Dec 10, 2026",
    assignee: "Omar",
    messages: [
      {
        sender: "Tariq Mahmood",
        initials: "TM",
        isAgent: false,
        time: "Yesterday",
        text: "Whenever I pick a PNG screenshot from my gallery, the upload modal closes immediately."
      }
    ]
  },
  {
    id: "TK-101",
    subject: "Duplicate charge on October invoice",
    category: "Billing & Payments",
    priority: "Low",
    status: "Resolved",
    updated: "3d ago",
    created: "Dec 08, 2026",
    assignee: "Sara",
    messages: [
      {
        sender: "Tariq Mahmood",
        initials: "TM",
        isAgent: false,
        time: "Dec 08",
        text: "My October statement shows two identical transactions for $49."
      },
      {
        sender: "Sara - Support Specialist",
        initials: "SS",
        isAgent: true,
        time: "Dec 08",
        text: "The duplicate authorization has been voided and your statement is updated."
      }
    ]
  }
];

let tickets = [...sampleTickets];
let currentStatus = "All";
let searchText = "";
let activeTicketId = "TK-104";
let attachedFile = "invoice_receipt.pdf (1.2 MB)";

const ticketListPage = document.getElementById("ticketListPage");
const createTicketPage = document.getElementById("createTicketPage");
const ticketDetailPage = document.getElementById("ticketDetailPage");
const noticeBox = document.getElementById("notice");

function showNotice(text) {
  noticeBox.textContent = text;
  noticeBox.hidden = false;
  clearTimeout(showNotice.timer);
  showNotice.timer = setTimeout(() => {
    noticeBox.hidden = true;
  }, 3000);
}

function goToPage(page) {
  ticketListPage.hidden = page !== "list";
  createTicketPage.hidden = page !== "create";
  ticketDetailPage.hidden = page !== "detail";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function badgeStyle(status) {
  if (status === "Open") return "badge-open";
  if (status === "In Progress") return "badge-progress";
  return "badge-resolved";
}

function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join("").toUpperCase();
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function refreshCounts() {
  document.getElementById("allCount").textContent = tickets.length;
  document.getElementById("openCount").textContent = tickets.filter(t => t.status === "Open").length;
  document.getElementById("progressCount").textContent = tickets.filter(t => t.status === "In Progress").length;
  document.getElementById("resolvedCount").textContent = tickets.filter(t => t.status === "Resolved").length;
}

function renderTickets() {
  refreshCounts();

  const wrap = document.getElementById("ticketsWrap");
  const emptyBox = document.getElementById("emptyBox");

  const list = tickets.filter(item => {
    const statusMatch = currentStatus === "All" || item.status === currentStatus;
    const query = searchText.trim().toLowerCase();
    const textMatch =
      !query ||
      item.id.toLowerCase().includes(query) ||
      item.subject.toLowerCase().includes(query) ||
      item.category.toLowerCase().includes(query);
    return statusMatch && textMatch;
  });

  wrap.innerHTML = "";

  if (list.length === 0) {
    emptyBox.hidden = false;
    return;
  }

  emptyBox.hidden = true;

  list.forEach(ticket => {
    const card = document.createElement("article");
    card.className = "ticket-card";
    card.tabIndex = 0;
    card.setAttribute("role", "button");

    card.innerHTML = `
      <div>
        <h2 class="ticket-title">#${ticket.id} · ${ticket.subject}</h2>
        <p class="ticket-meta">Category: ${ticket.category} · Updated ${ticket.updated} · Priority: ${ticket.priority}</p>
      </div>
      <span class="badge ${badgeStyle(ticket.status)}">${ticket.status}</span>
    `;

    card.addEventListener("click", () => openConversation(ticket.id));
    card.addEventListener("keydown", e => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openConversation(ticket.id);
      }
    });

    wrap.appendChild(card);
  });
}

function applyStatusFilter(status) {
  currentStatus = status;

  document.querySelectorAll("#sidebarMenu .menu-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.status === status);
  });

  document.querySelectorAll("#filterTabs .filter-pill").forEach(tab => {
    const selected = tab.dataset.status === status;
    tab.classList.toggle("active", selected);
    tab.setAttribute("aria-selected", String(selected));
  });

  renderTickets();
}

function openConversation(id) {
  activeTicketId = id;
  const ticket = tickets.find(t => t.id === id);
  if (!ticket) return;

  document.getElementById("detailHeading").textContent = `Ticket #${ticket.id}: ${ticket.subject}`;

  const badgeClass = badgeStyle(ticket.status);
  const topBadge = document.getElementById("topBadge");
  const sideBadge = document.getElementById("sideBadge");

  topBadge.className = `badge ${badgeClass}`;
  topBadge.textContent = ticket.status;

  sideBadge.className = `badge ${badgeClass}`;
  sideBadge.textContent = ticket.status;

  document.getElementById("metaPriority").textContent = ticket.priority;
  document.getElementById("metaCategory").textContent = ticket.category;
  document.getElementById("metaCreated").textContent = ticket.created;
  document.getElementById("metaAssignee").textContent = ticket.assignee;

  const resolved = ticket.status === "Resolved";
  document.getElementById("statusToggleBtn").textContent = resolved ? "Reopen Ticket" : "Mark as Resolved";
  document.getElementById("resolvedBox").hidden = !resolved;
  document.getElementById("replyForm").hidden = resolved;

  const thread = document.getElementById("messageThread");
  thread.innerHTML = "";

  ticket.messages.forEach(msg => {
    const row = document.createElement("div");
    row.className = "message-card";
    row.innerHTML = `
      <div class="avatar ${msg.isAgent ? "agent-avatar" : "user-avatar"}" aria-hidden="true">${escapeHtml(msg.initials)}</div>
      <div class="message-content">
        <div class="message-header">
          <span class="sender-name">${escapeHtml(msg.sender)}</span>
          <span class="message-time">${msg.time}</span>
        </div>
        <p class="message-text">${msg.text}</p>
      </div>
    `;
    thread.appendChild(row);
  });

  goToPage("detail");
}

// Navigation & Filter //
document.getElementById("logoLink").addEventListener("click", e => {
  e.preventDefault();
  goToPage("list");
});

document.getElementById("newTicketBtn").addEventListener("click", () => {
  document.getElementById("ticketForm").reset();
  document.getElementById("subjectError").hidden = true;
  document.getElementById("descError").hidden = true;
  document.getElementById("subjectInput").classList.remove("error-border");
  document.getElementById("descInput").classList.remove("error-border");
  goToPage("create");
});

document.getElementById("backFromFormBtn").addEventListener("click", () => goToPage("list"));
document.getElementById("cancelFormBtn").addEventListener("click", () => goToPage("list"));
document.getElementById("backFromDetailBtn").addEventListener("click", () => {
  renderTickets();
  goToPage("list");
});

document.querySelectorAll("#sidebarMenu .menu-item").forEach(btn => {
  btn.addEventListener("click", () => applyStatusFilter(btn.dataset.status));
});

document.querySelectorAll("#filterTabs .filter-pill").forEach(tab => {
  tab.addEventListener("click", () => applyStatusFilter(tab.dataset.status));
});

document.getElementById("searchInput").addEventListener("input", e => {
  searchText = e.target.value;
  renderTickets();
});

document.getElementById("resetFiltersBtn").addEventListener("click", () => {
  searchText = "";
  document.getElementById("searchInput").value = "";
  applyStatusFilter("All");
});

// File Attachment //
const dropzone = document.getElementById("dropzone");
const fileInput = document.getElementById("fileInput");
const attachmentList = document.getElementById("attachmentList");

function renderAttachment() {
  if (!attachedFile) {
    attachmentList.innerHTML = "";
    return;
  }
  attachmentList.innerHTML = `
    <span class="file-tag">
      <span>${attachedFile}</span>
      <button type="button" class="remove-file-btn" id="removeFileBtn" aria-label="Remove file">×</button>
    </span>
  `;
  document.getElementById("removeFileBtn").addEventListener("click", e => {
    e.stopPropagation();
    attachedFile = "";
    renderAttachment();
  });
}

dropzone.addEventListener("click", () => fileInput.click());
fileInput.addEventListener("change", e => {
  const file = e.target.files[0];
  if (file) {
    const sizeInMb = (file.size / (1024 * 1024)).toFixed(1);
    attachedFile = `${file.name} (${sizeInMb} MB)`;
    renderAttachment();
  }
});

// Submit New Ticket //
document.getElementById("ticketForm").addEventListener("submit", e => {
  e.preventDefault();

  const subjectInput = document.getElementById("subjectInput");
  const descInput = document.getElementById("descInput");
  const subjectError = document.getElementById("subjectError");
  const descError = document.getElementById("descError");

  let isValid = true;

  if (!subjectInput.value.trim()) {
    subjectError.hidden = false;
    subjectInput.classList.add("error-border");
    isValid = false;
  } else {
    subjectError.hidden = true;
    subjectInput.classList.remove("error-border");
  }

  if (!descInput.value.trim()) {
    descError.hidden = false;
    descInput.classList.add("error-border");
    isValid = false;
  } else {
    descError.hidden = true;
    descInput.classList.remove("error-border");
  }

  if (!isValid) return;

  const newId = `TK-${101 + tickets.length}`;
  const priority = document.querySelector('input[name="priority"]:checked').value;
  const category = document.getElementById("categorySelect").value;
  const requesterName = document.getElementById("nameInput").value.trim() || "You";
  const note = attachedFile ? ` (Attached: ${attachedFile})` : "";

  const newTicket = {
    id: newId,
    subject: subjectInput.value.trim(),
    requesterName,
    category,
    priority,
    status: "Open",
    updated: "Just now",
    created: "Dec 11, 2026",
    assignee: "Sara",
    messages: [
      {
        sender: requesterName,
        initials: getInitials(requesterName),
        isAgent: false,
        time: "Just now",
        text: descInput.value.trim() + note
      }
    ]
  };

  tickets.unshift(newTicket);
  renderTickets();
  openConversation(newId);
  showNotice(`Ticket #${newId} submitted.`);
});

// Send Reply //
document.getElementById("replyForm").addEventListener("submit", e => {
  e.preventDefault();
  const replyTextarea = document.getElementById("replyTextarea");
  const replyError = document.getElementById("replyError");
  const message = replyTextarea.value.trim();

  if (!message) {
    replyError.hidden = false;
    return;
  }

  replyError.hidden = true;
  const ticket = tickets.find(t => t.id === activeTicketId);
  if (!ticket) return;

  ticket.messages.push({
    sender: ticket.requesterName || "You",
    initials: getInitials(ticket.requesterName || "You"),
    isAgent: false,
    time: "Just now",
    text: message
  });
  ticket.updated = "Just now";

  replyTextarea.value = "";
  openConversation(ticket.id);
  showNotice("Reply sent.");
});


// Resolve / Reopen //
function toggleStatus() {
  const ticket = tickets.find(t => t.id === activeTicketId);
  if (!ticket) return;

  ticket.status = ticket.status === "Resolved" ? "Open" : "Resolved";
  ticket.updated = "Just now";
  openConversation(ticket.id);
  showNotice(`Ticket #${ticket.id} is now ${ticket.status}.`);
}

document.getElementById("statusToggleBtn").addEventListener("click", toggleStatus);
document.getElementById("reopenBtn").addEventListener("click", toggleStatus);

// Start App //
renderAttachment();
renderTickets();