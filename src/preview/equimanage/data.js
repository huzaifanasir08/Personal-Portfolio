// Dummy data for the EquiManage live preview. Every name and number here is invented.

export const SCHOOL = {
  name: 'EquiManage Riding School',
  short1: 'EquiManage',
  short2: 'Riding School',
  address: 'Plot 00, Riding Club Road, Lahore',
  phones: '0300-0000000  |  042-0000000',
  email: 'info@example.com',
};

export const USER = { full_name: 'Hassan Raza', email: 'admin@example.com' };

export const ASSET = (f) => `/projects/equimanage/assets/${f}`;

export const AVATAR_COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#14b8a6', '#f97316', '#22c55e', '#ef4444', '#a855f7'];
export const avatarColor = (id) => AVATAR_COLORS[id % AVATAR_COLORS.length];
export const initials = (name = '') => name.split(' ').slice(0, 2).map((w) => w[0]).join('').toUpperCase();
export const stuId = (id) => `STU-${String(id).padStart(3, '0')}`;
export const fmt = (n) => new Intl.NumberFormat('en-PK', { maximumFractionDigits: 0 }).format(n);
export const rs = (n) => `Rs ${fmt(n)}`;

export const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
export const EXPERIENCE_LEVELS = ['Beginner', 'Intermediate', 'Advanced'];
export const BLOOD_GROUPS = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
export const GUARDIAN_RELATIONS = ['Father', 'Mother', 'Brother', 'Sister', 'Uncle', 'Aunt', 'Guardian'];
export const GENDERS = ['Stallion', 'Mare', 'Gelding'];
export const BREEDS = ['Arabian', 'Thoroughbred', 'Mustang', 'Friesian', 'Quarter Horse', 'Mixed Breed'];
export const FEE_TYPES = ['Registration Fee', 'Course Fee'];
export const STATUSES = ['Paid', 'Pending', 'Failed'];
export const METHODS = ['Cash', 'Bank Transfer', 'Card', 'JazzCash', 'EasyPaisa'];

const ph = (n) => `+92 300 0000${String(n).padStart(3, '0')}`;
const cnic = (n) => `35202-0000${String(n).padStart(3, '0')}-${n % 9 + 1}`;

const S = (id, name, age, exp, active, blood, admission, guardian, relation) => ({
  id, name, age, experience_level: exp, is_active: active, blood_group: blood,
  phone_number: ph(100 + id), cnic: cnic(100 + id), admission_date: admission,
  address: `House ${id * 7}, Street ${id + 2}, DHA Phase ${(id % 6) + 1}, Lahore`,
  guardian_name: guardian, guardian_relation: relation,
  guardian_contact: ph(500 + id), guardian_cnic: cnic(500 + id),
});

export const students = [
  S(1, 'Ayesha Khan', 16, 'Beginner', true, 'B+', '2026-11-18', 'Imran Khan', 'Father'),
  S(2, 'Hamza Siddiqui', 19, 'Intermediate', true, 'O+', '2026-11-12', 'Nadia Siddiqui', 'Mother'),
  S(3, 'Zainab Raza', 12, 'Beginner', true, 'A+', '2026-11-05', 'Kamran Raza', 'Father'),
  S(4, 'Ali Haider', 22, 'Advanced', true, 'AB+', '2026-10-28', 'Haider Abbas', 'Father'),
  S(5, 'Fatima Noor', 14, 'Beginner', true, 'B-', '2026-10-21', 'Sana Noor', 'Mother'),
  S(6, 'Usman Tariq', 17, 'Intermediate', false, 'O-', '2026-10-09', 'Tariq Mehmood', 'Father'),
  S(7, 'Maryam Javed', 21, 'Advanced', true, 'A-', '2026-09-30', 'Javed Iqbal', 'Father'),
  S(8, 'Bilal Ahmed', 11, 'Beginner', true, 'B+', '2026-09-22', 'Rizwan Ahmed', 'Uncle'),
  S(9, 'Hira Aslam', 18, 'Intermediate', true, 'O+', '2026-09-14', 'Aslam Pervaiz', 'Father'),
  S(10, 'Saad Mehmood', 25, 'Advanced', true, 'A+', '2026-08-30', 'Asad Mehmood', 'Brother'),
  S(11, 'Areeba Shah', 13, 'Beginner', false, 'AB-', '2026-08-19', 'Farah Shah', 'Mother'),
  S(12, 'Daniyal Qureshi', 15, 'Intermediate', true, 'B+', '2026-08-02', 'Adeel Qureshi', 'Father'),
  S(13, 'Mahnoor Iqbal', 20, 'Beginner', true, 'O+', '2026-07-24', 'Zafar Iqbal', 'Father'),
  S(14, 'Rayyan Malik', 9, 'Beginner', true, 'A+', '2026-07-11', 'Sadia Malik', 'Mother'),
  S(15, 'Eman Farooq', 17, 'Intermediate', true, 'B+', '2026-06-29', 'Umar Farooq', 'Father'),
  S(16, 'Hassan Butt', 23, 'Advanced', true, 'O-', '2026-06-15', 'Naveed Butt', 'Brother'),
  S(17, 'Laiba Anwar', 10, 'Beginner', true, 'A-', '2026-06-03', 'Anwar Hussain', 'Father'),
  S(18, 'Taimoor Akhtar', 16, 'Intermediate', false, 'B+', '2026-05-20', 'Shazia Akhtar', 'Mother'),
];

export const owners = [
  { id: 1, name: 'Chaudhry Arshad Ali', phone: ph(801), email: 'arshad.ali@example.com', cnic: cnic(801), owner_type: 'Horse Care', joined_date: '2025-02-10', address: 'Bedian Road, Lahore' },
  { id: 2, name: 'Mian Farhan Saeed', phone: ph(802), email: 'farhan.saeed@example.com', cnic: cnic(802), owner_type: 'Horse Training', joined_date: '2025-05-22', address: 'Model Town, Lahore' },
  { id: 3, name: 'EquiManage Stables', phone: ph(803), email: 'stables@example.com', cnic: cnic(803), owner_type: 'Company Owned', joined_date: '2024-11-01', address: 'Riding Club Road, Lahore' },
  { id: 4, name: 'Sardar Nouman Khan', phone: ph(804), email: 'nouman.khan@example.com', cnic: cnic(804), owner_type: 'Horse Care', joined_date: '2025-08-14', address: 'Cantt, Lahore' },
  { id: 5, name: 'Rana Waqas Ahmed', phone: ph(805), email: 'waqas.ahmed@example.com', cnic: cnic(805), owner_type: 'Horse Training', joined_date: '2026-01-09', address: 'Raiwind Road, Lahore' },
];

export const horses = [
  { id: 1, horse_name: 'Toofan', breed: 'Arabian', gender: 'Stallion', color: 'Bay', height: '15.2 hh', date_of_birth: '2018-04-12', arrival_date: '2026-11-20', owner_id: 3 },
  { id: 2, horse_name: 'Noori', breed: 'Thoroughbred', gender: 'Mare', color: 'Grey', height: '16.0 hh', date_of_birth: '2017-03-02', arrival_date: '2026-11-02', owner_id: 1 },
  { id: 3, horse_name: 'Sultan', breed: 'Friesian', gender: 'Stallion', color: 'Black', height: '16.1 hh', date_of_birth: '2016-07-19', arrival_date: '2026-10-15', owner_id: 2 },
  { id: 4, horse_name: 'Badal', breed: 'Mixed Breed', gender: 'Gelding', color: 'Dapple Grey', height: '14.3 hh', date_of_birth: '2019-01-25', arrival_date: '2026-09-28', owner_id: 3 },
  { id: 5, horse_name: 'Heer', breed: 'Arabian', gender: 'Mare', color: 'Chestnut', height: '15.0 hh', date_of_birth: '2019-05-08', arrival_date: '2026-09-03', owner_id: 4 },
  { id: 6, horse_name: 'Shahzada', breed: 'Quarter Horse', gender: 'Gelding', color: 'Palomino', height: '15.1 hh', date_of_birth: '2015-10-30', arrival_date: '2026-08-11', owner_id: 3 },
  { id: 7, horse_name: 'Bijli', breed: 'Thoroughbred', gender: 'Mare', color: 'Bay', height: '16.2 hh', date_of_birth: '2018-12-14', arrival_date: '2026-07-21', owner_id: 5 },
  { id: 8, horse_name: 'Kohinoor', breed: 'Arabian', gender: 'Stallion', color: 'White', height: '15.3 hh', date_of_birth: '2017-02-17', arrival_date: '2026-06-30', owner_id: 2 },
  { id: 9, horse_name: 'Raja', breed: 'Mustang', gender: 'Gelding', color: 'Buckskin', height: '14.2 hh', date_of_birth: '2016-09-06', arrival_date: '2026-05-18', owner_id: 1 },
  { id: 10, horse_name: 'Chandni', breed: 'Mixed Breed', gender: 'Mare', color: 'Light Grey', height: '14.1 hh', date_of_birth: '2020-03-23', arrival_date: '2026-04-02', owner_id: 3 },
];
export const ownerOf = (h) => owners.find((o) => o.id === h.owner_id) || owners[0];

export const courses = [
  { id: 1, name: 'Beginner Riding', duration_months: 3, fee: 8000, class_time: '07:00:00', class_days: ['Monday', 'Wednesday', 'Saturday'], is_active: true, students: [1, 3, 5, 8, 13, 14, 17, 11], passed_count: 4 },
  { id: 2, name: 'Intermediate Flatwork', duration_months: 3, fee: 10000, class_time: '08:30:00', class_days: ['Tuesday', 'Thursday', 'Saturday'], is_active: true, students: [2, 6, 9, 12, 15, 18], passed_count: 3 },
  { id: 3, name: 'Show Jumping Basics', duration_months: 4, fee: 14000, class_time: '16:00:00', class_days: ['Monday', 'Wednesday'], is_active: true, students: [4, 7, 9, 16, 1], passed_count: 2 },
  { id: 4, name: 'Tent Pegging', duration_months: 6, fee: 18000, class_time: '17:30:00', class_days: ['Tuesday', 'Saturday'], is_active: true, students: [4, 10, 16], passed_count: 1 },
  { id: 5, name: 'Kids Pony Club', duration_months: 2, fee: 6000, class_time: '10:00:00', class_days: ['Saturday', 'Sunday'], is_active: true, students: [8, 14, 17, 3], passed_count: 6 },
  { id: 6, name: 'Advanced Dressage', duration_months: 6, fee: 22000, class_time: '06:30:00', class_days: ['Thursday'], is_active: false, students: [], passed_count: 0 },
];
export const courseOf = (id) => courses.find((c) => c.id === id);
export const coursesForStudent = (sid) => courses.filter((c) => c.students.includes(sid));

// Enrollment rows for the student profile.
export const enrollmentsFor = (sid) => {
  const list = coursesForStudent(sid).map((c, i) => {
    const start = i === 0 ? '2026-11-18' : '2026-09-01';
    return { course: c.name, start_date: start, end_date: addMonths(start, c.duration_months), status: 'active' };
  });
  if (sid === 1) list.push({ course: 'Kids Pony Club', start_date: '2026-06-01', end_date: '2026-08-01', status: 'passed' });
  return list;
};
export function addMonths(iso, m) {
  const [y, mo, d] = iso.split('-').map(Number);
  const idx = mo - 1 + m;
  const ny = y + Math.floor(idx / 12);
  const nm = (idx % 12) + 1;
  const last = new Date(ny, nm, 0).getDate();
  return `${ny}-${String(nm).padStart(2, '0')}-${String(Math.min(d, last)).padStart(2, '0')}`;
}

const T = (id, student_id, fee_type, course_id, month, date, amount, status, payment_method, acct = '') => ({
  id, student_id, fee_type, course_id, month, year: 2026, date, amount, status, payment_method, card_or_account_number: acct,
});
export const transactions = [
  T(42, 1, 'Course Fee', 1, 'November', '2026-11-24', 8000, 'Paid', 'JazzCash', '0300-0000101'),
  T(41, 1, 'Registration Fee', null, 'November', '2026-11-18', 5000, 'Paid', 'Cash'),
  T(40, 2, 'Course Fee', 2, 'November', '2026-11-22', 10000, 'Paid', 'Bank Transfer', 'PK00-XXXX-0000-1042'),
  T(39, 4, 'Course Fee', 4, 'November', '2026-11-21', 18000, 'Paid', 'Card', 'XXXX-XXXX-XXXX-4021'),
  T(38, 7, 'Course Fee', 3, 'November', '2026-11-20', 14000, 'Pending', 'Cash'),
  T(37, 9, 'Course Fee', 2, 'November', '2026-11-19', 10000, 'Paid', 'EasyPaisa', '0300-0000109'),
  T(36, 3, 'Course Fee', 1, 'November', '2026-11-15', 8000, 'Paid', 'Cash'),
  T(35, 10, 'Course Fee', 4, 'November', '2026-11-12', 18000, 'Pending', 'Bank Transfer', 'PK00-XXXX-0000-2210'),
  T(34, 12, 'Course Fee', 2, 'November', '2026-11-10', 10000, 'Failed', 'Card', 'XXXX-XXXX-XXXX-1180'),
  T(33, 14, 'Course Fee', 5, 'November', '2026-11-08', 6000, 'Paid', 'JazzCash', '0300-0000114'),
  T(32, 16, 'Course Fee', 3, 'November', '2026-11-05', 14000, 'Paid', 'Cash'),
  T(31, 5, 'Course Fee', 1, 'October', '2026-10-28', 8000, 'Paid', 'EasyPaisa', '0300-0000105'),
  T(30, 13, 'Course Fee', 1, 'October', '2026-10-25', 8000, 'Pending', 'Cash'),
  T(29, 8, 'Course Fee', 5, 'October', '2026-10-20', 6000, 'Paid', 'Cash'),
  T(28, 17, 'Registration Fee', null, 'October', '2026-10-18', 5000, 'Paid', 'Cash'),
  T(27, 15, 'Course Fee', 2, 'October', '2026-10-12', 10000, 'Paid', 'Bank Transfer', 'PK00-XXXX-0000-3375'),
];
export const studentOf = (id) => students.find((s) => s.id === id);

export const revenueTrend = [
  ['Dec', 48500], ['Jan', 52000], ['Feb', 45500], ['Mar', 58000], ['Apr', 61500], ['May', 57000],
  ['Jun', 59500], ['Jul', 63500], ['Aug', 61000], ['Sep', 68000], ['Oct', 72500], ['Nov', 79000],
].map(([label, revenue]) => ({ label, revenue }));

export const workers = [
  { id: 1, name: 'Muhammad Akram', cnic: cnic(901), gender: 'Male', email: 'akram@example.com', job_role: 'Instructor / Trainer', salary: 85000, hire_date: '2024-03-01', date_of_birth: '1986-06-14' },
  { id: 2, name: 'Sobia Nawaz', cnic: cnic(902), gender: 'Female', email: 'sobia@example.com', job_role: 'Instructor / Trainer', salary: 80000, hire_date: '2024-09-15', date_of_birth: '1992-01-22' },
  { id: 3, name: 'Dr. Kashif Mirza', cnic: cnic(903), gender: 'Male', email: 'kashif.vet@example.com', job_role: 'Veterinarian', salary: 120000, hire_date: '2025-01-10', date_of_birth: '1984-11-03' },
  { id: 4, name: 'Ghulam Rasool', cnic: cnic(904), gender: 'Male', email: 'rasool@example.com', job_role: 'Stable Hand', salary: 42000, hire_date: '2023-07-20', date_of_birth: '1979-04-09' },
  { id: 5, name: 'Shabbir Hussain', cnic: cnic(905), gender: 'Male', email: 'shabbir@example.com', job_role: 'Stable Hand', salary: 40000, hire_date: '2025-04-05', date_of_birth: '1995-08-30' },
  { id: 6, name: 'Rabia Saleem', cnic: cnic(906), gender: 'Female', email: 'rabia@example.com', job_role: 'Admin Staff', salary: 65000, hire_date: '2025-06-01', date_of_birth: '1997-02-11' },
];

export const settingsDefaults = {
  school_name: SCHOOL.name,
  contact_email: SCHOOL.email,
  contact_phone: '0300-0000000',
  tax_vat_id: 'NTN-0000000',
  business_address: SCHOOL.address,
  smtp_host: 'smtp.gmail.com',
  smtp_port: 587,
  smtp_username: 'noreply@example.com',
  default_from_email: 'noreply@example.com',
  weekly_off_days: ['Friday'],
  holidays: ['2026-08-14', '2026-11-09', '2026-12-25'],
};

export const TODAY = '2026-11-25';
