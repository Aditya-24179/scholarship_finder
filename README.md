# Scholarship Finder

**Scholarship Finder** is a web application that helps students discover, filter, and check their eligibility for scholarships based on their academic and family profile. It also includes an Admin Panel for managing scholarship listings and tracking changes.

Open the submitted live website link to get started.

---

## Language Support

Both the Student Portal and Admin Panel include an **English / ಕನ್ನಡ (Kannada)** language switcher in the top-right corner of every page. Changing the language updates labels, buttons, filters, and messages across the site.

---

## Student Portal

### 1. Register & Log In
* Open the home page and switch to **Register** to create a student account (full name, email, and a password of at least 8 characters).
* Log in using your registered email and password.

### 2. Complete Your Profile
* Go to the **My Profile** tab.
* Select your **Category** and **Course** (each course indicates whether it is **UG** or **PG**), then enter your **Family Income**, **College Name**, and **Previous Year Marks (%)**.
* Click **Save Profile**. Your profile is used automatically for personalized recommendations and eligibility checks.

### 3. View Recommendations
* Open the **Recommendations** tab to see active scholarships that match your category, course level (UG/PG), course, and family income.

### 4. Search & Filter Scholarships
* Open the **Search Scholarships** tab to browse all active listings.
* Filter by:
  * **Scholarship Name**
  * **Level** (`All Levels`, `UG`, or `PG` — this also narrows the Course dropdown)
  * **Course**
  * **Category**
  * **Provider**
  * **Family Income** and **Previous Year Marks (%)**
* Click **Reset** to clear all filters.

### 5. View Details & Check Eligibility
* Click **View Details & Check Eligibility** on any scholarship card.
* Review the provider, target level, eligible courses, eligible categories, amount, income cap, minimum marks, deadline, official links, and step-by-step application instructions.
* Use the **Check Your Eligibility** box to verify whether you qualify; if not eligible, the exact reasons are shown.

---

## Admin Panel

### 1. Access & Login
* Click **Admin Login** in the top-right corner of the login page (or open `/admin.html`).
* Default admin credentials:
  * **Email:** `admin@scholarship.com`
  * **Password:** `admin123`

### 2. Manage Existing Scholarships
* The **All Scholarships** tab lists both **Active (Y)** and **Inactive (N)** scholarships along with their target level, mapped courses, mapped categories, amount, income limit, minimum marks, and deadline.
* Click **Edit** to modify any scholarship detail, mapping, or application step.
* Click **Delete** to remove a scholarship along with its linked category mappings, course mappings, and steps.

### 3. Add a New Scholarship
* Click **+ Add New Scholarship**.
* Fill in the scholarship details, choose the **Target Level** (`All Levels`, `UG`, or `PG`), and set the status (`Active` or `Inactive`).
* **Eligible Courses:** Select one or more courses, use the **Quick Filter** buttons (`All`, `UG`, `PG`, `Select All UG`, `Select All PG`), or tick **All Courses** to make the scholarship open to every course.
* **Eligible Categories:** Select one or more categories, or tick **All Categories** to select all of them at once.
* **Application Steps:** Enter one step per line; each line is saved in order as Step 1, Step 2, and so on.

### 4. Activity Trace
* Open the **Activity Trace** tab to view a log of **ADD**, **UPDATE**, and **DELETE** actions with timestamps and change summaries.
* Use the **Filter by Action** dropdown to view specific types of changes.
