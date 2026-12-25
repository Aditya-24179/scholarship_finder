const studentId = localStorage.getItem('student_id');
const urlParams = new URLSearchParams(window.location.search);
const schId = urlParams.get('id');

function safeText(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

async function loadDetails() {
  if (!studentId) {
    window.location.href = 'index.html';
    return;
  }

  const profRes = await fetch('/api/profile/' + studentId);
  if (profRes.ok) {
    const prof = await profRes.json();
    if (prof.previous_year_marks !== null) {
      document.getElementById('checkMarks').value = prof.previous_year_marks;
    }
  }

  const res = await fetch('/api/scholarships/' + schId);
  if (!res.ok) {
    document.getElementById('detailsBox').innerHTML = '<p>Scholarship not found.</p>';
    return;
  }

  const data = await res.json();
  const s = data.scholarship;
  const categories = data.categories;
  const courses = data.courses || [];
  const steps = data.steps;

  let catText = '';
  for (let i = 0; i < categories.length; i++) {
    if (i > 0) catText += ', ';
    catText += categories[i].category_name;
  }
  if (catText === '') catText = 'All';

  let courseText = '';
  for (let i = 0; i < courses.length; i++) {
    if (i > 0) courseText += ', ';
    courseText += courses[i].course_name;
  }
  if (courseText === '') courseText = 'All Courses';

  const maxIncome = s.max_fam_income !== null ? 'Rs. ' + s.max_fam_income : 'No limit';
  const minMarks = s.min_marks !== null ? s.min_marks + '%' : 'None';
  const deadline = s.deadline ? s.deadline : 'Not specified';
  const levelVal = s.target_level || 'ALL';
  const levelText = levelVal === 'ALL' ? 'All Levels' : levelVal;

  let html = '';
  html += '<h2>' + safeText(s.sch_name) + '</h2>';
  html += '<p><b>Provider:</b> ' + safeText(s.p_name) + ' (' + safeText(s.p_type) + ')</p>';
  html += '<p><b>Target Level:</b> ' + safeText(levelText) + '</p>';
  html += '<p><b>Eligible Courses:</b> ' + safeText(courseText) + '</p>';
  html += '<p><b>Eligible Categories:</b> ' + safeText(catText) + '</p>';
  html += '<p><b>Amount:</b> Rs. ' + safeText(s.sch_amt) + '</p>';
  html += '<p><b>Max Family Income:</b> ' + safeText(maxIncome) + '</p>';
  html += '<p><b>Minimum Marks:</b> ' + safeText(minMarks) + '</p>';
  html += '<p><b>Deadline:</b> ' + safeText(deadline) + '</p>';
  html += '<div style="margin-top: 14px;">';

  if (s.official_link) {
    html += '<a href="' + safeText(s.official_link) + '" target="_blank"><button type="button">Visit Official Website</button></a> ';
  }
  if (s.platform_link) {
    html += '<a href="' + safeText(s.platform_link) + '" target="_blank"><button type="button" class="secondary">Application Platform</button></a> ';
  }
  if (s.p_website) {
    html += '<a href="' + safeText(s.p_website) + '" target="_blank"><button type="button" class="secondary">Provider Website</button></a>';
  }
  html += '</div>';

  document.getElementById('detailsBox').innerHTML = html;

  const stepsList = document.getElementById('stepsList');
  if (steps.length === 0) {
    stepsList.innerHTML = '<li>No steps listed for this scholarship.</li>';
  } else {
    let stepsHtml = '';
    for (let i = 0; i < steps.length; i++) {
      stepsHtml += '<li style="margin-bottom: 6px;">' + safeText(steps[i].step_description) + '</li>';
    }
    stepsList.innerHTML = stepsHtml;
  }
}

async function checkEligibility() {
  const resBox = document.getElementById('eligResult');
  const marks = document.getElementById('checkMarks').value;

  const res = await fetch('/api/scholarships/' + schId + '/eligibility', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      student_id: studentId,
      previous_year_marks: marks
    })
  });

  const data = await res.json();

  if (!res.ok) {
    resBox.innerText = data.error;
    resBox.className = 'msg error';
    return;
  }

  if (data.eligible) {
    resBox.innerText = 'You are eligible for this scholarship.';
    resBox.className = 'msg success';
  } else {
    let reasonHtml = '<b>Not Eligible:</b><ul>';
    for (let i = 0; i < data.reasons.length; i++) {
      reasonHtml += '<li>' + safeText(data.reasons[i]) + '</li>';
    }
    reasonHtml += '</ul>';
    resBox.innerHTML = reasonHtml;
    resBox.className = 'msg error';
  }
}

loadDetails();
