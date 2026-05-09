# Test Cases - DemoQA Practice Form

## Positive Test Cases

### TC01 - Submit form with valid data
**Steps:**
1. Open the Practice Form page.
2. Fill First Name.
3. Fill Last Name.
4. Fill Email.
5. Select Gender.
6. Fill Mobile Number.
7. Select Subject.
8. Select Hobby.
9. Fill Current Address.
10. Click Submit.

**Expected Result:**
The form should be submitted successfully and the confirmation modal should appear.

---

## Negative Test Cases

### TC02 - Submit empty form
**Steps:**
1. Open the Practice Form page.
2. Click Submit without filling any required fields.

**Expected Result:**
The form should not be submitted and the confirmation modal should not appear.

---

### TC03 - Submit form with invalid email
**Steps:**
1. Open the Practice Form page.
2. Fill required fields.
3. Enter invalid email format.
4. Click Submit.

**Expected Result:**
The form should not be submitted and the confirmation modal should not appear.

---

### TC04 - Submit form with invalid mobile number
**Steps:**
1. Open the Practice Form page.
2. Fill required fields.
3. Enter mobile number with less than 10 digits.
4. Click Submit.

**Expected Result:**
The form should not be submitted and the confirmation modal should not appear.

---

## Validation Test Cases

### TC05 - Verify Practice Form page is displayed
**Steps:**
1. Open the Practice Form page.

**Expected Result:**
The Practice Form page and main fields should be visible.

---

### TC06 - Verify gender selection
**Steps:**
1. Open the Practice Form page.
2. Select Female gender.

**Expected Result:**
Female gender radio button should be selected.

---

### TC07 - Verify hobby selection
**Steps:**
1. Open the Practice Form page.
2. Select Reading hobby.

**Expected Result:**
Reading checkbox should be selected.