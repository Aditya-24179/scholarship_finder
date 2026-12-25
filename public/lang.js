// Language switcher: English (en) and Kannada (kn)
// Works without changing any existing backend or frontend JS logic.

const kannadaText = {
  // Page titles & header
  'Scholarship Finder': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಹುಡುಕಾಟ',
  'Scholarship Finder - Login': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಹುಡುಕಾಟ - ಲಾಗಿನ್',
  'Scholarship Finder - Dashboard': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಹುಡುಕಾಟ - ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
  'Scholarship Details': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ವಿವರಗಳು',
  'Scholarship Finder - Admin Panel': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಹುಡುಕಾಟ - ನಿರ್ವಾಹಕ ಫಲಕ',
  'Admin Login': 'ನಿರ್ವಾಹಕ ಲಾಗಿನ್',
  'Student Login': 'ವಿದ್ಯಾರ್ಥಿ ಲಾಗಿನ್',
  'Student Login Page': 'ವಿದ್ಯಾರ್ಥಿ ಲಾಗಿನ್ ಪುಟ',
  'Logout': 'ಲಾಗೌಟ್',
  'Back to Dashboard': 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ',

  // index.html (Login / Register)
  'Login': 'ಲಾಗಿನ್',
  'Register': 'ನೋಂದಣಿ',
  'Create Account': 'ಖಾತೆ ರಚಿಸಿ',
  'Full Name': 'ಪೂರ್ಣ ಹೆಸರು',
  'Email': 'ಇಮೇಲ್',
  'Password': 'ಪಾಸ್‌ವರ್ಡ್',
  'Password (min 8 characters)': 'ಪಾಸ್‌ವರ್ಡ್ (ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳು)',

  // dashboard.html (Navigation & sections)
  'Recommendations': 'ಶಿಫಾರಸುಗಳು',
  'Recommended For You': 'ನಿಮಗಾಗಿ ಶಿಫಾರಸು ಮಾಡಲಾದವು',
  'Search Scholarships': 'ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಹುಡುಕಿ',
  'My Profile': 'ನನ್ನ ಪ್ರೊಫೈಲ್',
  'Scholarship Name': 'ವಿದ್ಯಾರ್ಥಿವೇತನದ ಹೆಸರು',
  'Search by name...': 'ಹೆಸರಿನಿಂದ ಹುಡುಕಿ...',
  'Course': 'ಕೋರ್ಸ್',
  'Category': 'ವರ್ಗ',
  'Provider': 'ನೀಡುವ ಸಂಸ್ಥೆ',
  'Family Income (Rs.)': 'ಕುಟುಂಬದ ಆದಾಯ (ರೂ.)',
  'Previous Year Marks (%)': 'ಹಿಂದಿನ ವರ್ಷದ ಅಂಕಗಳು (%)',
  'e.g. 250000': 'ಉದಾ. 250000',
  'e.g. 75': 'ಉದಾ. 75',
  'Search': 'ಹುಡುಕಿ',
  'Reset': 'ಮರುಹೊಂದಿಸಿ',
  'Student Name': 'ವಿದ್ಯಾರ್ಥಿಯ ಹೆಸರು',
  'College Name': 'ಕಾಲೇಜಿನ ಹೆಸರು',
  'Education Level': 'ಶಿಕ್ಷಣ ಮಟ್ಟ',
  'Select Level': 'ಮಟ್ಟವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  'Pre-University': 'ಪದವಿ ಪೂರ್ವ',
  'Diploma': 'ಡಿಪ್ಲೊಮಾ',
  'UG': 'ಪದವಿ (UG)',
  'PG': 'ಸ್ನಾತಕೋತ್ತರ (PG)',
  'PhD': 'ಪಿಎಚ್‌ಡಿ (PhD)',
  'Save Profile': 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಿ',

  // Dropdown defaults
  'All Categories': 'ಎಲ್ಲಾ ವರ್ಗಗಳು',
  'Select Category': 'ವರ್ಗವನ್ನು ಆಯ್ಕೆಮಾಡಿ',
  'All Courses': 'ಎಲ್ಲಾ ಕೋರ್ಸ್‌ಗಳು',
  'All Courses (NULL)': 'ಎಲ್ಲಾ ಕೋರ್ಸ್‌ಗಳು (NULL)',
  'Select Course': 'ಕೋರ್ಸ್ ಆಯ್ಕೆಮಾಡಿ',
  'All Providers': 'ಎಲ್ಲಾ ಸಂಸ್ಥೆಗಳು',
  'Select Provider': 'ಸಂಸ್ಥೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',

  // Card labels & values
  'Amount:': 'ಮೊತ್ತ:',
  'Max Income:': 'ಗರಿಷ್ಠ ಆದಾಯ:',
  'Max Family Income:': 'ಗರಿಷ್ಠ ಕುಟುಂಬದ ಆದಾಯ:',
  'Min Marks:': 'ಕನಿಷ್ಠ ಅಂಕಗಳು:',
  'Minimum Marks:': 'ಕನಿಷ್ಠ ಅಂಕಗಳು:',
  'Deadline:': 'ಕೊನೆಯ ದಿನಾಂಕ:',
  'Provider:': 'ನೀಡುವ ಸಂಸ್ಥೆ:',
  'Course:': 'ಕೋರ್ಸ್:',
  'Eligible Categories:': 'ಅರ್ಹ ವರ್ಗಗಳು:',
  'No limit': 'ಮಿತಿ ಇಲ್ಲ',
  'None': 'ಯಾವುದೂ ಇಲ್ಲ',
  'All': 'ಎಲ್ಲಾ',
  'No deadline': 'ಕೊನೆಯ ದಿನಾಂಕ ಇಲ್ಲ',
  'Not specified': 'ನಿಗದಿಪಡಿಸಿಲ್ಲ',
  'View Details & Check Eligibility': 'ವಿವರಗಳನ್ನು ನೋಡಿ ಮತ್ತು ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
  'Please complete your profile first to see recommendations.': 'ಶಿಫಾರಸುಗಳನ್ನು ನೋಡಲು ದಯವಿಟ್ಟು ಮೊದಲು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ.',
  'Go to My Profile': 'ನನ್ನ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೋಗಿ',
  'No matching scholarships found for your profile.': 'ನಿಮ್ಮ ಪ್ರೊಫೈಲ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುವ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
  'No scholarships matched your filters.': 'ನಿಮ್ಮ ಫಿಲ್ಟರ್‌ಗಳಿಗೆ ಯಾವುದೇ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಹೊಂದಿಕೆಯಾಗಿಲ್ಲ.',

  // details.html
  'Loading...': 'ಲೋಡ್ ಆಗುತ್ತಿದೆ...',
  'Check Your Eligibility': 'ನಿಮ್ಮ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ',
  'Uses your saved profile (course, category, income) and the marks entered below.': 'ನಿಮ್ಮ ಉಳಿಸಿದ ಪ್ರೊಫೈಲ್ (ಕೋರ್ಸ್, ವರ್ಗ, ಆದಾಯ) ಮತ್ತು ಕೆಳಗೆ ನಮೂದಿಸಿದ ಅಂಕಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ.',
  'Check Eligibility': 'ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
  'Application Steps': 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಹಂತಗಳು',
  'Visit Official Website': 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗೆ ಭೇಟಿ ನೀಡಿ',
  'Application Platform': 'ಅರ್ಜಿ ವೇದಿಕೆ',
  'Provider Website': 'ಸಂಸ್ಥೆಯ ವೆಬ್‌ಸೈಟ್',
  'Scholarship not found.': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಕಂಡುಬಂದಿಲ್ಲ.',
  'No steps listed for this scholarship.': 'ಈ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಯಾವುದೇ ಹಂತಗಳನ್ನು ಪಟ್ಟಿ ಮಾಡಲಾಗಿಲ್ಲ.',
  'You are eligible for this scholarship.': 'ನೀವು ಈ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಅರ್ಹರಾಗಿದ್ದೀರಿ.',
  'Not Eligible:': 'ಅರ್ಹರಲ್ಲ:',

  // admin.html
  'Admin Email': 'ನಿರ್ವಾಹಕ ಇಮೇಲ್',
  'Admin Password': 'ನಿರ್ವಾಹಕ ಪಾಸ್‌ವರ್ಡ್',
  'Login as Admin': 'ನಿರ್ವಾಹಕರಾಗಿ ಲಾಗಿನ್',
  'All Scholarships': 'ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು',
  '+ Add New Scholarship': '+ ಹೊಸ ವಿದ್ಯಾರ್ಥಿವೇತನ ಸೇರಿಸಿ',
  'Activity Trace': 'ಚಟುವಟಿಕೆ ದಾಖಲೆ',
  'Manage Scholarships': 'ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ನಿರ್ವಹಿಸಿ',
  'Shows both Active (Y) and Inactive (N) scholarships. Click Edit to update any attribute, or Delete to remove the scholarship and all linked categories/steps.': 'ಸಕ್ರಿಯ (Y) ಮತ್ತು ನಿಷ್ಕ್ರಿಯ (N) ಎರಡೂ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ತೋರಿಸುತ್ತದೆ. ಯಾವುದೇ ವಿವರವನ್ನು ನವೀಕರಿಸಲು ಸಂಪಾದಿಸಿ ಒತ್ತಿ, ಅಥವಾ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಸಂಬಂಧಿತ ವರ್ಗಗಳು/ಹಂತಗಳನ್ನು ಅಳಿಸಲು ಅಳಿಸಿ ಒತ್ತಿ.',
  'ID': 'ಐಡಿ',
  'Categories': 'ವರ್ಗಗಳು',
  'Amount': 'ಮೊತ್ತ',
  'Max Income': 'ಗರಿಷ್ಠ ಆದಾಯ',
  'Min Marks': 'ಕನಿಷ್ಠ ಅಂಕಗಳು',
  'Deadline': 'ಕೊನೆಯ ದಿನಾಂಕ',
  'Status': 'ಸ್ಥಿತಿ',
  'Actions': 'ಕ್ರಿಯೆಗಳು',
  'Active': 'ಸಕ್ರಿಯ',
  'Inactive': 'ನಿಷ್ಕ್ರಿಯ',
  'Edit': 'ಸಂಪಾದಿಸಿ',
  'Delete': 'ಅಳಿಸಿ',
  'Add New Scholarship': 'ಹೊಸ ವಿದ್ಯಾರ್ಥಿವೇತನ ಸೇರಿಸಿ',
  'Scholarship Name *': 'ವಿದ್ಯಾರ್ಥಿವೇತನದ ಹೆಸರು *',
  'Provider *': 'ನೀಡುವ ಸಂಸ್ಥೆ *',
  'Course (leave as All Courses if open to all)': 'ಕೋರ್ಸ್ (ಎಲ್ಲರಿಗೂ ಮುಕ್ತವಾಗಿದ್ದರೆ ಎಲ್ಲಾ ಕೋರ್ಸ್‌ಗಳು ಎಂದು ಬಿಡಿ)',
  'Scholarship Amount (Rs.) *': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಮೊತ್ತ (ರೂ.) *',
  'Max Family Income (Rs.) (optional)': 'ಗರಿಷ್ಠ ಕುಟುಂಬದ ಆದಾಯ (ರೂ.) (ಐಚ್ಛಿಕ)',
  'Leave blank for no limit': 'ಮಿತಿ ಇಲ್ಲದಿದ್ದರೆ ಖಾಲಿ ಬಿಡಿ',
  'Minimum Marks (%) (optional)': 'ಕನಿಷ್ಠ ಅಂಕಗಳು (%) (ಐಚ್ಛಿಕ)',
  'Leave blank for none': 'ಅಗತ್ಯವಿಲ್ಲದಿದ್ದರೆ ಖಾಲಿ ಬಿಡಿ',
  'Deadline (optional)': 'ಕೊನೆಯ ದಿನಾಂಕ (ಐಚ್ಛಿಕ)',
  'Status *': 'ಸ್ಥಿತಿ *',
  'Active (Y)': 'ಸಕ್ರಿಯ (Y)',
  'Inactive (N)': 'ನಿಷ್ಕ್ರಿಯ (N)',
  'Official Link (optional)': 'ಅಧಿಕೃತ ಲಿಂಕ್ (ಐಚ್ಛಿಕ)',
  'Platform Link (optional)': 'ವೇದಿಕೆ ಲಿಂಕ್ (ಐಚ್ಛಿಕ)',
  'Eligible Categories (saved in scholarship_category)': 'ಅರ್ಹ ವರ್ಗಗಳು (scholarship_category ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ)',
  'Application Steps (saved in scholarship_steps)': 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಹಂತಗಳು (scholarship_steps ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ)',
  'Write one step per line. Line 1 becomes Step 1, Line 2 becomes Step 2, etc.': 'ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು ಹಂತ ಬರೆಯಿರಿ. ಸಾಲು 1 ಹಂತ 1 ಆಗುತ್ತದೆ, ಸಾಲು 2 ಹಂತ 2 ಆಗುತ್ತದೆ.',
  'Register on the official portal\nFill in personal and college details\nUpload marks card and income certificate\nSubmit the form': 'ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ನೋಂದಣಿ ಮಾಡಿ\nವೈಯಕ್ತಿಕ ಮತ್ತು ಕಾಲೇಜು ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ\nಅಂಕಪಟ್ಟಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ\nಅರ್ಜಿಯನ್ನು ಸಲ್ಲಿಸಿ',
  'Save Scholarship': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಉಳಿಸಿ',
  'Add Scholarship': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಸೇರಿಸಿ',
  'Update Scholarship': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ನವೀಕರಿಸಿ',
  'Cancel': 'ರದ್ದುಮಾಡಿ',
  'Admin Activity Trace': 'ನಿರ್ವಾಹಕರ ಚಟುವಟಿಕೆ ದಾಖಲೆ',
  'Every ADD, UPDATE, and DELETE action is saved in': 'ಪ್ರತಿ ADD, UPDATE, ಮತ್ತು DELETE ಕ್ರಿಯೆಯನ್ನು',
  'with timestamp, old vs new changes, and deleted row counts.': 'ನಲ್ಲಿ ಸಮಯ, ಹಳೆಯ ಮತ್ತು ಹೊಸ ಬದಲಾವಣೆಗಳು ಹಾಗೂ ಅಳಿಸಿದ ಸಾಲುಗಳ ಸಂಖ್ಯೆಯೊಂದಿಗೆ ಉಳಿಸಲಾಗುತ್ತದೆ.',
  'Filter by Action:': 'ಕ್ರಿಯೆಯ ಮೂಲಕ ಫಿಲ್ಟರ್ ಮಾಡಿ:',
  'All Actions': 'ಎಲ್ಲಾ ಕ್ರಿಯೆಗಳು',
  'Log #': 'ದಾಖಲೆ #',
  'Time': 'ಸಮಯ',
  'Action': 'ಕ್ರಿಯೆ',
  'Admin': 'ನಿರ್ವಾಹಕ',
  'Scholarship': 'ವಿದ್ಯಾರ್ಥಿವೇತನ',
  'Summary & Details': 'ಸಾರಾಂಶ ಮತ್ತು ವಿವರಗಳು',
  'No scholarships found in database.': 'ಡೇಟಾಬೇಸ್‌ನಲ್ಲಿ ಯಾವುದೇ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳು ಕಂಡುಬಂದಿಲ್ಲ.',
  'No activity trace recorded yet.': 'ಇನ್ನೂ ಯಾವುದೇ ಚಟುವಟಿಕೆ ದಾಖಲೆ ಇಲ್ಲ.',

  // Common status & error messages from server.js / JS
  'All fields are required.': 'ಎಲ್ಲಾ ವಿವರಗಳು ಅಗತ್ಯವಿದೆ.',
  'Password must be at least 8 characters.': 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳನ್ನು ಹೊಂದಿರಬೇಕು.',
  'Email is already registered.': 'ಈ ಇಮೇಲ್ ಈಗಾಗಲೇ ನೋಂದಣಿಯಾಗಿದೆ.',
  'Account created! You can log in now.': 'ಖಾತೆ ರಚಿಸಲಾಗಿದೆ! ನೀವು ಈಗ ಲಾಗಿನ್ ಮಾಡಬಹುದು.',
  'Error during registration.': 'ನೋಂದಣಿ ಸಮಯದಲ್ಲಿ ದೋಷ ಉಂಟಾಗಿದೆ.',
  'Email and password are required.': 'ಇಮೇಲ್ ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಅಗತ್ಯವಿದೆ.',
  'Email not found. Please register first.': 'ಇಮೇಲ್ ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಮೊದಲು ನೋಂದಣಿ ಮಾಡಿ.',
  'Incorrect password.': 'ತಪ್ಪು ಪಾಸ್‌ವರ್ಡ್.',
  'Error during login.': 'ಲಾಗಿನ್ ಸಮಯದಲ್ಲಿ ದೋಷ ಉಂಟಾಗಿದೆ.',
  'Could not load categories.': 'ವರ್ಗಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Could not load courses.': 'ಕೋರ್ಸ್‌ಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Could not load providers.': 'ಸಂಸ್ಥೆಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Student not found.': 'ವಿದ್ಯಾರ್ಥಿ ಕಂಡುಬಂದಿಲ್ಲ.',
  'Could not load profile.': 'ಪ್ರೊಫೈಲ್ ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Please fill in all profile fields.': 'ದಯವಿಟ್ಟು ಎಲ್ಲಾ ಪ್ರೊಫೈಲ್ ವಿವರಗಳನ್ನು ಭರ್ತಿ ಮಾಡಿ.',
  'Profile saved successfully.': 'ಪ್ರೊಫೈಲ್ ಯಶಸ್ವಿಯಾಗಿ ಉಳಿಸಲಾಗಿದೆ.',
  'Could not save profile.': 'ಪ್ರೊಫೈಲ್ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Could not load recommendations.': 'ಶಿಫಾರಸುಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Search failed.': 'ಹುಡುಕಾಟ ವಿಫಲವಾಗಿದೆ.',
  'Could not load scholarship details.': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ವಿವರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Please log in first.': 'ದಯವಿಟ್ಟು ಮೊದಲು ಲಾಗಿನ್ ಮಾಡಿ.',
  'Please complete your profile first.': 'ದಯವಿಟ್ಟು ಮೊದಲು ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ ಪೂರ್ಣಗೊಳಿಸಿ.',
  'Your course does not match the required course.': 'ನಿಮ್ಮ ಕೋರ್ಸ್ ಅಗತ್ಯವಿರುವ ಕೋರ್ಸ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.',
  'Your category is not eligible for this scholarship.': 'ನಿಮ್ಮ ವರ್ಗವು ಈ ವಿದ್ಯಾರ್ಥಿವೇತನಕ್ಕೆ ಅರ್ಹವಾಗಿಲ್ಲ.',
  'Eligibility check failed.': 'ಅರ್ಹತೆ ಪರಿಶೀಲನೆ ವಿಫಲವಾಗಿದೆ.',
  'Invalid admin email or password.': 'ಅಮಾನ್ಯ ನಿರ್ವಾಹಕ ಇಮೇಲ್ ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್.',
  'Could not load scholarships.': 'ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Scholarship name, provider, and valid amount are required.': 'ವಿದ್ಯಾರ್ಥಿವೇತನದ ಹೆಸರು, ನೀಡುವ ಸಂಸ್ಥೆ ಮತ್ತು ಮಾನ್ಯ ಮೊತ್ತ ಅಗತ್ಯವಿದೆ.',
  'Scholarship updated successfully.': 'ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ನವೀಕರಿಸಲಾಗಿದೆ.',
  'Could not load scholarship details for editing.': 'ಸಂಪಾದನೆಗಾಗಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ವಿವರಗಳನ್ನು ಲೋಡ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Could not save scholarship.': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Could not delete scholarship.': 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Could not read trace logs.': 'ಚಟುವಟಿಕೆ ದಾಖಲೆಗಳನ್ನು ಓದಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.',
  'Courses': 'ಕೋರ್ಸ್‌ಗಳು',
  'Eligible Courses:': 'ಅರ್ಹ ಕೋರ್ಸ್‌ಗಳು:',
  'Eligible Courses (saved in scholarship_course)': 'ಅರ್ಹ ಕೋರ್ಸ್‌ಗಳು (scholarship_course ನಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ)',
  'Select one or more courses, or choose All Courses to make it open to every course.': 'ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ಕೋರ್ಸ್‌ಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಎಲ್ಲಾ ಕೋರ್ಸ್‌ಗಳಿಗೆ ಮುಕ್ತಗೊಳಿಸಲು ಎಲ್ಲಾ ಕೋರ್ಸ್‌ಗಳು ಆಯ್ಕೆಮಾಡಿ.',
  'Select one or more categories, or choose All Categories to select every category at once.': 'ಒಂದು ಅಥವಾ ಹೆಚ್ಚು ವರ್ಗಗಳನ್ನು ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಒಮ್ಮೆಲೇ ಎಲ್ಲಾ ವರ್ಗಗಳನ್ನು ಆಯ್ಕೆಮಾಡಲು ಎಲ್ಲಾ ವರ್ಗಗಳು ಆಯ್ಕೆಮಾಡಿ.',
  'Shows both Active (Y) and Inactive (N) scholarships. Click Edit to update any attribute, or Delete to remove the scholarship and all linked categories/courses/steps.': 'ಸಕ್ರಿಯ (Y) ಮತ್ತು ನಿಷ್ಕ್ರಿಯ (N) ಎರಡೂ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ತೋರಿಸುತ್ತದೆ. ಯಾವುದೇ ವಿವರವನ್ನು ನವೀಕರಿಸಲು ಸಂಪಾದಿಸಿ ಒತ್ತಿ, ಅಥವಾ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಸಂಬಂಧಿತ ವರ್ಗಗಳು/ಕೋರ್ಸ್‌ಗಳು/ಹಂತಗಳನ್ನು ಅಳಿಸಲು ಅಳಿಸಿ ಒತ್ತಿ.',
  'Level': 'ಮಟ್ಟ',
  'Level:': 'ಮಟ್ಟ:',
  'Level: UG': 'ಮಟ್ಟ: ಪದವಿ (UG)',
  'Level: PG': 'ಮಟ್ಟ: ಸ್ನಾತಕೋತ್ತರ (PG)',
  'Level: All Levels': 'ಮಟ್ಟ: ಎಲ್ಲಾ ಮಟ್ಟಗಳು',
  'All Levels': 'ಎಲ್ಲಾ ಮಟ್ಟಗಳು',
  'All Levels (ALL)': 'ಎಲ್ಲಾ ಮಟ್ಟಗಳು (ALL)',
  'Target Level': 'ಗುರಿ ಮಟ್ಟ',
  'Target Level *': 'ಗುರಿ ಮಟ್ಟ *',
  'Target Level:': 'ಗುರಿ ಮಟ್ಟ:',
  'Quick Filter:': 'ತ್ವರಿತ ಫಿಲ್ಟರ್:',
  'Select All UG': 'ಎಲ್ಲಾ UG ಆಯ್ಕೆಮಾಡಿ',
  'Select All PG': 'ಎಲ್ಲಾ PG ಆಯ್ಕೆಮಾಡಿ',
  'This scholarship is only for UG students.': 'ಈ ವಿದ್ಯಾರ್ಥಿವೇತನವು ಕೇವಲ UG ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾತ್ರ.',
  'This scholarship is only for PG students.': 'ಈ ವಿದ್ಯಾರ್ಥಿವೇತನವು ಕೇವಲ PG ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಮಾತ್ರ.'
};

// Save original English text so switching back to English works cleanly
const originalNodeText = new WeakMap();
const lastWrittenText = new WeakMap();
const originalPlaceholders = new WeakMap();
const originalTitle = document.title;

let currentLang = localStorage.getItem('site_lang') || 'en';
let observer = null;

// Translate one English string to Kannada (returns original if no match)
function toKannada(text) {
  const lead = text.match(/^\s*/)[0];
  const trail = text.match(/\s*$/)[0];
  const core = text.trim();

  if (core === '') {
    return text;
  }

  // Exact match in dictionary
  if (kannadaText[core]) {
    return lead + kannadaText[core] + trail;
  }

  // Handle trailing " |" separator inside scholarship cards (e.g. "No limit |")
  const pipeMatch = core.match(/^(.+?)\s*\|$/);
  if (pipeMatch) {
    const inside = toKannada(pipeMatch[1]);
    if (inside !== pipeMatch[1]) {
      return lead + inside + ' |' + trail;
    }
  }

  // Dynamic strings containing names or numbers
  let m;
  if ((m = core.match(/^Hi,\s+(.+)$/))) {
    return lead + 'ನಮಸ್ಕಾರ, ' + m[1] + trail;
  }
  if ((m = core.match(/^Course:\s+(.+)$/))) {
    const courseVal = m[1] === 'All Courses' ? 'ಎಲ್ಲಾ ಕೋರ್ಸ್‌ಗಳು' : m[1];
    return lead + 'ಕೋರ್ಸ್: ' + courseVal + trail;
  }
  if ((m = core.match(/^Edit Scholarship #(\d+)$/))) {
    return lead + 'ವಿದ್ಯಾರ್ಥಿವೇತನ #' + m[1] + ' ಸಂಪಾದಿಸಿ' + trail;
  }
  if ((m = core.match(/^Rs\.\s*(.+)$/))) {
    return lead + 'ರೂ. ' + m[1] + trail;
  }
  if ((m = core.match(/^Family income exceeds the maximum limit of Rs\.\s*(.+)\.$/))) {
    return lead + 'ಕುಟುಂಬದ ಆದಾಯವು ಗರಿಷ್ಠ ಮಿತಿ ರೂ. ' + m[1] + ' ಮೀರಿದೆ.' + trail;
  }
  if ((m = core.match(/^Marks \((.+)%\) are below the minimum required (.+)%\.$/))) {
    return lead + 'ಅಂಕಗಳು (' + m[1] + '%) ಕನಿಷ್ಠ ಅಗತ್ಯವಿರುವ ' + m[2] + '% ಕ್ಕಿಂತ ಕಡಿಮೆ ಇವೆ.' + trail;
  }
  if ((m = core.match(/^Scholarship added successfully \(ID:\s*(\d+)\)\.$/))) {
    return lead + 'ವಿದ್ಯಾರ್ಥಿವೇತನವನ್ನು ಯಶಸ್ವಿಯಾಗಿ ಸೇರಿಸಲಾಗಿದೆ (ಐಡಿ: ' + m[1] + ').' + trail;
  }
  if ((m = core.match(/^Deleted scholarship #(\d+) along with (\d+) category link\(s\), (\d+) course link\(s\), and (\d+) step\(s\)\.$/))) {
    return lead + 'ವಿದ್ಯಾರ್ಥಿವೇತನ #' + m[1] + ' ಹಾಗೂ ' + m[2] + ' ವರ್ಗ ಲಿಂಕ್(ಗಳು), ' + m[3] + ' ಕೋರ್ಸ್ ಲಿಂಕ್(ಗಳು) ಮತ್ತು ' + m[4] + ' ಹಂತ(ಗಳನ್ನು) ಅಳಿಸಲಾಗಿದೆ.' + trail;
  }
  if ((m = core.match(/^Deleted scholarship #(\d+) along with (\d+) category link\(s\) and (\d+) step\(s\)\.$/))) {
    return lead + 'ವಿದ್ಯಾರ್ಥಿವೇತನ #' + m[1] + ' ಹಾಗೂ ' + m[2] + ' ವರ್ಗ ಲಿಂಕ್(ಗಳು) ಮತ್ತು ' + m[3] + ' ಹಂತ(ಗಳನ್ನು) ಅಳಿಸಲಾಗಿದೆ.' + trail;
  }
  if ((m = core.match(/^Could not add scholarship:\s*(.+)$/))) {
    return lead + 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಸೇರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: ' + m[1] + trail;
  }
  if ((m = core.match(/^Could not update scholarship:\s*(.+)$/))) {
    return lead + 'ವಿದ್ಯಾರ್ಥಿವೇತನ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: ' + m[1] + trail;
  }
  if ((m = core.match(/^Could not delete scholarship:\s*(.+)$/))) {
    return lead + 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ: ' + m[1] + trail;
  }

  // Translate provider type label inside badges like "HDFC Bank (Private)"
  let updated = core;
  updated = updated.replace(/ \(Private\)$/, ' (ಖಾಸಗಿ)');
  updated = updated.replace(/ \(Government\)$/, ' (ಸರ್ಕಾರಿ)');

  return lead + updated + trail;
}

// Check whether a node should stay untouched
function shouldSkip(parent) {
  if (!parent) return true;
  const tag = parent.tagName;
  if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'CODE' || tag === 'TEXTAREA') {
    return true;
  }
  if (parent.closest && parent.closest('#langSelect')) {
    return true;
  }
  return false;
}

function applyLanguage(lang) {
  currentLang = lang === 'kn' ? 'kn' : 'en';
  localStorage.setItem('site_lang', currentLang);
  document.documentElement.lang = currentLang;

  const langSelect = document.getElementById('langSelect');
  if (langSelect && langSelect.value !== currentLang) {
    langSelect.value = currentLang;
  }

  if (observer) {
    observer.disconnect();
  }

  // Update page title
  document.title = currentLang === 'kn' ? toKannada(originalTitle) : originalTitle;

  // Walk every visible text node on the page
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = walker.nextNode())) {
    if (shouldSkip(node.parentElement)) {
      continue;
    }

    // If page JS replaced the text directly, save the new English text first
    if (!originalNodeText.has(node) || lastWrittenText.get(node) !== node.nodeValue) {
      originalNodeText.set(node, node.nodeValue);
    }

    const baseText = originalNodeText.get(node);
    const targetText = currentLang === 'kn' ? toKannada(baseText) : baseText;

    if (node.nodeValue !== targetText) {
      node.nodeValue = targetText;
    }
    lastWrittenText.set(node, targetText);
  }

  // Update placeholders on inputs and textareas
  const fields = document.querySelectorAll('input[placeholder], textarea[placeholder]');
  for (let i = 0; i < fields.length; i++) {
    const el = fields[i];
    if (!originalPlaceholders.has(el)) {
      originalPlaceholders.set(el, el.getAttribute('placeholder'));
    }
    const basePh = originalPlaceholders.get(el);
    el.setAttribute('placeholder', currentLang === 'kn' ? toKannada(basePh) : basePh);
  }

  if (observer) {
    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true
    });
  }
}

// Called when user changes the language dropdown
function changeLanguage(lang) {
  applyLanguage(lang);
}

// Watch for new cards, dropdown items, or messages loaded from server
observer = new MutationObserver(function () {
  if (currentLang === 'kn') {
    applyLanguage('kn');
  }
});

applyLanguage(currentLang);
