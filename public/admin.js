let adminEmail = localStorage.getItem('admin_email');
let isAdmin = localStorage.getItem('admin_logged_in');

function safeText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function showAdminMsg(text, type) {
  const box = document.getElementById('adminMsg');
  box.innerText = text;
  box.className = 'msg ' + type;
}

function clearAdminMsg() {
  const box = document.getElementById('adminMsg');
  box.innerText = '';
  box.className = 'msg';
}

// ==========================================
// LOGIN & LOGOUT
// ==========================================

async function loginAdmin(event) {
  event.preventDefault();

  const email = document.getElementById('adminEmail').value;
  const password = document.getElementById('adminPassword').value;
  const msg = document.getElementById('adminLoginMsg');

  const res = await fetch('/api/admin/login', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email: email, password: password })
  });

  const data = await res.json();

  if (res.ok) {
    localStorage.setItem('admin_logged_in', 'yes');
    localStorage.setItem('admin_email', data.admin_email);
    adminEmail = data.admin_email;
    isAdmin = 'yes';
    msg.className = 'msg';
    await openAdminPanel();
  } else {
    msg.innerText = data.error;
    msg.className = 'msg error';
  }
}

function logoutAdmin() {
  localStorage.removeItem('admin_logged_in');
  localStorage.removeItem('admin_email');
  adminEmail = null;
  isAdmin = null;
  document.getElementById('adminPanel').style.display = 'none';
  document.getElementById('adminLogoutBtn').style.display = 'none';
  document.getElementById('adminLoginBox').style.display = 'block';
}

// ==========================================
// NAVIGATION TABS
// ==========================================

function showAdminTab(sectionId) {
  document.getElementById('listSection').style.display = 'none';
  document.getElementById('formSection').style.display = 'none';
  document.getElementById('traceSection').style.display = 'none';

  document.getElementById('tabListBtn').className = '';
  document.getElementById('tabFormBtn').className = '';
  document.getElementById('tabTraceBtn').className = '';

  document.getElementById(sectionId).style.display = 'block';

  if (sectionId === 'listSection') {
    document.getElementById('tabListBtn').className = 'active';
    loadAllScholarships();
  }
  if (sectionId === 'formSection') {
    document.getElementById('tabFormBtn').className = 'active';
  }
  if (sectionId === 'traceSection') {
    document.getElementById('tabTraceBtn').className = 'active';
    loadLogs();
  }
}

// ==========================================
// ALL COURSES & ALL CATEGORIES CHECKBOX TOGGLES
// ==========================================

function filterAdminCourseBoxes(level) {
  document.getElementById('chipAll').className = level === 'ALL' ? 'chip-btn active' : 'chip-btn';
  document.getElementById('chipUG').className = level === 'UG' ? 'chip-btn active' : 'chip-btn';
  document.getElementById('chipPG').className = level === 'PG' ? 'chip-btn active' : 'chip-btn';

  const items = document.querySelectorAll('#fCourseBoxes .checkbox-item[data-level]');
  for (let i = 0; i < items.length; i++) {
    const itemLevel = items[i].getAttribute('data-level');
    if (level === 'ALL' || itemLevel === level) {
      items[i].style.display = 'inline-flex';
    } else {
      items[i].style.display = 'none';
    }
  }
}

function selectCoursesByLevel(level) {
  const allBox = document.getElementById('allCoursesCheck');
  if (allBox) allBox.checked = false;

  const boxes = document.getElementsByName('courseCheck');
  for (let i = 0; i < boxes.length; i++) {
    const itemLevel = boxes[i].getAttribute('data-level');
    if (itemLevel === level) {
      boxes[i].checked = true;
    }
  }
  syncAllCoursesCheckbox();
}

function toggleAllCourses(checked) {
  const boxes = document.getElementsByName('courseCheck');
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].checked = checked;
  }
}

function syncAllCoursesCheckbox() {
  const allBox = document.getElementById('allCoursesCheck');
  const boxes = document.getElementsByName('courseCheck');
  let allChecked = boxes.length > 0;
  for (let i = 0; i < boxes.length; i++) {
    if (!boxes[i].checked) {
      allChecked = false;
    }
  }
  if (allBox) {
    allBox.checked = allChecked;
  }
}

function toggleAllCategories(checked) {
  const boxes = document.getElementsByName('catCheck');
  for (let i = 0; i < boxes.length; i++) {
    boxes[i].checked = checked;
  }
}

function syncAllCategoriesCheckbox() {
  const allBox = document.getElementById('allCategoriesCheck');
  const boxes = document.getElementsByName('catCheck');
  let allChecked = boxes.length > 0;
  for (let i = 0; i < boxes.length; i++) {
    if (!boxes[i].checked) {
      allChecked = false;
    }
  }
  if (allBox) {
    allBox.checked = allChecked;
  }
}

// ==========================================
// LOAD DROPDOWNS & CHECKBOX GROUPS FROM DB
// ==========================================

async function loadAdminDropdowns() {
  // Providers dropdown
  const pRes = await fetch('/api/providers');
  const providers = await pRes.json();
  const pDrop = document.getElementById('fProvider');
  pDrop.innerHTML = '<option value="">Select Provider</option>';
  for (let i = 0; i < providers.length; i++) {
    pDrop.innerHTML += '<option value="' + providers[i].p_id + '">' + safeText(providers[i].p_name) + ' (' + safeText(providers[i].p_type) + ')</option>';
  }

  // Course checkboxes (All Courses + every row from course table)
  const cRes = await fetch('/api/courses');
  const courses = await cRes.json();
  const courseBox = document.getElementById('fCourseBoxes');
  let courseHtml = '<label class="checkbox-item all-option">';
  courseHtml += '<input type="checkbox" id="allCoursesCheck" onchange="toggleAllCourses(this.checked)"> ';
  courseHtml += 'All Courses';
  courseHtml += '</label>';
  for (let i = 0; i < courses.length; i++) {
    const cLevel = courses[i].course_level || 'UG';
    courseHtml += '<label class="checkbox-item" data-level="' + safeText(cLevel) + '">';
    courseHtml += '<input type="checkbox" name="courseCheck" data-level="' + safeText(cLevel) + '" value="' + courses[i].course_id + '" onchange="syncAllCoursesCheckbox()"> ';
    courseHtml += safeText(courses[i].course_name) + ' (' + safeText(cLevel) + ')';
    courseHtml += '</label>';
  }
  courseBox.innerHTML = courseHtml;

  // Category checkboxes (All Categories + every row from category table)
  const catRes = await fetch('/api/categories');
  const categories = await catRes.json();
  const catBox = document.getElementById('fCategoryBoxes');
  let catHtml = '<label class="checkbox-item all-option">';
  catHtml += '<input type="checkbox" id="allCategoriesCheck" onchange="toggleAllCategories(this.checked)"> ';
  catHtml += 'All Categories';
  catHtml += '</label>';
  for (let i = 0; i < categories.length; i++) {
    catHtml += '<label class="checkbox-item">';
    catHtml += '<input type="checkbox" name="catCheck" value="' + categories[i].category_id + '" onchange="syncAllCategoriesCheckbox()"> ';
    catHtml += safeText(categories[i].category_name);
    catHtml += '</label>';
  }
  catBox.innerHTML = catHtml;
}

// ==========================================
// LIST ALL SCHOLARSHIPS
// ==========================================

async function loadAllScholarships() {
  const res = await fetch('/api/admin/scholarships');
  const rows = await res.json();
  const tbody = document.getElementById('adminSchTable');

  if (!res.ok || rows.length === 0) {
    tbody.innerHTML = '<tr><td colspan="12">No scholarships found in database.</td></tr>';
    return;
  }

  let html = '';
  for (let i = 0; i < rows.length; i++) {
    const s = rows[i];
    const cats = s.categories && s.categories.length > 0 ? s.categories.join(', ') : 'None';
    const coursesText = s.courses && s.courses.length > 0 ? s.courses.join(', ') : 'All Courses';
    const lvl = s.target_level || 'ALL';
    const lvlBadge = lvl === 'UG'
      ? '<span class="badge badge-ug">UG</span>'
      : (lvl === 'PG' ? '<span class="badge badge-pg">PG</span>' : '<span class="badge badge-all">ALL</span>');
    const maxInc = s.max_fam_income !== null ? 'Rs. ' + s.max_fam_income : 'No limit';
    const minM = s.min_marks !== null ? s.min_marks + '%' : 'None';
    const dead = s.deadline ? s.deadline : '-';
    const statusBadge = s.is_active === 'Y'
      ? '<span class="badge badge-active">Active</span>'
      : '<span class="badge badge-inactive">Inactive</span>';

    html += '<tr>';
    html += '<td>' + s.sch_id + '</td>';
    html += '<td><b>' + safeText(s.sch_name) + '</b></td>';
    html += '<td>' + safeText(s.p_name) + '</td>';
    html += '<td>' + lvlBadge + '</td>';
    html += '<td>' + safeText(coursesText) + '</td>';
    html += '<td>' + safeText(cats) + '</td>';
    html += '<td>Rs. ' + safeText(s.sch_amt) + '</td>';
    html += '<td>' + safeText(maxInc) + '</td>';
    html += '<td>' + safeText(minM) + '</td>';
    html += '<td>' + safeText(dead) + '</td>';
    html += '<td>' + statusBadge + '</td>';
    html += '<td style="white-space: nowrap;">';
    html += '<button type="button" class="small" onclick="editScholarship(' + s.sch_id + ')">Edit</button> ';
    html += '<button type="button" class="small danger" onclick="deleteScholarship(' + s.sch_id + ')">Delete</button>';
    html += '</td>';
    html += '</tr>';
  }

  tbody.innerHTML = html;
}

// ==========================================
// ADD & EDIT SCHOLARSHIP FORM
// ==========================================

function resetScholarshipForm() {
  document.getElementById('schForm').reset();
  document.getElementById('editSchId').value = '';
  document.getElementById('fLevel').value = 'ALL';
  document.getElementById('fActive').value = 'Y';
  filterAdminCourseBoxes('ALL');

  const allCourseBox = document.getElementById('allCoursesCheck');
  if (allCourseBox) allCourseBox.checked = false;
  const courseBoxes = document.getElementsByName('courseCheck');
  for (let i = 0; i < courseBoxes.length; i++) {
    courseBoxes[i].checked = false;
  }

  const allCatBox = document.getElementById('allCategoriesCheck');
  if (allCatBox) allCatBox.checked = false;
  const catBoxes = document.getElementsByName('catCheck');
  for (let i = 0; i < catBoxes.length; i++) {
    catBoxes[i].checked = false;
  }
}

function openAddForm() {
  clearAdminMsg();
  resetScholarshipForm();
  document.getElementById('formHeading').innerText = 'Add New Scholarship';
  document.getElementById('saveSchBtn').innerText = 'Add Scholarship';
  showAdminTab('formSection');
}

async function editScholarship(schId) {
  clearAdminMsg();
  const res = await fetch('/api/scholarships/' + schId);
  if (!res.ok) {
    showAdminMsg('Could not load scholarship details for editing.', 'error');
    return;
  }

  const data = await res.json();
  const s = data.scholarship;
  const categories = data.categories || [];
  const courses = data.courses || [];
  const steps = data.steps || [];

  resetScholarshipForm();
  document.getElementById('editSchId').value = s.sch_id;
  document.getElementById('formHeading').innerText = 'Edit Scholarship #' + s.sch_id;
  document.getElementById('saveSchBtn').innerText = 'Update Scholarship';

  document.getElementById('fName').value = s.sch_name || '';
  document.getElementById('fProvider').value = s.p_id || '';
  document.getElementById('fAmt').value = s.sch_amt !== null ? s.sch_amt : '';
  document.getElementById('fMaxIncome').value = s.max_fam_income !== null ? s.max_fam_income : '';
  document.getElementById('fMinMarks').value = s.min_marks !== null ? s.min_marks : '';
  document.getElementById('fDeadline').value = s.deadline || '';
  document.getElementById('fLevel').value = s.target_level || 'ALL';
  document.getElementById('fActive').value = s.is_active || 'Y';
  document.getElementById('fOfficialLink').value = s.official_link || '';
  document.getElementById('fPlatformLink').value = s.platform_link || '';

  // Tick mapped courses (if none saved, treat as All Courses)
  const courseBoxes = document.getElementsByName('courseCheck');
  if (courses.length === 0) {
    const allCourseBox = document.getElementById('allCoursesCheck');
    if (allCourseBox) {
      allCourseBox.checked = true;
      toggleAllCourses(true);
    }
  } else {
    for (let i = 0; i < courseBoxes.length; i++) {
      for (let j = 0; j < courses.length; j++) {
        if (Number(courseBoxes[i].value) === Number(courses[j].course_id)) {
          courseBoxes[i].checked = true;
        }
      }
    }
    syncAllCoursesCheckbox();
  }

  // Tick mapped categories
  const catBoxes = document.getElementsByName('catCheck');
  for (let i = 0; i < catBoxes.length; i++) {
    for (let j = 0; j < categories.length; j++) {
      if (Number(catBoxes[i].value) === Number(categories[j].category_id)) {
        catBoxes[i].checked = true;
      }
    }
  }
  syncAllCategoriesCheckbox();

  // Fill steps textarea
  let stepsText = '';
  for (let i = 0; i < steps.length; i++) {
    if (i > 0) stepsText += '\n';
    stepsText += steps[i].step_description;
  }
  document.getElementById('fSteps').value = stepsText;

  showAdminTab('formSection');
}

function cancelEdit() {
  clearAdminMsg();
  showAdminTab('listSection');
}

async function saveScholarship(event) {
  event.preventDefault();

  const editId = document.getElementById('editSchId').value;

  const selectedCats = [];
  const catBoxes = document.getElementsByName('catCheck');
  for (let i = 0; i < catBoxes.length; i++) {
    if (catBoxes[i].checked) {
      selectedCats.push(Number(catBoxes[i].value));
    }
  }

  const allCoursesBox = document.getElementById('allCoursesCheck');
  const allCoursesChecked = allCoursesBox ? allCoursesBox.checked : false;
  const selectedCourses = [];
  const courseBoxes = document.getElementsByName('courseCheck');
  for (let i = 0; i < courseBoxes.length; i++) {
    if (courseBoxes[i].checked) {
      selectedCourses.push(Number(courseBoxes[i].value));
    }
  }

  const payload = {
    sch_name: document.getElementById('fName').value,
    p_id: document.getElementById('fProvider').value,
    all_courses: allCoursesChecked || selectedCourses.length === 0,
    course_ids: selectedCourses,
    sch_amt: document.getElementById('fAmt').value,
    max_fam_income: document.getElementById('fMaxIncome').value,
    min_marks: document.getElementById('fMinMarks').value,
    deadline: document.getElementById('fDeadline').value,
    target_level: document.getElementById('fLevel').value,
    is_active: document.getElementById('fActive').value,
    official_link: document.getElementById('fOfficialLink').value,
    platform_link: document.getElementById('fPlatformLink').value,
    category_ids: selectedCats,
    steps: document.getElementById('fSteps').value,
    admin_email: adminEmail
  };

  let url = '/api/admin/scholarships';
  let method = 'POST';
  if (editId !== '') {
    url = '/api/admin/scholarships/' + editId;
    method = 'PUT';
  }

  const res = await fetch(url, {
    method: method,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const data = await res.json();

  if (res.ok) {
    showAdminMsg(data.message, 'success');
    showAdminTab('listSection');
  } else {
    showAdminMsg(data.error || 'Could not save scholarship.', 'error');
  }
}

// ==========================================
// DELETE SCHOLARSHIP (ALL LINKED ROWS + TRACE)
// ==========================================

async function deleteScholarship(schId) {
  const confirmed = confirm(
    'Delete scholarship #' + schId + ' completely?\nThis removes it from scholarship, scholarship_category, scholarship_course, and scholarship_steps, and saves a full delete trace in admin_logs.json.'
  );
  if (!confirmed) {
    return;
  }

  const res = await fetch(
    '/api/admin/scholarships/' + schId + '?admin_email=' + encodeURIComponent(adminEmail || ''),
    { method: 'DELETE' }
  );

  const data = await res.json();
  if (res.ok) {
    showAdminMsg(data.message, 'success');
    loadAllScholarships();
  } else {
    showAdminMsg(data.error || 'Could not delete scholarship.', 'error');
  }
}

// ==========================================
// ACTIVITY TRACE LOGS
// ==========================================

async function loadLogs() {
  const filter = document.getElementById('logFilter').value;
  const res = await fetch('/api/admin/logs?action=' + encodeURIComponent(filter));
  const logs = await res.json();
  const tbody = document.getElementById('traceTableBody');

  if (!res.ok || logs.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6">No activity trace recorded yet.</td></tr>';
    return;
  }

  let html = '';
  for (let i = 0; i < logs.length; i++) {
    const log = logs[i];
    let badgeClass = 'badge';
    if (log.action === 'ADD') badgeClass = 'badge badge-add';
    if (log.action === 'UPDATE') badgeClass = 'badge badge-update';
    if (log.action === 'DELETE') badgeClass = 'badge badge-delete';

    let detailsHtml = '';
    if (log.details && log.details.length > 0) {
      detailsHtml = '<ul class="log-list">';
      for (let j = 0; j < log.details.length; j++) {
        detailsHtml += '<li>' + safeText(log.details[j]) + '</li>';
      }
      detailsHtml += '</ul>';
    }

    html += '<tr>';
    html += '<td>' + log.log_id + '</td>';
    html += '<td style="white-space: nowrap;">' + safeText(log.timestamp) + '</td>';
    html += '<td><span class="' + badgeClass + '">' + safeText(log.action) + '</span></td>';
    html += '<td>' + safeText(log.admin_email) + '</td>';
    html += '<td>#' + log.sch_id + ' - ' + safeText(log.sch_name) + '</td>';
    html += '<td><b>' + safeText(log.summary) + '</b>' + detailsHtml + '</td>';
    html += '</tr>';
  }

  tbody.innerHTML = html;
}

// ==========================================
// STARTUP
// ==========================================

async function openAdminPanel() {
  document.getElementById('adminLoginBox').style.display = 'none';
  document.getElementById('adminPanel').style.display = 'block';
  document.getElementById('adminLogoutBtn').style.display = 'inline-block';

  await loadAdminDropdowns();
  showAdminTab('listSection');
}

if (isAdmin === 'yes') {
  openAdminPanel();
}
