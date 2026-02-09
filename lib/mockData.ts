import { Parent, Student, SchoolClass, Teacher } from './types';

// ─── Grade 12 Classes (12A through 12G) ───────────────────────────────────────

export const mockClasses: SchoolClass[] = [
  { id: '12a', name: 'Class 12A', grade: 12, section: 'A', teacherName: 'Mrs Matubatuba', room: 'Room 101' },
  { id: '12b', name: 'Class 12B', grade: 12, section: 'B', teacherName: 'Mr Khoza', room: 'Room 102' },
  { id: '12c', name: 'Class 12C', grade: 12, section: 'C', teacherName: 'Mr Ngobeni', room: 'Room 103' },
  { id: '12d', name: 'Class 12D', grade: 12, section: 'D', teacherName: 'Mr Hlungwani', room: 'Room 104' },
  { id: '12e', name: 'Class 12E', grade: 12, section: 'E', teacherName: 'Mr Mlahleki', room: 'Room 105' },
  { id: '12f', name: 'Class 12F', grade: 12, section: 'F', teacherName: 'Mrs Nkuna', room: 'Room 106' },
  { id: '12g', name: 'Class 12G', grade: 12, section: 'G', teacherName: 'Mr Baloyi', room: 'Room 107' },
];

// ─── Teachers (each locked to their assigned class) ──────────────────────────

export const mockTeachers: Teacher[] = [
  { id: 't01', name: 'Mrs Matubatuba', classId: '12a', pin: '1234' },
  { id: 't02', name: 'Mr Khoza', classId: '12b', pin: '1234' },
  { id: 't03', name: 'Mr Ngobeni', classId: '12c', pin: '1234' },
  { id: 't04', name: 'Mr Hlungwani', classId: '12d', pin: '1234' },
  { id: 't05', name: 'Mr Mlahleki', classId: '12e', pin: '1234' },
  { id: 't06', name: 'Mrs Nkuna', classId: '12f', pin: '1234' },
  { id: 't07', name: 'Mr Baloyi', classId: '12g', pin: '1234' },
];

// ─── Parents / Guardians ──────────────────────────────────────────────────────

export const mockParents: Parent[] = [
  // 12A parents
  { id: 'p01', firstName: 'Thabo', lastName: 'Molefe', phone: '+27 71 234 5601', email: 'thabo.molefe@email.co.za', relationship: 'father' },
  { id: 'p02', firstName: 'Naledi', lastName: 'Molefe', phone: '+27 82 345 6701', email: 'naledi.molefe@email.co.za', relationship: 'mother' },
  { id: 'p03', firstName: 'Sipho', lastName: 'Khumalo', phone: '+27 73 456 7801', email: 'sipho.khumalo@email.co.za', relationship: 'father' },
  { id: 'p04', firstName: 'Lindiwe', lastName: 'Nkosi', phone: '+27 84 567 8901', email: 'lindiwe.nkosi@email.co.za', relationship: 'mother' },
  { id: 'p05', firstName: 'Johan', lastName: 'van der Merwe', phone: '+27 76 678 9001', email: 'johan.vdm@email.co.za', relationship: 'father' },
  { id: 'p06', firstName: 'Refilwe', lastName: 'Maseko', phone: '+27 61 789 0101', email: 'refilwe.maseko@email.co.za', relationship: 'mother' },
  { id: 'p07', firstName: 'Rajesh', lastName: 'Govender', phone: '+27 83 890 1201', email: 'rajesh.govender@email.co.za', relationship: 'father' },

  // 12B parents
  { id: 'p08', firstName: 'Nomsa', lastName: 'Zulu', phone: '+27 72 901 2301', email: 'nomsa.zulu@email.co.za', relationship: 'mother' },
  { id: 'p09', firstName: 'Peter', lastName: 'Joubert', phone: '+27 81 012 3401', email: 'peter.joubert@email.co.za', relationship: 'father' },
  { id: 'p10', firstName: 'Grace', lastName: 'Mabaso', phone: '+27 74 123 4501', email: 'grace.mabaso@email.co.za', relationship: 'mother' },
  { id: 'p11', firstName: 'David', lastName: 'Pretorius', phone: '+27 65 234 5601', email: 'david.pretorius@email.co.za', relationship: 'father' },
  { id: 'p12', firstName: 'Busisiwe', lastName: 'Ndlovu', phone: '+27 79 345 6701', email: 'busi.ndlovu@email.co.za', relationship: 'mother' },

  // 12C parents
  { id: 'p13', firstName: 'Andile', lastName: 'Sithole', phone: '+27 71 456 7801', email: 'andile.sithole@email.co.za', relationship: 'father' },
  { id: 'p14', firstName: 'Fatima', lastName: 'Patel', phone: '+27 82 567 8901', email: 'fatima.patel@email.co.za', relationship: 'mother' },
  { id: 'p15', firstName: 'Willem', lastName: 'Erasmus', phone: '+27 73 678 9001', email: 'willem.erasmus@email.co.za', relationship: 'father' },
  { id: 'p16', firstName: 'Zanele', lastName: 'Mkhize', phone: '+27 84 789 0101', email: 'zanele.mkhize@email.co.za', relationship: 'mother' },
  { id: 'p17', firstName: 'Moses', lastName: 'Chauke', phone: '+27 76 890 1201', email: 'moses.chauke@email.co.za', relationship: 'guardian' },

  // 12D parents
  { id: 'p18', firstName: 'Pulane', lastName: 'Mosia', phone: '+27 61 901 2301', email: 'pulane.mosia@email.co.za', relationship: 'mother' },
  { id: 'p19', firstName: 'Hennie', lastName: 'Swanepoel', phone: '+27 83 012 3401', email: 'hennie.swan@email.co.za', relationship: 'father' },
  { id: 'p20', firstName: 'Thandiwe', lastName: 'Ngcobo', phone: '+27 72 123 4501', email: 'thandiwe.ngcobo@email.co.za', relationship: 'mother' },
  { id: 'p21', firstName: 'Vusi', lastName: 'Mahlangu', phone: '+27 81 234 5601', email: 'vusi.mahlangu@email.co.za', relationship: 'father' },
  { id: 'p22', firstName: 'Priya', lastName: 'Naicker', phone: '+27 74 345 6701', email: 'priya.naicker@email.co.za', relationship: 'mother' },

  // 12E parents
  { id: 'p23', firstName: 'Bongani', lastName: 'Shabalala', phone: '+27 65 456 7801', email: 'bongani.shab@email.co.za', relationship: 'father' },
  { id: 'p24', firstName: 'Anita', lastName: 'du Plessis', phone: '+27 79 567 8901', email: 'anita.duplessis@email.co.za', relationship: 'mother' },
  { id: 'p25', firstName: 'Mpho', lastName: 'Tau', phone: '+27 71 678 9001', email: 'mpho.tau@email.co.za', relationship: 'mother' },
  { id: 'p26', firstName: 'Daniel', lastName: 'Coetzee', phone: '+27 82 789 0101', email: 'daniel.coetzee@email.co.za', relationship: 'father' },
  { id: 'p27', firstName: 'Noluthando', lastName: 'Radebe', phone: '+27 73 890 1201', email: 'nolu.radebe@email.co.za', relationship: 'mother' },

  // 12F parents
  { id: 'p28', firstName: 'Samuel', lastName: 'Mafela', phone: '+27 84 901 2301', email: 'samuel.mafela@email.co.za', relationship: 'father' },
  { id: 'p29', firstName: 'Elna', lastName: 'Venter', phone: '+27 76 012 3401', email: 'elna.venter@email.co.za', relationship: 'mother' },
  { id: 'p30', firstName: 'Zodwa', lastName: 'Cele', phone: '+27 61 123 4501', email: 'zodwa.cele@email.co.za', relationship: 'mother' },
  { id: 'p31', firstName: 'Ahmed', lastName: 'Moosa', phone: '+27 83 234 5601', email: 'ahmed.moosa@email.co.za', relationship: 'father' },
  { id: 'p32', firstName: 'Lerato', lastName: 'Phiri', phone: '+27 72 345 6701', email: 'lerato.phiri@email.co.za', relationship: 'guardian' },

  // 12G parents
  { id: 'p33', firstName: 'Tshepo', lastName: 'Mogale', phone: '+27 81 456 7801', email: 'tshepo.mogale@email.co.za', relationship: 'father' },
  { id: 'p34', firstName: 'Sharon', lastName: 'Ferreira', phone: '+27 74 567 8901', email: 'sharon.ferreira@email.co.za', relationship: 'mother' },
  { id: 'p35', firstName: 'Mandla', lastName: 'Zwane', phone: '+27 65 678 9001', email: 'mandla.zwane@email.co.za', relationship: 'father' },
  { id: 'p36', firstName: 'Nonhlanhla', lastName: 'Buthelezi', phone: '+27 79 789 0101', email: 'nonhla.buth@email.co.za', relationship: 'mother' },
  { id: 'p37', firstName: 'Jacques', lastName: 'le Roux', phone: '+27 71 890 1201', email: 'jacques.leroux@email.co.za', relationship: 'father' },
];

// ─── Grade 12 Students (5–6 per class) ───────────────────────────────────────

export const mockStudents: Student[] = [
  // ── Class 12A — Mrs Matubatuba ──
  { id: 's01', firstName: 'Kamogelo', lastName: 'Molefe', classId: '12a', parentIds: ['p01', 'p02'], studentNumber: 'EP-1201' },
  { id: 's02', firstName: 'Siyabonga', lastName: 'Khumalo', classId: '12a', parentIds: ['p03'], studentNumber: 'EP-1202' },
  { id: 's03', firstName: 'Amahle', lastName: 'Nkosi', classId: '12a', parentIds: ['p04'], studentNumber: 'EP-1203' },
  { id: 's04', firstName: 'Henk', lastName: 'van der Merwe', classId: '12a', parentIds: ['p05'], studentNumber: 'EP-1204' },
  { id: 's05', firstName: 'Thandeka', lastName: 'Maseko', classId: '12a', parentIds: ['p06'], studentNumber: 'EP-1205' },
  { id: 's06', firstName: 'Arjun', lastName: 'Govender', classId: '12a', parentIds: ['p07'], studentNumber: 'EP-1206' },

  // ── Class 12B — Mr Khoza ──
  { id: 's07', firstName: 'Nokukhanya', lastName: 'Zulu', classId: '12b', parentIds: ['p08'], studentNumber: 'EP-1207' },
  { id: 's08', firstName: 'Etienne', lastName: 'Joubert', classId: '12b', parentIds: ['p09'], studentNumber: 'EP-1208' },
  { id: 's09', firstName: 'Sizwe', lastName: 'Mabaso', classId: '12b', parentIds: ['p10'], studentNumber: 'EP-1209' },
  { id: 's10', firstName: 'Lize', lastName: 'Pretorius', classId: '12b', parentIds: ['p11'], studentNumber: 'EP-1210' },
  { id: 's11', firstName: 'Nhlanhla', lastName: 'Ndlovu', classId: '12b', parentIds: ['p12'], studentNumber: 'EP-1211' },

  // ── Class 12C — Mr Ngobeni ──
  { id: 's12', firstName: 'Lungelo', lastName: 'Sithole', classId: '12c', parentIds: ['p13'], studentNumber: 'EP-1212' },
  { id: 's13', firstName: 'Zahra', lastName: 'Patel', classId: '12c', parentIds: ['p14'], studentNumber: 'EP-1213' },
  { id: 's14', firstName: 'Marnus', lastName: 'Erasmus', classId: '12c', parentIds: ['p15'], studentNumber: 'EP-1214' },
  { id: 's15', firstName: 'Zinhle', lastName: 'Mkhize', classId: '12c', parentIds: ['p16'], studentNumber: 'EP-1215' },
  { id: 's16', firstName: 'Rendani', lastName: 'Chauke', classId: '12c', parentIds: ['p17'], studentNumber: 'EP-1216' },

  // ── Class 12D — Mr Hlungwani ──
  { id: 's17', firstName: 'Katlego', lastName: 'Mosia', classId: '12d', parentIds: ['p18'], studentNumber: 'EP-1217' },
  { id: 's18', firstName: 'Jaco', lastName: 'Swanepoel', classId: '12d', parentIds: ['p19'], studentNumber: 'EP-1218' },
  { id: 's19', firstName: 'Sbongile', lastName: 'Ngcobo', classId: '12d', parentIds: ['p20'], studentNumber: 'EP-1219' },
  { id: 's20', firstName: 'Thulani', lastName: 'Mahlangu', classId: '12d', parentIds: ['p21'], studentNumber: 'EP-1220' },
  { id: 's21', firstName: 'Kavitha', lastName: 'Naicker', classId: '12d', parentIds: ['p22'], studentNumber: 'EP-1221' },

  // ── Class 12E — Mr Mlahleki ──
  { id: 's22', firstName: 'Lwazi', lastName: 'Shabalala', classId: '12e', parentIds: ['p23'], studentNumber: 'EP-1222' },
  { id: 's23', firstName: 'Megan', lastName: 'du Plessis', classId: '12e', parentIds: ['p24'], studentNumber: 'EP-1223' },
  { id: 's24', firstName: 'Lesedi', lastName: 'Tau', classId: '12e', parentIds: ['p25'], studentNumber: 'EP-1224' },
  { id: 's25', firstName: 'Pieter', lastName: 'Coetzee', classId: '12e', parentIds: ['p26'], studentNumber: 'EP-1225' },
  { id: 's26', firstName: 'Ayanda', lastName: 'Radebe', classId: '12e', parentIds: ['p27'], studentNumber: 'EP-1226' },

  // ── Class 12F — Mrs Nkuna ──
  { id: 's27', firstName: 'Tebogo', lastName: 'Mafela', classId: '12f', parentIds: ['p28'], studentNumber: 'EP-1227' },
  { id: 's28', firstName: 'Christo', lastName: 'Venter', classId: '12f', parentIds: ['p29'], studentNumber: 'EP-1228' },
  { id: 's29', firstName: 'Ntombi', lastName: 'Cele', classId: '12f', parentIds: ['p30'], studentNumber: 'EP-1229' },
  { id: 's30', firstName: 'Yusuf', lastName: 'Moosa', classId: '12f', parentIds: ['p31'], studentNumber: 'EP-1230' },
  { id: 's31', firstName: 'Palesa', lastName: 'Phiri', classId: '12f', parentIds: ['p32'], studentNumber: 'EP-1231' },

  // ── Class 12G — Mr Baloyi ──
  { id: 's32', firstName: 'Ofentse', lastName: 'Mogale', classId: '12g', parentIds: ['p33'], studentNumber: 'EP-1232' },
  { id: 's33', firstName: 'Monique', lastName: 'Ferreira', classId: '12g', parentIds: ['p34'], studentNumber: 'EP-1233' },
  { id: 's34', firstName: 'Sibusiso', lastName: 'Zwane', classId: '12g', parentIds: ['p35'], studentNumber: 'EP-1234' },
  { id: 's35', firstName: 'Bongiwe', lastName: 'Buthelezi', classId: '12g', parentIds: ['p36'], studentNumber: 'EP-1235' },
  { id: 's36', firstName: 'Jean-Pierre', lastName: 'le Roux', classId: '12g', parentIds: ['p37'], studentNumber: 'EP-1236' },
];

// ─── Helper functions ─────────────────────────────────────────────────────────

export function getStudentsByClass(classId: string): Student[] {
  return mockStudents.filter(s => s.classId === classId);
}

export function getParentsForStudent(studentId: string): Parent[] {
  const student = mockStudents.find(s => s.id === studentId);
  if (!student) return [];
  return mockParents.filter(p => student.parentIds.includes(p.id));
}

export function getPrimaryParent(studentId: string): Parent | undefined {
  const parents = getParentsForStudent(studentId);
  return parents[0];
}

export function getClassById(classId: string): SchoolClass | undefined {
  return mockClasses.find(c => c.id === classId);
}

export function getStudentById(studentId: string): Student | undefined {
  return mockStudents.find(s => s.id === studentId);
}

export function authenticateTeacher(teacherId: string, pin: string): Teacher | null {
  const teacher = mockTeachers.find(t => t.id === teacherId);
  if (teacher && teacher.pin === pin) return teacher;
  return null;
}
