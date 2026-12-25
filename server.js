const express = require('express');
const path = require('path');
const fs = require('fs');
const connectDB = require('./db');

const app = express();
const PORT = process.env.PORT || 3000;

// Admin login details (change these if you want)
const ADMIN_EMAIL = 'admin@scholarship.com';
const ADMIN_PASSWORD = 'admin123';

// File where every admin ADD / UPDATE / DELETE trace is saved
const LOG_FILE = path.join(__dirname, 'admin_logs.json');

app.use(express.json());

// Allow Netlify frontend (or another domain) to call this backend
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  if (req.method === 'OPTIONS') return res.sendStatus(204);
  next();
});
app.use(express.static(path.join(__dirname, 'public')));

let db;

// Helper: convert empty string to null for optional MySQL columns
function emptyToNull(value) {
  if (value === undefined || value === null || String(value).trim() === '') {
    return null;
  }
  return String(value).trim();
}

// Helper: read admin trace logs from admin_logs.json
function readLogs() {
  if (!fs.existsSync(LOG_FILE)) {
    return [];
  }
  const text = fs.readFileSync(LOG_FILE, 'utf8');
  if (!text.trim()) {
    return [];
  }
  return JSON.parse(text);
}

// Helper: save a new trace entry into admin_logs.json
function saveLog(action, adminEmail, schId, schName, summary, details) {
  const logs = readLogs();
  const nextLogId = logs.length > 0 ? logs[0].log_id + 1 : 1;

  const entry = {
    log_id: nextLogId,
    timestamp: new Date().toLocaleString(),
    action: action,
    admin_email: adminEmail || ADMIN_EMAIL,
    sch_id: schId,
    sch_name: schName,
    summary: summary,
    details: details
  };

  logs.unshift(entry);
  fs.writeFileSync(LOG_FILE, JSON.stringify(logs, null, 2));
}

// Helper: turn IDs array into clean unique positive number array
function cleanIdList(list) {
  if (!Array.isArray(list)) {
    return [];
  }
  const result = [];
  for (let i = 0; i < list.length; i++) {
    const num = Number(list[i]);
    if (!isNaN(num) && num > 0 && result.indexOf(num) === -1) {
      result.push(num);
    }
  }
  return result;
}

// Helper: turn steps array or newline text into clean non-empty array of strings
function cleanSteps(stepsInput) {
  let rawLines = [];
  if (Array.isArray(stepsInput)) {
    rawLines = stepsInput;
  } else if (typeof stepsInput === 'string') {
    rawLines = stepsInput.split('\n');
  }

  const cleaned = [];
  for (let i = 0; i < rawLines.length; i++) {
    const line = String(rawLines[i]).trim();
    if (line !== '') {
      cleaned.push(line);
    }
  }
  return cleaned;
}

// Helper: compare two nullable numbers
function sameNumber(a, b) {
  if (a === null && b === null) return true;
  if (a === null || b === null) return false;
  return Number(a) === Number(b);
}

// Helper: compare two nullable strings
function sameText(a, b) {
  const valA = a === null || a === undefined ? '' : String(a).trim();
  const valB = b === null || b === undefined ? '' : String(b).trim();
  return valA === valB;
}

function stepTextList(stepRows) {
  const list = [];
  for (let i = 0; i < stepRows.length; i++) {
    list.push(stepRows[i].step_description);
  }
  return list;
}

function categoryNameList(catRows) {
  const list = [];
  for (let i = 0; i < catRows.length; i++) {
    list.push(catRows[i].category_name);
  }
  return list;
}

function courseNameList(courseRows) {
  const list = [];
  for (let i = 0; i < courseRows.length; i++) {
    list.push(courseRows[i].course_name);
  }
  return list;
}

// Helper: fetch one scholarship with its mapped categories, mapped courses, and steps
async function getFullScholarship(schId) {
  const [rows] = await db.query(
    `SELECT s.sch_id, s.p_id, s.course_id, s.sch_name, s.sch_amt,
            s.max_fam_income, s.min_marks, s.target_level,
            DATE_FORMAT(s.deadline, '%Y-%m-%d') AS deadline,
            s.official_link, s.platform_link, s.is_active,
            p.p_name, p.p_type, p.p_website, c.course_name
     FROM scholarship s
     JOIN provider p ON s.p_id = p.p_id
     LEFT JOIN course c ON s.course_id = c.course_id
     WHERE s.sch_id = ?`,
    [schId]
  );

  if (rows.length === 0) {
    return null;
  }

  const [categories] = await db.query(
    `SELECT c.category_id, c.category_name
     FROM scholarship_category sc
     JOIN category c ON sc.category_id = c.category_id
     WHERE sc.sch_id = ?
     ORDER BY c.category_id ASC`,
    [schId]
  );

  let [courses] = await db.query(
    `SELECT c.course_id, c.course_name
     FROM scholarship_course sc
     JOIN course c ON sc.course_id = c.course_id
     WHERE sc.sch_id = ?
     ORDER BY c.course_id ASC`,
    [schId]
  );

  // Fallback for older rows that only set scholarship.course_id
  if (courses.length === 0 && rows[0].course_id !== null) {
    courses = [{ course_id: rows[0].course_id, course_name: rows[0].course_name }];
  }

  const [steps] = await db.query(
    'SELECT step_no, step_description FROM scholarship_steps WHERE sch_id = ? ORDER BY step_no ASC',
    [schId]
  );

  return { scholarship: rows[0], categories: categories, courses: courses, steps: steps };
}

// Helper: attach mapped course names array to a list of scholarship rows
async function attachCoursesToRows(rows) {
  const [allCourseLinks] = await db.query(
    `SELECT sc.sch_id, c.course_name
     FROM scholarship_course sc
     JOIN course c ON sc.course_id = c.course_id
     ORDER BY c.course_id ASC`
  );

  for (let i = 0; i < rows.length; i++) {
    const names = [];
    for (let j = 0; j < allCourseLinks.length; j++) {
      if (allCourseLinks[j].sch_id === rows[i].sch_id) {
        names.push(allCourseLinks[j].course_name);
      }
    }
    if (names.length === 0 && rows[i].course_name) {
      names.push(rows[i].course_name);
    }
    rows[i].courses = names;
  }
}

// ==========================================
// STUDENT ROUTES
// ==========================================

// 1. Register a new student (FR1)
app.post('/api/register', async (req, res) => {
  try {
    const name = req.body.student_name;
    const email = req.body.email;
    const password = req.body.password;

    if (!name || !email || !password) {
      return res.status(400).json({ error: 'All fields are required.' });
    }
    if (password.length < 8) {
      return res.status(400).json({ error: 'Password must be at least 8 characters.' });
    }

    const [existing] = await db.query(
      'SELECT student_id FROM student WHERE email = ?',
      [email.trim()]
    );
    if (existing.length > 0) {
      return res.status(409).json({ error: 'Email is already registered.' });
    }

    await db.query(
      'INSERT INTO student (student_name, email, password_hash) VALUES (?, ?, ?)',
      [name.trim(), email.trim(), password]
    );

    res.status(201).json({ message: 'Account created! You can log in now.' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Error during registration.' });
  }
});

// 2. Login student (FR2)
app.post('/api/login', async (req, res) => {
  try {
    const email = req.body.email;
    const password = req.body.password;

    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }

    const [rows] = await db.query(
      'SELECT * FROM student WHERE email = ?',
      [email.trim()]
    );
    if (rows.length === 0) {
      return res.status(401).json({ error: 'Email not found. Please register first.' });
    }

    const user = rows[0];
    if (password !== user.password_hash) {
      return res.status(401).json({ error: 'Incorrect password.' });
    }

    res.json({
      message: 'Login successful',
      student_id: user.student_id,
      student_name: user.student_name
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Error during login.' });
  }
});

// 3. Dropdown / checkbox lists directly from database tables
app.get('/api/categories', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT * FROM category ORDER BY category_name');
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not load categories.' });
  }
});

app.get('/api/courses', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT course_id, course_name, course_level FROM course ORDER BY course_level, course_name');
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not load courses.' });
  }
});

app.get('/api/providers', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT p_id, p_name, p_type FROM provider ORDER BY p_name');
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not load providers.' });
  }
});

// 4. Get student profile (FR3)
app.get('/api/profile/:studentId', async (req, res) => {
  try {
    const studentId = req.params.studentId;
    const [rows] = await db.query(
      `SELECT s.student_id, s.student_name, s.email,
              p.category_id, p.course_id, p.family_income,
              p.college_name, p.previous_year_marks
       FROM student s
       LEFT JOIN student_profile p ON s.student_id = p.student_id
       WHERE s.student_id = ?`,
      [studentId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ error: 'Student not found.' });
    }
    res.json(rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not load profile.' });
  }
});

// 5. Save or update student profile (FR3)
app.post('/api/profile', async (req, res) => {
  try {
    const studentId = req.body.student_id;
    const categoryId = req.body.category_id;
    const courseId = req.body.course_id;
    const familyIncome = req.body.family_income;
    const collegeName = req.body.college_name;
    const marks = req.body.previous_year_marks;

    if (!studentId || !categoryId || !courseId || familyIncome === '' || familyIncome === undefined || !collegeName || marks === '' || marks === undefined) {
      return res.status(400).json({ error: 'Please fill in all profile fields.' });
    }

    const [existing] = await db.query(
      'SELECT student_id FROM student_profile WHERE student_id = ?',
      [studentId]
    );

    if (existing.length > 0) {
      await db.query(
        `UPDATE student_profile
         SET category_id = ?, course_id = ?, family_income = ?, college_name = ?, previous_year_marks = ?
         WHERE student_id = ?`,
        [categoryId, courseId, familyIncome, collegeName.trim(), marks, studentId]
      );
    } else {
      await db.query(
        `INSERT INTO student_profile (student_id, category_id, course_id, family_income, college_name, previous_year_marks)
         VALUES (?, ?, ?, ?, ?, ?)`,
        [studentId, categoryId, courseId, familyIncome, collegeName.trim(), marks]
      );
    }

    res.json({ message: 'Profile saved successfully.' });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not save profile.' });
  }
});

// 6. Recommendations based on student profile (FR4) - checks multi-course & All Courses
app.get('/api/recommendations/:studentId', async (req, res) => {
  try {
    const studentId = req.params.studentId;
    const [profiles] = await db.query(
      `SELECT sp.*, c.course_level
       FROM student_profile sp
       LEFT JOIN course c ON sp.course_id = c.course_id
       WHERE sp.student_id = ?`,
      [studentId]
    );

    if (profiles.length === 0) {
      return res.json({ hasProfile: false, scholarships: [] });
    }

    const profile = profiles[0];
    const studentLevel = profile.course_level || 'UG';
    const [rows] = await db.query(
      `SELECT DISTINCT s.sch_id, s.sch_name, s.sch_amt, s.max_fam_income, s.min_marks, s.target_level,
              DATE_FORMAT(s.deadline, '%Y-%m-%d') AS deadline,
              (s.deadline IS NULL) AS deadline_is_null,
              p.p_name, p.p_type, c.course_name
       FROM scholarship s
       JOIN provider p ON s.p_id = p.p_id
       JOIN scholarship_category sc ON s.sch_id = sc.sch_id
       LEFT JOIN course c ON s.course_id = c.course_id
       WHERE s.is_active = 'Y'
         AND sc.category_id = ?
         AND (s.target_level = 'ALL' OR s.target_level IS NULL OR s.target_level = ?)
         AND (
           (s.course_id IS NULL AND NOT EXISTS (SELECT 1 FROM scholarship_course sc2 WHERE sc2.sch_id = s.sch_id))
           OR s.course_id = ?
           OR EXISTS (SELECT 1 FROM scholarship_course sc3 WHERE sc3.sch_id = s.sch_id AND sc3.course_id = ?)
         )
         AND (s.max_fam_income IS NULL OR s.max_fam_income >= ?)
       ORDER BY deadline_is_null ASC, deadline ASC`,
      [profile.category_id, studentLevel, profile.course_id, profile.course_id, profile.family_income]
    );


    await attachCoursesToRows(rows);
    res.json({ hasProfile: true, scholarships: rows });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not load recommendations.' });
  }
});

// 7. Search scholarships with filters (FR5) - checks multi-course & All Courses
app.get('/api/scholarships', async (req, res) => {
  try {
    const name = req.query.name;
    const level = req.query.level;
    const courseId = req.query.course_id;
    const categoryId = req.query.category_id;
    const providerId = req.query.p_id;
    const income = req.query.income;
    const marks = req.query.marks;

    let sql = `
      SELECT DISTINCT s.sch_id, s.sch_name, s.sch_amt, s.max_fam_income, s.min_marks, s.target_level,
             DATE_FORMAT(s.deadline, '%Y-%m-%d') AS deadline,
             p.p_name, p.p_type, c.course_name
      FROM scholarship s
      JOIN provider p ON s.p_id = p.p_id
      LEFT JOIN course c ON s.course_id = c.course_id
      LEFT JOIN scholarship_category sc ON s.sch_id = sc.sch_id
      WHERE s.is_active = 'Y'
    `;
    const values = [];

    if (name && name.trim() !== '') {
      sql += ' AND s.sch_name LIKE ?';
      values.push('%' + name.trim() + '%');
    }
    if (level && level !== 'ALL') {
      sql += " AND (s.target_level = 'ALL' OR s.target_level IS NULL OR s.target_level = ?)";
      values.push(level);
    }
    if (courseId) {
      sql += ` AND (
        (s.course_id IS NULL AND NOT EXISTS (SELECT 1 FROM scholarship_course sc2 WHERE sc2.sch_id = s.sch_id))
        OR s.course_id = ?
        OR EXISTS (SELECT 1 FROM scholarship_course sc3 WHERE sc3.sch_id = s.sch_id AND sc3.course_id = ?)
      )`;
      values.push(courseId, courseId);
    }
    if (categoryId) {
      sql += ' AND sc.category_id = ?';
      values.push(categoryId);
    }
    if (providerId) {
      sql += ' AND s.p_id = ?';
      values.push(providerId);
    }
    if (income !== undefined && income !== '') {
      sql += ' AND (s.max_fam_income IS NULL OR s.max_fam_income >= ?)';
      values.push(income);
    }
    if (marks !== undefined && marks !== '') {
      sql += ' AND (s.min_marks IS NULL OR s.min_marks <= ?)';
      values.push(marks);
    }

    sql += ' ORDER BY s.deadline_is_null, deadline ASC';

    const [rows] = await db.query(sql, values);
    await attachCoursesToRows(rows);
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Search failed.' });
  }
});

// 8. Scholarship details and application steps (FR7)
app.get('/api/scholarships/:id', async (req, res) => {
  try {
    const full = await getFullScholarship(req.params.id);
    if (!full) {
      return res.status(404).json({ error: 'Scholarship not found.' });
    }
    res.json(full);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not load scholarship details.' });
  }
});

// 9. Check eligibility (FR6) - checks multi-course & All Courses
app.post('/api/scholarships/:id/eligibility', async (req, res) => {
  try {
    const schId = req.params.id;
    const studentId = req.body.student_id;
    const enteredMarks = req.body.previous_year_marks;

    if (!studentId) {
      return res.status(400).json({ error: 'Please log in first.' });
    }

    const [profiles] = await db.query(
      `SELECT sp.*, c.course_level
       FROM student_profile sp
       LEFT JOIN course c ON sp.course_id = c.course_id
       WHERE sp.student_id = ?`,
      [studentId]
    );
    if (profiles.length === 0) {
      return res.status(400).json({ error: 'Please complete your profile first.' });
    }
    const profile = profiles[0];

    const [schRows] = await db.query(
      'SELECT * FROM scholarship WHERE sch_id = ?',
      [schId]
    );
    if (schRows.length === 0) {
      return res.status(404).json({ error: 'Scholarship not found.' });
    }
    const sch = schRows[0];

    const [catRows] = await db.query(
      'SELECT category_id FROM scholarship_category WHERE sch_id = ?',
      [schId]
    );

    const [courseRows] = await db.query(
      'SELECT course_id FROM scholarship_course WHERE sch_id = ?',
      [schId]
    );

    const reasons = [];

    // Check target level (UG / PG / ALL)
    const schLevel = sch.target_level || 'ALL';
    if (schLevel !== 'ALL' && profile.course_level && schLevel !== profile.course_level) {
      reasons.push('This scholarship is only for ' + schLevel + ' students.');
    }

    // Check course: open to all if no rows in scholarship_course AND course_id is NULL
    let courseMatched = false;
    if (courseRows.length === 0 && sch.course_id === null) {
      courseMatched = true;
    } else if (courseRows.length > 0) {
      for (let i = 0; i < courseRows.length; i++) {
        if (Number(courseRows[i].course_id) === Number(profile.course_id)) {
          courseMatched = true;
        }
      }
    } else if (Number(sch.course_id) === Number(profile.course_id)) {
      courseMatched = true;
    }

    if (!courseMatched) {
      reasons.push('Your course does not match the required course.');
    }

    // Check category
    let categoryMatched = false;
    for (let i = 0; i < catRows.length; i++) {
      if (Number(catRows[i].category_id) === Number(profile.category_id)) {
        categoryMatched = true;
      }
    }
    if (!categoryMatched) {
      reasons.push('Your category is not eligible for this scholarship.');
    }

    // Check family income
    if (sch.max_fam_income !== null && Number(profile.family_income) > Number(sch.max_fam_income)) {
      reasons.push('Family income exceeds the maximum limit of Rs. ' + sch.max_fam_income + '.');
    }

    // Check previous year marks
    let marksToCheck = Number(profile.previous_year_marks);
    if (enteredMarks !== undefined && enteredMarks !== '') {
      marksToCheck = Number(enteredMarks);
    }
    if (sch.min_marks !== null && marksToCheck < Number(sch.min_marks)) {
      reasons.push('Marks (' + marksToCheck + '%) are below the minimum required ' + sch.min_marks + '%.');
    }

    res.json({ eligible: reasons.length === 0, reasons: reasons });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Eligibility check failed.' });
  }
});

// ==========================================
// ADMIN ROUTES (CRUD + COMPLETE TRACE)
// ==========================================

// 10. Admin login
app.post('/api/admin/login', (req, res) => {
  const email = req.body.email ? req.body.email.trim() : '';
  const password = req.body.password ? req.body.password : '';

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    return res.json({ message: 'Admin login successful', admin_email: ADMIN_EMAIL });
  }
  res.status(401).json({ error: 'Invalid admin email or password.' });
});

// 11. List ALL scholarships for admin (both Active 'Y' and Inactive 'N')
app.get('/api/admin/scholarships', async (req, res) => {
  try {
    const [rows] = await db.query(
      `SELECT s.sch_id, s.p_id, s.course_id, s.sch_name, s.sch_amt,
              s.max_fam_income, s.min_marks, s.target_level,
              DATE_FORMAT(s.deadline, '%Y-%m-%d') AS deadline,
              s.official_link, s.platform_link, s.is_active,
              p.p_name, p.p_type, c.course_name
       FROM scholarship s
       JOIN provider p ON s.p_id = p.p_id
       LEFT JOIN course c ON s.course_id = c.course_id
       ORDER BY s.sch_id ASC`
    );

    const [allCatLinks] = await db.query(
      `SELECT sc.sch_id, c.category_name
       FROM scholarship_category sc
       JOIN category c ON sc.category_id = c.category_id
       ORDER BY c.category_id ASC`
    );

    for (let i = 0; i < rows.length; i++) {
      const names = [];
      for (let j = 0; j < allCatLinks.length; j++) {
        if (allCatLinks[j].sch_id === rows[i].sch_id) {
          names.push(allCatLinks[j].category_name);
        }
      }
      rows[i].categories = names;
    }

    await attachCoursesToRows(rows);
    res.json(rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not load scholarships.' });
  }
});

// 12. Add a new scholarship (multi-category, multi-course, steps, and trace log)
app.post('/api/admin/scholarships', async (req, res) => {
  try {
    const schName = req.body.sch_name ? req.body.sch_name.trim() : '';
    const pId = req.body.p_id;
    const allCourses = Boolean(req.body.all_courses);
    const courseIds = allCourses ? [] : cleanIdList(req.body.course_ids);
    const primaryCourseId = (!allCourses && courseIds.length > 0) ? courseIds[0] : null;
    const schAmt = req.body.sch_amt;
    const maxFamIncome = emptyToNull(req.body.max_fam_income);
    const minMarks = emptyToNull(req.body.min_marks);
    const targetLevel = (req.body.target_level === 'UG' || req.body.target_level === 'PG') ? req.body.target_level : 'ALL';
    const deadline = emptyToNull(req.body.deadline);
    const officialLink = emptyToNull(req.body.official_link);
    const platformLink = emptyToNull(req.body.platform_link);
    const isActive = req.body.is_active === 'N' ? 'N' : 'Y';
    const categoryIds = cleanIdList(req.body.category_ids);
    const steps = cleanSteps(req.body.steps);
    const adminEmail = req.body.admin_email || ADMIN_EMAIL;

    if (!schName || !pId || schAmt === '' || schAmt === undefined || isNaN(Number(schAmt)) || Number(schAmt) < 0) {
      return res.status(400).json({ error: 'Scholarship name, provider, and valid amount are required.' });
    }

    const [maxRows] = await db.query('SELECT COALESCE(MAX(sch_id), 0) + 1 AS next_id FROM scholarship');
    const newSchId = maxRows[0].next_id;

    await db.query(
      `INSERT INTO scholarship
        (sch_id, p_id, course_id, sch_name, sch_amt, max_fam_income, min_marks, target_level, deadline, official_link, platform_link, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [newSchId, pId, primaryCourseId, schName, Number(schAmt), maxFamIncome, minMarks, targetLevel, deadline, officialLink, platformLink, isActive]
    );

    // Save scholarship_category mappings
    for (let i = 0; i < categoryIds.length; i++) {
      await db.query(
        'INSERT INTO scholarship_category (sch_id, category_id) VALUES (?, ?)',
        [newSchId, categoryIds[i]]
      );
    }

    // Save scholarship_course mappings (empty when All Courses is selected)
    for (let i = 0; i < courseIds.length; i++) {
      await db.query(
        'INSERT INTO scholarship_course (sch_id, course_id) VALUES (?, ?)',
        [newSchId, courseIds[i]]
      );
    }

    // Save application steps
    for (let i = 0; i < steps.length; i++) {
      await db.query(
        'INSERT INTO scholarship_steps (sch_id, step_no, step_description) VALUES (?, ?, ?)',
        [newSchId, i + 1, steps[i]]
      );
    }

    const saved = await getFullScholarship(newSchId);
    const s = saved.scholarship;
    const catNames = categoryNameList(saved.categories);
    const cNames = courseNameList(saved.courses);
    const stepList = stepTextList(saved.steps);

    saveLog(
      'ADD',
      adminEmail,
      newSchId,
      schName,
      'Added scholarship #' + newSchId + ' (' + catNames.length + ' categories, ' + (cNames.length > 0 ? cNames.length + ' courses' : 'All Courses') + ', ' + stepList.length + ' steps)',
      [
        'Provider: ' + s.p_name,
        'Target Level: ' + (s.target_level || 'ALL'),
        'Courses: ' + (cNames.length > 0 ? cNames.join(', ') : 'All Courses'),
        'Amount: Rs. ' + s.sch_amt,
        'Max Family Income: ' + (s.max_fam_income !== null ? 'Rs. ' + s.max_fam_income : 'No limit'),
        'Min Marks: ' + (s.min_marks !== null ? s.min_marks + '%' : 'None'),
        'Deadline: ' + (s.deadline || 'None'),
        'Official Link: ' + (s.official_link || 'None'),
        'Platform Link: ' + (s.platform_link || 'None'),
        'Status: ' + (s.is_active === 'Y' ? 'Active (Y)' : 'Inactive (N)'),
        'Categories: ' + (catNames.length > 0 ? catNames.join(', ') : 'None'),
        'Steps Count: ' + stepList.length
      ]
    );

    res.status(201).json({ message: 'Scholarship added successfully (ID: ' + newSchId + ').', sch_id: newSchId });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not add scholarship: ' + err.message });
  }
});

// 13. Update an existing scholarship (multi-category, multi-course, steps, old-vs-new trace)
app.put('/api/admin/scholarships/:id', async (req, res) => {
  try {
    const schId = Number(req.params.id);
    const oldData = await getFullScholarship(schId);
    if (!oldData) {
      return res.status(404).json({ error: 'Scholarship not found.' });
    }

    const schName = req.body.sch_name ? req.body.sch_name.trim() : '';
    const pId = req.body.p_id;
    const allCourses = Boolean(req.body.all_courses);
    const courseIds = allCourses ? [] : cleanIdList(req.body.course_ids);
    const primaryCourseId = (!allCourses && courseIds.length > 0) ? courseIds[0] : null;
    const schAmt = req.body.sch_amt;
    const maxFamIncome = emptyToNull(req.body.max_fam_income);
    const minMarks = emptyToNull(req.body.min_marks);
    const targetLevel = (req.body.target_level === 'UG' || req.body.target_level === 'PG') ? req.body.target_level : 'ALL';
    const deadline = emptyToNull(req.body.deadline);
    const officialLink = emptyToNull(req.body.official_link);
    const platformLink = emptyToNull(req.body.platform_link);
    const isActive = req.body.is_active === 'N' ? 'N' : 'Y';
    const categoryIds = cleanIdList(req.body.category_ids);
    const steps = cleanSteps(req.body.steps);
    const adminEmail = req.body.admin_email || ADMIN_EMAIL;

    if (!schName || !pId || schAmt === '' || schAmt === undefined || isNaN(Number(schAmt)) || Number(schAmt) < 0) {
      return res.status(400).json({ error: 'Scholarship name, provider, and valid amount are required.' });
    }

    await db.query(
      `UPDATE scholarship
       SET p_id = ?, course_id = ?, sch_name = ?, sch_amt = ?, max_fam_income = ?,
           min_marks = ?, target_level = ?, deadline = ?, official_link = ?, platform_link = ?, is_active = ?
       WHERE sch_id = ?`,
      [pId, primaryCourseId, schName, Number(schAmt), maxFamIncome, minMarks, targetLevel, deadline, officialLink, platformLink, isActive, schId]
    );

    // Replace scholarship_category mappings
    await db.query('DELETE FROM scholarship_category WHERE sch_id = ?', [schId]);
    for (let i = 0; i < categoryIds.length; i++) {
      await db.query(
        'INSERT INTO scholarship_category (sch_id, category_id) VALUES (?, ?)',
        [schId, categoryIds[i]]
      );
    }

    // Replace scholarship_course mappings
    await db.query('DELETE FROM scholarship_course WHERE sch_id = ?', [schId]);
    for (let i = 0; i < courseIds.length; i++) {
      await db.query(
        'INSERT INTO scholarship_course (sch_id, course_id) VALUES (?, ?)',
        [schId, courseIds[i]]
      );
    }

    // Replace scholarship_steps
    await db.query('DELETE FROM scholarship_steps WHERE sch_id = ?', [schId]);
    for (let i = 0; i < steps.length; i++) {
      await db.query(
        'INSERT INTO scholarship_steps (sch_id, step_no, step_description) VALUES (?, ?, ?)',
        [schId, i + 1, steps[i]]
      );
    }

    const newData = await getFullScholarship(schId);
    const oldS = oldData.scholarship;
    const newS = newData.scholarship;
    const changes = [];

    if (!sameText(oldS.sch_name, newS.sch_name)) {
      changes.push('Name: "' + oldS.sch_name + '" -> "' + newS.sch_name + '"');
    }
    if (!sameNumber(oldS.p_id, newS.p_id)) {
      changes.push('Provider: ' + oldS.p_name + ' -> ' + newS.p_name);
    }

    const oldCourses = courseNameList(oldData.courses);
    const newCourses = courseNameList(newData.courses);
    if (oldCourses.join(', ') !== newCourses.join(', ')) {
      changes.push('Courses: [' + (oldCourses.join(', ') || 'All Courses') + '] -> [' + (newCourses.join(', ') || 'All Courses') + ']');
    }

    if (!sameNumber(oldS.sch_amt, newS.sch_amt)) {
      changes.push('Amount: Rs. ' + oldS.sch_amt + ' -> Rs. ' + newS.sch_amt);
    }
    if (!sameNumber(oldS.max_fam_income, newS.max_fam_income)) {
      changes.push('Max Income: ' + (oldS.max_fam_income !== null ? 'Rs. ' + oldS.max_fam_income : 'No limit') + ' -> ' + (newS.max_fam_income !== null ? 'Rs. ' + newS.max_fam_income : 'No limit'));
    }
    if (!sameNumber(oldS.min_marks, newS.min_marks)) {
      changes.push('Min Marks: ' + (oldS.min_marks !== null ? oldS.min_marks + '%' : 'None') + ' -> ' + (newS.min_marks !== null ? newS.min_marks + '%' : 'None'));
    }
    if (!sameText(oldS.target_level || 'ALL', newS.target_level || 'ALL')) {
      changes.push('Target Level: ' + (oldS.target_level || 'ALL') + ' -> ' + (newS.target_level || 'ALL'));
    }
    if (!sameText(oldS.deadline, newS.deadline)) {
      changes.push('Deadline: ' + (oldS.deadline || 'None') + ' -> ' + (newS.deadline || 'None'));
    }
    if (!sameText(oldS.official_link, newS.official_link)) {
      changes.push('Official Link: ' + (oldS.official_link || 'None') + ' -> ' + (newS.official_link || 'None'));
    }
    if (!sameText(oldS.platform_link, newS.platform_link)) {
      changes.push('Platform Link: ' + (oldS.platform_link || 'None') + ' -> ' + (newS.platform_link || 'None'));
    }
    if (!sameText(oldS.is_active, newS.is_active)) {
      changes.push('Status: ' + oldS.is_active + ' -> ' + newS.is_active);
    }

    const oldCats = categoryNameList(oldData.categories);
    const newCats = categoryNameList(newData.categories);
    if (oldCats.join(', ') !== newCats.join(', ')) {
      changes.push('Categories: [' + (oldCats.join(', ') || 'None') + '] -> [' + (newCats.join(', ') || 'None') + ']');
    }

    const oldSteps = stepTextList(oldData.steps);
    const newSteps = stepTextList(newData.steps);
    if (JSON.stringify(oldSteps) !== JSON.stringify(newSteps)) {
      changes.push('Steps: updated (' + oldSteps.length + ' step(s) -> ' + newSteps.length + ' step(s))');
    }

    if (changes.length === 0) {
      changes.push('No field values changed.');
    }

    saveLog(
      'UPDATE',
      adminEmail,
      schId,
      newS.sch_name,
      'Updated scholarship #' + schId + ' (' + changes.length + ' change entry/entries)',
      changes
    );

    res.json({ message: 'Scholarship updated successfully.', changes: changes });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not update scholarship: ' + err.message });
  }
});

// 14. Delete an existing scholarship AND all linked rows (categories + courses + steps)
app.delete('/api/admin/scholarships/:id', async (req, res) => {
  try {
    const schId = Number(req.params.id);
    const adminEmail = req.query.admin_email || ADMIN_EMAIL;

    const oldData = await getFullScholarship(schId);
    if (!oldData) {
      return res.status(404).json({ error: 'Scholarship not found.' });
    }

    const oldS = oldData.scholarship;
    const oldCats = categoryNameList(oldData.categories);
    const oldCourses = courseNameList(oldData.courses);
    const oldSteps = stepTextList(oldData.steps);

    const [catResult] = await db.query('DELETE FROM scholarship_category WHERE sch_id = ?', [schId]);
    const [courseResult] = await db.query('DELETE FROM scholarship_course WHERE sch_id = ?', [schId]);
    const [stepResult] = await db.query('DELETE FROM scholarship_steps WHERE sch_id = ?', [schId]);
    await db.query('DELETE FROM scholarship WHERE sch_id = ?', [schId]);

    const details = [
      'Removed rows -> scholarship: 1, scholarship_category: ' + catResult.affectedRows + ', scholarship_course: ' + courseResult.affectedRows + ', scholarship_steps: ' + stepResult.affectedRows,
      'Provider: ' + oldS.p_name,
      'Courses: ' + (oldCourses.length > 0 ? oldCourses.join(', ') : 'All Courses'),
      'Amount: Rs. ' + oldS.sch_amt,
      'Max Family Income: ' + (oldS.max_fam_income !== null ? 'Rs. ' + oldS.max_fam_income : 'No limit'),
      'Min Marks: ' + (oldS.min_marks !== null ? oldS.min_marks + '%' : 'None'),
      'Deadline: ' + (oldS.deadline || 'None'),
      'Status Before Delete: ' + (oldS.is_active === 'Y' ? 'Active (Y)' : 'Inactive (N)'),
      'Categories Removed: ' + (oldCats.length > 0 ? oldCats.join(', ') : 'None')
    ];

    for (let i = 0; i < oldSteps.length; i++) {
      details.push('Step ' + (i + 1) + ' Removed: ' + oldSteps[i]);
    }

    saveLog(
      'DELETE',
      adminEmail,
      schId,
      oldS.sch_name,
      'Deleted scholarship #' + schId + ' and all linked records (' + catResult.affectedRows + ' categories, ' + courseResult.affectedRows + ' course links, ' + stepResult.affectedRows + ' steps)',
      details
    );

    res.json({
      message: 'Deleted scholarship #' + schId + ' along with ' + catResult.affectedRows + ' category link(s), ' + courseResult.affectedRows + ' course link(s), and ' + stepResult.affectedRows + ' step(s).'
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not delete scholarship: ' + err.message });
  }
});

// 15. Get complete admin trace log
app.get('/api/admin/logs', (req, res) => {
  try {
    const actionFilter = req.query.action ? req.query.action.toUpperCase() : '';
    const logs = readLogs();

    if (!actionFilter || actionFilter === 'ALL') {
      return res.json(logs);
    }

    const filtered = [];
    for (let i = 0; i < logs.length; i++) {
      if (logs[i].action === actionFilter) {
        filtered.push(logs[i]);
      }
    }
    res.json(filtered);
  } catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Could not read trace logs.' });
  }
});

// Connect to MySQL first, ensure scholarship_course mapping table exists, then start server
async function startServer() {
  try {
    db = await connectDB();
    await db.query(`
      CREATE TABLE IF NOT EXISTS scholarship_course (
        sch_id INT NOT NULL,
        course_id INT NOT NULL,
        PRIMARY KEY (sch_id, course_id)
      )
    `);
    app.listen(PORT, () => {
      console.log('Server running at http://localhost:' + PORT);
      console.log('Admin page: http://localhost:' + PORT + '/admin.html');
    });
  } catch (err) {
    console.log('Database connection failed:', err.message);
  }
}

startServer();
