const studentId = localStorage.getItem('student_id');
const studentName = localStorage.getItem('student_name');
let allCourses = [];

function safeText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function logoutUser() {
  localStorage.removeItem('student_id');
  localStorage.removeItem('student_name');
  window.location.href = 'index.html';
}

function showTab(sectionId) {
  document.getElementById('recSection').style.display = 'none';
  document.getElementById('searchSection').style.display = 'none';
  document.getElementById('profileSection').style.display = 'none';

  document.getElementById('btnRec').className = '';
  document.getElementById('btnSearch').className = '';
  document.getElementById('btnProfile').className = '';

  document.getElementById(sectionId).style.display = 'block';

  if (sectionId === 'recSection') {
    document.getElementById('btnRec').className = 'active';
    loadRecommendations();
  }
  if (sectionId === 'searchSection') {
    document.getElementById('btnSearch').className = 'active';
  }
  if (sectionId === 'profileSection') {
    document.getElementById('btnProfile').className = 'active';
  }
}

function levelBadgeHtml(level) {
  const val = level || 'ALL';
  if (val === 'UG') return '<span class="badge badge-ug">Level: UG</span> ';
  if (val === 'PG') return '<span class="badge badge-pg">Level: PG</span> ';
  return '<span class="badge badge-all">Level: All Levels</span> ';
}

// Display scholarship cards in a container
function showScholarships(list, boxId, emptyText) {
  const box = document.getElementById(boxId);

  if (list.length === 0) {
    box.innerHTML = '<div class="card">' + safeText(emptyText) + '</div>';
    return;
  }

  let html = '';
  for (let i = 0; i < list.length; i++) {
    const s = list[i];
    const course = s.courses && s.courses.length > 0
      ? s.courses.join(', ')
      : (s.course_name ? s.course_name : 'All Courses');
    const maxIncome = s.max_fam_income !== null ? 'Rs. ' + s.max_fam_income : 'No limit';
    const minMarks = s.min_marks !== null ? s.min_marks + '%' : 'None';
    const deadline = s.deadline ? s.deadline : 'No deadline';

    html += '<div class="card">';
    html += '<h3>' + safeText(s.sch_name) + '</h3>';
    html += '<p>' + levelBadgeHtml(s.target_level);
    html += '<span class="badge">' + safeText(s.p_name) + ' (' + safeText(s.p_type) + ')</span> ';
    html += '<span class="badge">Course: ' + safeText(course) + '</span></p>';
    html += '<p><b>Amount:</b> Rs. ' + safeText(s.sch_amt);
    html += ' | <b>Max Income:</b> ' + safeText(maxIncome);
    html += ' | <b>Min Marks:</b> ' + safeText(minMarks);
    html += ' | <b>Deadline:</b> ' + safeText(deadline) + '</p>';
    html += '<a href="details.html?id=' + s.sch_id + '"><button type="button">View Details & Check Eligibility</button></a>';
    html += '</div>';
  }

  box.innerHTML = html;
}

// Filter Search Course dropdown when Level (All / UG / PG) changes
function filterSearchCourses() {
  const selectedLevel = document.getElementById('sLevel').value;
  const searchDrop = document.getElementById('sCourse');
  const prevValue = searchDrop.value;

  searchDrop.innerHTML = '<option value="">All Courses</option>';
  for (let i = 0; i < allCourses.length; i++) {
    const c = allCourses[i];
    const cLevel = c.course_level || 'UG';
    if (selectedLevel === 'ALL' || cLevel === selectedLevel) {
      const label = c.course_name + (selectedLevel === 'ALL' && c.course_level ? ' (' + c.course_level + ')' : '');
      searchDrop.innerHTML += '<option value="' + c.course_id + '">' + safeText(label) + '</option>';
    }
  }

  // Keep previous selection if it still exists in the filtered list
  searchDrop.value = prevValue;
  if (searchDrop.value !== prevValue) {
    searchDrop.value = '';
  }
}

// Fill dropdowns from database
async function loadCategories() {
  const res = await fetch('/api/categories');
  const categories = await res.json();

  const searchDrop = document.getElementById('sCategory');
  const profileDrop = document.getElementById('pCategory');

  searchDrop.innerHTML = '<option value="">All Categories</option>';
  profileDrop.innerHTML = '<option value="">Select Category</option>';

  for (let i = 0; i < categories.length; i++) {
    const c = categories[i];
    const option = '<option value="' + c.category_id + '">' + safeText(c.category_name) + '</option>';
    searchDrop.innerHTML += option;
    profileDrop.innerHTML += option;
  }
}

async function loadCourses() {
  const res = await fetch('/api/courses');
  allCourses = await res.json();

  const profileDrop = document.getElementById('pCourse');
  profileDrop.innerHTML = '<option value="">Select Course</option>';

  for (let i = 0; i < allCourses.length; i++) {
    const c = allCourses[i];
    const label = c.course_name + (c.course_level ? ' (' + c.course_level + ')' : '');
    profileDrop.innerHTML += '<option value="' + c.course_id + '">' + safeText(label) + '</option>';
  }

  filterSearchCourses();
}

async function loadProviders() {
  const res = await fetch('/api/providers');
  const providers = await res.json();

  const searchDrop = document.getElementById('sProvider');
  searchDrop.innerHTML = '<option value="">All Providers</option>';

  for (let i = 0; i < providers.length; i++) {
    const p = providers[i];
    searchDrop.innerHTML += '<option value="' + p.p_id + '">' + safeText(p.p_name) + '</option>';
  }
}

// Load saved student profile
async function loadProfile() {
  const res = await fetch('/api/profile/' + studentId);
  if (!res.ok) {
    logoutUser();
    return;
  }

  const p = await res.json();
  document.getElementById('pName').value = p.student_name || '';
  document.getElementById('pEmail').value = p.email || '';

  if (p.category_id) document.getElementById('pCategory').value = p.category_id;
  if (p.course_id) document.getElementById('pCourse').value = p.course_id;
  if (p.family_income !== null) document.getElementById('pIncome').value = p.family_income;
  if (p.college_name) document.getElementById('pCollege').value = p.college_name;
  if (p.previous_year_marks !== null) document.getElementById('pMarks').value = p.previous_year_marks;
}

// Save student profile
async function saveProfile(event) {
  event.preventDefault();

  const res = await fetch('/api/profile', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      student_id: studentId,
      category_id: document.getElementById('pCategory').value,
      course_id: document.getElementById('pCourse').value,
      family_income: document.getElementById('pIncome').value,
      college_name: document.getElementById('pCollege').value,
      previous_year_marks: document.getElementById('pMarks').value
    })
  });

  const data = await res.json();
  const msg = document.getElementById('profileMsg');

  if (res.ok) {
    msg.innerText = data.message;
    msg.className = 'msg success';
  } else {
    msg.innerText = data.error;
    msg.className = 'msg error';
  }
}

// Load recommendations
async function loadRecommendations() {
  const res = await fetch('/api/recommendations/' + studentId);
  const data = await res.json();

  if (!res.ok) {
    showScholarships([], 'recList', data.error || 'Could not load recommendations.');
    return;
  }

  if (!data.hasProfile) {
    document.getElementById('recList').innerHTML =
      '<div class="card">' +
      '<p>Please complete your profile first to see recommendations.</p>' +
      '<button type="button" onclick="showTab(\'profileSection\')">Go to My Profile</button>' +
      '</div>';
    return;
  }

  showScholarships(data.scholarships, 'recList', 'No matching scholarships found for your profile.');
}

// Search scholarships using form filters
async function searchScholarships(event) {
  if (event) {
    event.preventDefault();
  }

  const name = document.getElementById('sName').value;
  const level = document.getElementById('sLevel').value;
  const courseId = document.getElementById('sCourse').value;
  const categoryId = document.getElementById('sCategory').value;
  const providerId = document.getElementById('sProvider').value;
  const income = document.getElementById('sIncome').value;
  const marks = document.getElementById('sMarks').value;

  const url = '/api/scholarships'
    + '?name=' + encodeURIComponent(name)
    + '&level=' + encodeURIComponent(level)
    + '&course_id=' + encodeURIComponent(courseId)
    + '&category_id=' + encodeURIComponent(categoryId)
    + '&p_id=' + encodeURIComponent(providerId)
    + '&income=' + encodeURIComponent(income)
    + '&marks=' + encodeURIComponent(marks);

  const res = await fetch(url);
  const list = await res.json();

  if (!res.ok) {
    showScholarships([], 'searchResults', list.error || 'Search failed.');
    return;
  }

  showScholarships(list, 'searchResults', 'No scholarships matched your filters.');
}

function resetSearch() {
  document.getElementById('searchForm').reset();
  document.getElementById('sLevel').value = 'ALL';
  filterSearchCourses();
  searchScholarships();
}

// Runs when dashboard.html opens
async function startDashboard() {
  if (!studentId) {
    window.location.href = 'index.html';
    return;
  }

  document.getElementById('welcomeUser').innerText = 'Hi, ' + studentName;

  await loadCategories();
  await loadCourses();
  await loadProviders();
  await loadProfile();
  await loadRecommendations();
  await searchScholarships();
}

startDashboard();
