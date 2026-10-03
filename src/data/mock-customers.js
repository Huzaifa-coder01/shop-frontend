// Seed customers (GET /customers). Order stats are derived from orders by the service layer.

const RAW_CUSTOMERS = [
  ['Ayesha Khan', '0300-1234567', 'Lahore', 'House 12, Street 4, DHA Phase 5'],
  ['Fatima Malik', '0321-9876543', 'Karachi', 'Flat 7B, Clifton Block 2'],
  ['Zainab Ahmed', '0333-4567890', 'Islamabad', 'House 45, F-10/2'],
  ['Hira Siddiqui', '0345-1122334', 'Rawalpindi', 'Street 9, Bahria Town Phase 4'],
  ['Maryam Raza', '0301-5566778', 'Faisalabad', '23-B, Peoples Colony No. 1'],
  ['Sana Javed', '0312-3344556', 'Multan', 'House 88, Gulgasht Colony'],
  ['Amna Tariq', '0322-7788990', 'Lahore', '14-C, Model Town'],
  ['Mehwish Hayat', '0334-2233445', 'Karachi', 'House B-19, Gulshan-e-Iqbal Block 13'],
  ['Nimra Shah', '0346-6677889', 'Peshawar', 'House 3, University Town'],
  ['Kiran Aslam', '0302-9988776', 'Sialkot', 'Street 2, Cantt Area'],
  ['Rabia Noor', '0313-4455667', 'Gujranwala', 'House 56, Satellite Town'],
  ['Sadia Imran', '0323-8899001', 'Hyderabad', 'Flat 4, Qasimabad Phase 1'],
  ['Iqra Aziz', '0335-1212121', 'Lahore', '7-A, Johar Town'],
  ['Mahnoor Butt', '0347-3434343', 'Islamabad', 'House 21, G-11/3'],
  ['Samina Yousaf', '0303-5656565', 'Quetta', 'Jinnah Town, Street 6'],
  ['Laiba Qureshi', '0314-7878787', 'Karachi', 'House 101, PECHS Block 6'],
  ['Anum Farooq', '0324-9090909', 'Bahawalpur', 'Model Town A, Street 3'],
  ['Saba Hameed', '0336-2323232', 'Abbottabad', 'Mandian, House 17'],
];

const DAY = 24 * 60 * 60 * 1000;
const DATASET_DATE = Date.UTC(2026, 8, 15);

// Sign-up dates (days before the dataset date): a few recent sign-ups so growth KPIs have something to show
const JOINED_DAYS_AGO = [2, 5, 9, 13, 19, 40, 58, 75, 92, 110, 128, 146, 164, 182, 200, 218, 236, 254];

export const MOCK_CUSTOMERS = RAW_CUSTOMERS.map(([name, phone, city, address], index) => ({
  id: `cus-${String(index + 1).padStart(3, '0')}`,
  name,
  phone,
  email: `${name.toLowerCase().replace(/[^a-z]+/g, '.')}@example.com`,
  city,
  addresses: [{ id: `addr-${index + 1}`, label: 'Home', address, city, isDefault: true }],
  status: index === 16 ? 'Blocked' : 'Active',
  createdAt: new Date(DATASET_DATE - JOINED_DAYS_AGO[index] * DAY).toISOString(),
}));
