
const themeBtn = document.querySelector("#themeBtn");

function toggleTheme() {
  const html = document.documentElement;

  if (html.getAttribute("data-bs-theme") === "dark") {
    html.setAttribute("data-bs-theme", "light");
    themeBtn.textContent = "Dark mode";
    themeBtn.setAttribute("aria-pressed", "false");
  } else {
    html.setAttribute("data-bs-theme", "dark");
    themeBtn.textContent = "Light mode";
    themeBtn.setAttribute("aria-pressed", "true");
  }
}

if (themeBtn) {
  themeBtn.addEventListener("click", toggleTheme);
}


const studioHours = [
  { open: 9, close: 17 }, 
  null,                   
  { open: 9, close: 17 }, 
  { open: 9, close: 17 }, 
  { open: 9, close: 17 }, 
  { open: 9, close: 17 }, 
  { open: 9, close: 17 }  
];

function formatHour(hour) {
  if (hour === 0) {
    return "12 AM";
  } else if (hour === 12) {
    return "12 PM";
  } else if (hour > 12) {
    return `${hour - 12} PM`;
  }

  return `${hour} AM`;
}

function getStudioStatus() {
  const now = new Date();
  const today = studioHours[now.getDay()];
  const hour = now.getHours();

  if (today !== null && hour >= today.open && hour < today.close) {
    return `Open now · until ${formatHour(today.close)}`;
  }

  return "Closed now";
}

function showStudioStatus() {
  const statusElements = document.querySelectorAll(".studio-status");

  for (const element of statusElements) {
    element.textContent = getStudioStatus();
  }
}

showStudioStatus();
setInterval(showStudioStatus, 60000);


const workshopList = document.querySelector("#workshopList");
const savedCount = document.querySelector("#savedCount");

const savedIds = [];
let activeCategory = "All";

function cardHTML(workshop) {
  const isSaved = savedIds.includes(workshop.id);

  let link = `contact.html?workshop=${workshop.id}`;
  let savedClass = "";
  let savedText = "Save";

  if (workshop.id === 2) {
    link = "detail.html";
  }

  if (isSaved) {
    savedClass = " is-saved";
    savedText = "Saved ♥";
  }

  return `
    <div class="col-12 md:col-6 lg:col-3">
      <article class="card workshop-card h-100">
        <img src="${workshop.image}"
             class="card-img-top"
             alt="${workshop.alt}">

        <div class="card-body d-flex flex-column">
          <div class="card-meta">
            <span class="badge tag-category">
              ${workshop.category}
            </span>

            <span class="card-price">
              $${workshop.price} · ${workshop.duration}
            </span>
          </div>

          <h3 id="workshop${workshop.id}Title">
            ${workshop.title}
          </h3>

          <p>
            ${workshop.description}
          </p>

          <div class="card-actions">
            <a href="${link}"
               class="btn-outline theme-primary"
               aria-describedby="workshop${workshop.id}Title">
              Details
            </a>

            <button type="button"
                    class="btn-outline theme-primary save-btn${savedClass}"
                    data-id="${workshop.id}"
                    aria-pressed="${isSaved}"
                    aria-describedby="workshop${workshop.id}Title">
              ${savedText}
            </button>
          </div>
        </div>
      </article>
    </div>
  `;
}

function renderWorkshops(list) {
  const count = document.querySelector("#count");

  if (list.length === 0) {
    workshopList.innerHTML =
      '<p class="col-12">No workshops match this category.</p>';
  } else {
    workshopList.innerHTML = list.map(cardHTML).join("");
  }

  if (count) {
    count.textContent =
      `Showing ${list.length} of ${workshops.length} workshops`;
  }
}

function matchesCategory(workshop) {
  return activeCategory === "All" ||
    workshop.category === activeCategory;
}

function updateWorkshops() {
  const shownWorkshops = workshops.filter(matchesCategory);
  renderWorkshops(shownWorkshops);
}

function toggleSave(event) {
  const button = event.target.closest(".save-btn");

  if (!button) {
    return;
  }

  const id = Number(button.dataset.id);
  const savedIndex = savedIds.indexOf(id);

  if (savedIndex === -1) {
    savedIds.push(id);
    button.classList.add("is-saved");
    button.textContent = "Saved ♥";
    button.setAttribute("aria-pressed", "true");
  } else {
    savedIds.splice(savedIndex, 1);
    button.classList.remove("is-saved");
    button.textContent = "Save";
    button.setAttribute("aria-pressed", "false");
  }

  if (savedCount) {
    savedCount.textContent = savedIds.length;
  }
}

function changeCategory(event) {
  const selectedButton = event.currentTarget;
  activeCategory = selectedButton.dataset.category;

  const buttons = document.querySelectorAll(".filter-btn");

  for (const button of buttons) {
    const isActive = button === selectedButton;

    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  }

  updateWorkshops();
}

if (workshopList) {
  updateWorkshops();
  workshopList.addEventListener("click", toggleSave);

  const filterButtons = document.querySelectorAll(".filter-btn");

  for (const button of filterButtons) {
    button.addEventListener("click", changeCategory);
  }
}


const form = document.querySelector("#contactForm");

function fillTopicSelect() {
  const topicSelect = document.querySelector("#topic");

  topicSelect.innerHTML =
    '<option value="">Choose a workshop</option>';

  for (const workshop of workshops) {
    const option = document.createElement("option");

    option.value = workshop.id;
    option.textContent = workshop.title;

    topicSelect.appendChild(option);
  }


  const parameters = new URLSearchParams(window.location.search);
  const selectedWorkshop = parameters.get("workshop");

  for (const option of topicSelect.options) {
    if (selectedWorkshop !== null &&
        option.value === selectedWorkshop) {
      topicSelect.value = selectedWorkshop;
      break;
    }
  }
}


function updateCharCount() {
  const message = document.querySelector("#message");
  const charCount = document.querySelector("#charCount");

  charCount.textContent =
    `${message.value.length} / ${message.maxLength} characters`;
}


function showError(input, message) {
  input.classList.add("is-invalid");
  input.setAttribute("aria-invalid", "true");

  const feedback = document.querySelector(`#${input.id}Feedback`);
  feedback.textContent = message;
}


function clearError(input) {
  input.classList.remove("is-invalid");
  input.removeAttribute("aria-invalid");

  const feedback = document.querySelector(`#${input.id}Feedback`);
  feedback.textContent = "";
}

function checkField(input) {
  clearError(input);

  if (input.validity.valueMissing) {
    if (input.type === "checkbox") {
      showError(input, "Please tick this box.");
    } else {
      showError(input, "This field is required.");
    }

    return false;
  }

  if (input.validity.typeMismatch) {
    showError(input, "Enter a valid email address.");
    return false;
  }

  if (input.tagName === "TEXTAREA" &&
      input.value.trim().length < input.minLength) {
    showError(
      input,
      `Please write at least ${input.minLength} characters.`
    );
    return false;
  }

  if (input.type === "text" && input.value.trim() === "") {
    showError(input, "Please enter your name.");
    return false;
  }

  return true;
}


function submitForm(event) {
  event.preventDefault();

  const confirmBox = document.querySelector("#confirmBox");
  confirmBox.classList.add("d-none");

  const requiredFields = form.querySelectorAll("[required]");
  let allGood = true;

  for (const field of requiredFields) {
    if (!checkField(field)) {
      allGood = false;
    }
  }

  if (!allGood) {
    form.querySelector(".is-invalid").focus();
    return;
  }

  const firstName = document.querySelector("#firstName");

  confirmBox.textContent =
    `Thanks, ${firstName.value.trim()}! Your demo form is complete. No message was sent or stored.`;

  confirmBox.classList.remove("d-none");

  form.reset();
  updateCharCount();
}

function recheckField(event) {
  const field = event.target;

  if (field.classList.contains("is-invalid")) {
    checkField(field);
  }

  document.querySelector("#confirmBox").classList.add("d-none");
}

if (form) {
  fillTopicSelect();
  updateCharCount();

  const message = document.querySelector("#message");

  message.addEventListener("input", updateCharCount);
  form.addEventListener("submit", submitForm);
  form.addEventListener("input", recheckField);
}