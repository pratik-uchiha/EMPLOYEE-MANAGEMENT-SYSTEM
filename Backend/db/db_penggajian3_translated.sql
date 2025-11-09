SET SQL_MODE = 'NO_AUTO_VALUE_ON_ZERO';
START TRANSACTION;
SET time_zone = '+00:00';

-- Drop in FK-safe order
DROP TABLE IF EXISTS data_jabatan;
DROP TABLE IF EXISTS data_kehadiran;
DROP TABLE IF EXISTS data_pegawai;
DROP TABLE IF EXISTS potongan_gaji;
DROP TABLE IF EXISTS announcements;
DROP TABLE IF EXISTS leave_applications;
DROP TABLE IF EXISTS employee_work_hours;
DROP TABLE IF EXISTS sessions;

-- Table: data_pegawai
CREATE TABLE data_pegawai (
id int(11) NOT NULL AUTO_INCREMENT,
id_pegawai varchar(255) NOT NULL,
nik varchar(16) NOT NULL,
nama_pegawai varchar(100) NOT NULL,
username varchar(120) NOT NULL,
password varchar(255) DEFAULT NULL,
jenis_kelamin varchar(15) NOT NULL,
jabatan varchar(50) NOT NULL,
tanggal_masuk varchar(255) NOT NULL,
status varchar(50) NOT NULL,
photo varchar(100) NOT NULL,
url varchar(255) DEFAULT NULL,
hak_akses varchar(255) NOT NULL,
performance_points int(11) NOT NULL DEFAULT 0,
createdAt datetime NOT NULL,
updatedAt datetime NOT NULL,
PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

TRUNCATE TABLE data_pegawai;

INSERT INTO data_pegawai
(id_pegawai,nik,nama_pegawai,username,password,jenis_kelamin,jabatan,tanggal_masuk,status,photo,url,hak_akses,createdAt,updatedAt) VALUES
('mgr-1001','1001','Tanaji Betkar','tanaji_betkar','admin123','Male','Manager','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','admin',NOW(),NOW()),
('cnc-2001','2001','Ankit Kumar','ankit_kumar','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2002','2002','Siddhu S','siddhu_s','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2003','2003','Sagar Pawar','sagar_pawar','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2004','2004','Ajit Verma','ajit_verma','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2005','2005','Aryan K','aryan_k','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2006','2006','Jahid Kumar','jahid_kumar','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2007','2007','Juanid Khan','juanid_khan','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2008','2008','Jayram Bahir','jayram_bahir','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2009','2009','Gulab Singh','gulab_singh','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2010','2010','Pandurang','pandurang','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2011','2011','Pranav Sarkate','pranav_sarkate','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2012','2012','Raju R','raju_r','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2013','2013','Rohit Kumar','rohit_kumar','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('cnc-2014','2014','Santosh Roy','santosh_roy','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('sup-3001','3001','Raj Narayan','raj_narayan','password123','Male','Supervisor','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('sup-3002','3002','Rakesh Patidar','rakesh_patidar','password123','Male','Supervisor','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('vmc-4001','4001','Sayad Sawale','sayad_sawale','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('vmc-4002','4002','Suraj Jatav','suraj_jatav','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('vmc-4003','4003','Prathamesh Sarkete','prathamesh_sarkete','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('vmc-4004','4004','Vaibhav Pawar','vaibhav_pawar','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('vmc-4005','4005','Narayan Kaushik','narayan_kaushik','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('vmc-4006','4006','Arun Singh','arun_singh','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('vmc-4007','4007','Kumar Kishore','kumar_kishore','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('vmc-4008','4008','Kunal Kamble','kunal_kamble','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('vmc-4009','4009','Sunil Dutt','sunil_dutt','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5001','5001','Anuradha Patil','anuradha_patil','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5002','5002','Gauri Singh','gauri_singh','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5003','5003','Hema Sarode','hema_sarode','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5004','5004','Kunti Singh','kunti_singh','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5005','5005','Shital Sathe','shital_sathe','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5006','5006','Ankita Pawle','ankita_pawle','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5007','5007','Sushila Kumar','sushila_kumar','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5008','5008','Kumari Geeta','kumari_geeta','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5009','5009','Pratibha Sarkate','pratibha_sarkate','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5010','5010','Shlesha Mane','shlesha_mane','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('drl-5011','5011','Sunita Kamble','sunita_kamble','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('prg-6001','6001','Ullhas Nair','ullhas_nair','password123','Male','Programmer','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('prg-6002','6002','Tanaji Patil','tanaji_patil','password123','Male','Programmer','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('sls-7001','7001','Sumedh Bansode','sumedh_bansode','password123','Male','Sales','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('sls-7002','7002','Seema Kulkarni','seema_kulkarni','password123','Female','Sales','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),
('sls-7003','7003','Vandana Hundare','vandana_hundare','password123','Female','Sales','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW());

-- Table: data_jabatan
CREATE TABLE data_jabatan (
id int(11) NOT NULL AUTO_INCREMENT,
id_jabatan varchar(255) NOT NULL,
nama_jabatan varchar(120) NOT NULL,
gaji_pokok int(50) NOT NULL,
tj_transport int(50) NOT NULL,
uang_makan int(50) DEFAULT NULL,
userId int(11) NOT NULL,
createdAt datetime NOT NULL,
updatedAt datetime NOT NULL,
dataPegawaiId int(11) DEFAULT NULL,
PRIMARY KEY (id),
KEY userId (userId),
KEY dataPegawaiId (dataPegawaiId)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

TRUNCATE TABLE data_jabatan;

INSERT INTO data_jabatan
(id_jabatan,nama_jabatan,gaji_pokok,tj_transport,uang_makan,userId,createdAt,updatedAt) VALUES
('MGR-001','Manager',60000,5000,3000,1,NOW(),NOW()),
('CNC-001','CNC Operator',25000,3000,2000,1,NOW(),NOW()),
('SUP-001','Supervisor',40000,4000,2500,1,NOW(),NOW()),
('VMC-001','VMC Operator',26000,3000,2000,1,NOW(),NOW()),
('DRL-001','Drill Operator',22000,3000,2000,1,NOW(),NOW()),
('PRG-001','Programmer',50000,4000,2500,1,NOW(),NOW()),
('SLS-001','Sales',35000,4000,2500,1,NOW(),NOW());

-- Table: data_kehadiran
CREATE TABLE data_kehadiran (
id int(11) NOT NULL AUTO_INCREMENT,
bulan varchar(15) NOT NULL,
nik varchar(16) NOT NULL,
nama_pegawai varchar(100) NOT NULL,
jenis_kelamin varchar(20) DEFAULT NULL,
nama_jabatan varchar(50) DEFAULT NULL,
hadir int(11) DEFAULT NULL,
sakit int(11) DEFAULT NULL,
alpha int(11) DEFAULT NULL,
createdAt datetime NOT NULL,
updatedAt datetime NOT NULL,
PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

TRUNCATE TABLE data_kehadiran;

INSERT INTO data_kehadiran
(bulan,nik,nama_pegawai,jenis_kelamin,nama_jabatan,hadir,sakit,alpha,createdAt,updatedAt) VALUES
('October','1001','Tanaji Betkar','Male','Manager',30,0,0,NOW(),NOW()),
('January','2001','Ankit Kumar','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2002','Siddhu S','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2003','Sagar Pawar','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2004','Ajit Verma','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2005','Aryan K','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2006','Jahid Kumar','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2007','Juanid Khan','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2008','Jayram Bahir','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2009','Gulab Singh','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2010','Pandurang','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2011','Pranav Sarkate','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2012','Raju R','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2013','Rohit Kumar','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','2014','Santosh Roy','Male','CNC Operator',30,0,0,NOW(),NOW()),
('January','3001','Raj Narayan','Male','Supervisor',30,0,0,NOW(),NOW()),
('January','3002','Rakesh Patidar','Male','Supervisor',30,0,0,NOW(),NOW()),
('January','4001','Sayad Sawale','Male','VMC Operator',30,0,0,NOW(),NOW()),
('January','4002','Suraj Jatav','Male','VMC Operator',30,0,0,NOW(),NOW()),
('January','4003','Prathamesh Sarkete','Male','VMC Operator',30,0,0,NOW(),NOW()),
('January','4004','Vaibhav Pawar','Male','VMC Operator',30,0,0,NOW(),NOW()),
('January','4005','Narayan Kaushik','Male','VMC Operator',30,0,0,NOW(),NOW()),
('January','4006','Arun Singh','Male','VMC Operator',30,0,0,NOW(),NOW()),
('January','4007','Kumar Kishore','Male','VMC Operator',30,0,0,NOW(),NOW()),
('January','4008','Kunal Kamble','Male','VMC Operator',30,0,0,NOW(),NOW()),
('January','4009','Sunil Dutt','Male','VMC Operator',30,0,0,NOW(),NOW()),
('January','5001','Anuradha Patil','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','5002','Gauri Singh','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','5003','Hema Sarode','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','5004','Kunti Singh','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','5005','Shital Sathe','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','5006','Ankita Pawle','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','5007','Sushila Kumar','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','5008','Kumari Geeta','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','5009','Pratibha Sarkate','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','5010','Shlesha Mane','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','5011','Sunita Kamble','Female','Drill Operator',30,0,0,NOW(),NOW()),
('January','6001','Ullhas Nair','Male','Programmer',30,0,0,NOW(),NOW()),
('January','6002','Tanaji Patil','Male','Programmer',30,0,0,NOW(),NOW()),
('January','7001','Sumedh Bansode','Male','Sales',30,0,0,NOW(),NOW()),
('January','7002','Seema Kulkarni','Female','Sales',30,0,0,NOW(),NOW()),
('October','7003','Vandana Hundare','Female','Sales',30,0,0,NOW(),NOW());

-- Additional attendance for trends (November, March)
INSERT INTO data_kehadiran
(bulan,nik,nama_pegawai,jenis_kelamin,nama_jabatan,hadir,sakit,alpha,createdAt,updatedAt) VALUES
('November','1001','Tanaji Betkar','Male','Manager',26,2,0,NOW(),NOW()),
('November','2001','Ankit Kumar','Male','CNC Operator',27,1,1,NOW(),NOW()),
('November','3001','Raj Narayan','Male','Supervisor',28,0,0,NOW(),NOW()),
('November','4001','Sayad Sawale','Male','VMC Operator',25,2,1,NOW(),NOW()),
('November','5001','Anuradha Patil','Female','Drill Operator',29,1,0,NOW(),NOW()),
('November','6001','Ullhas Nair','Male','Programmer',26,3,0,NOW(),NOW()),
('November','7001','Sumedh Bansode','Male','Sales',27,1,0,NOW(),NOW()),
('March','1001','Tanaji Betkar','Male','Manager',27,1,0,NOW(),NOW()),
('March','2001','Ankit Kumar','Male','CNC Operator',26,2,0,NOW(),NOW()),
('March','3001','Raj Narayan','Male','Supervisor',29,0,0,NOW(),NOW()),
('March','4001','Sayad Sawale','Male','VMC Operator',24,3,1,NOW(),NOW()),
('March','5001','Anuradha Patil','Female','Drill Operator',28,1,0,NOW(),NOW()),
('March','6001','Ullhas Nair','Male','Programmer',27,2,0,NOW(),NOW()),
('March','7001','Sumedh Bansode','Male','Sales',26,1,1,NOW(),NOW());

-- Ensure every employee has a November attendance row (no duplicates)
INSERT INTO data_kehadiran (bulan, nik, nama_pegawai, jenis_kelamin, nama_jabatan, hadir, sakit, alpha, createdAt, updatedAt)
SELECT 'November', p.nik, p.nama_pegawai, p.jenis_kelamin, p.jabatan,
  -- hadir between 20 and 28
  GREATEST(20, 20 + MOD(ABS(CRC32(CONCAT(p.nik,'F'))), 9)) AS hadir,
  -- sakit between 0 and 2
  MOD(ABS(CRC32(CONCAT(p.nik,'FS'))), 3) AS sakit,
  -- alpha between 0 and 1 (favoring 0)
  MOD(ABS(CRC32(CONCAT(p.nik,'FA'))), 2) AS alpha,
  NOW(), NOW()
FROM data_pegawai p
LEFT JOIN data_kehadiran k ON k.nik = p.nik AND k.bulan = 'November'
WHERE k.id IS NULL;

-- Table: potongan_gaji
CREATE TABLE potongan_gaji (
id int(11) NOT NULL AUTO_INCREMENT,
potongan varchar(100) NOT NULL,
jml_potongan int(11) NOT NULL,
createdAt datetime NOT NULL,
updatedAt datetime NOT NULL,
PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

TRUNCATE TABLE potongan_gaji;

INSERT INTO potongan_gaji (potongan, jml_potongan, createdAt, updatedAt) VALUES
('Late Penalty', 200, NOW(), NOW()),
('BPJS', 150, NOW(), NOW()),
('Tax', 350, NOW(), NOW());

-- Announcements table and seeds
CREATE TABLE announcements (
id int(11) NOT NULL AUTO_INCREMENT,
title varchar(255) NOT NULL,
message text NOT NULL,
createdAt datetime NOT NULL DEFAULT NOW(),
PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

TRUNCATE TABLE announcements;

INSERT INTO announcements (title, message, createdAt) VALUES
('Welcome', 'Welcome to the Employee Management System', NOW()),
('Policy Update', 'Updated attendance policy effective next month.', NOW()),
('Congrats', 'Congrats to our top performers this quarter!', NOW());

-- Leave applications table and seeds
CREATE TABLE leave_applications (
id int(11) NOT NULL AUTO_INCREMENT,
userId int(11) NOT NULL,
nama_pegawai varchar(100) NOT NULL,
jenis_cuti varchar(50) NOT NULL,
start_date date NOT NULL,
end_date date NOT NULL,
reason text NOT NULL,
status varchar(20) NOT NULL DEFAULT 'pending',
PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

TRUNCATE TABLE leave_applications;

INSERT INTO leave_applications (userId, nama_pegawai, jenis_cuti, start_date, end_date, reason, status) VALUES
(1, 'Tanaji Betkar', 'Annual', '2025-11-10', '2025-11-12', 'Family function', 'approved'),
(2, 'Ankit Kumar', 'Sick', '2025-11-18', '2025-11-19', 'Fever', 'approved'),
(3, 'Siddhu S', 'Casual', '2025-11-05', '2025-11-06', 'Personal errand', 'pending');

-- Seed additional Jan/Feb leaves for all employees (sparse, deterministic), avoiding duplicates
-- October leaves (~1 in 15 employees)
INSERT INTO leave_applications (userId, nama_pegawai, jenis_cuti, start_date, end_date, reason, status)
SELECT p.id, p.nama_pegawai,
  CASE MOD(ABS(CRC32(CONCAT(p.nik,'LCJ'))),3) WHEN 0 THEN 'Sick' WHEN 1 THEN 'Annual' ELSE 'Casual' END AS jenis_cuti,
  DATE(CONCAT('2025-10-', LPAD(1 + MOD(ABS(CRC32(CONCAT(p.nik,'DJ'))), 28), 2, '0'))),
  DATE_ADD(DATE(CONCAT('2025-10-', LPAD(1 + MOD(ABS(CRC32(CONCAT(p.nik,'DJ'))), 28), 2, '0'))), INTERVAL 1 DAY),
  'Auto-seeded leave',
  CASE MOD(ABS(CRC32(CONCAT(p.nik,'SJ'))),3) WHEN 0 THEN 'approved' WHEN 1 THEN 'pending' ELSE 'approved' END
FROM data_pegawai p
WHERE MOD(ABS(CRC32(CONCAT(p.nik,'JSEL'))), 15) = 0
AND NOT EXISTS (
  SELECT 1 FROM leave_applications l
  WHERE l.userId = p.id AND YEAR(l.start_date) = 2025 AND MONTH(l.start_date) = 10
);

-- November leaves (~1 in 12 employees)
INSERT INTO leave_applications (userId, nama_pegawai, jenis_cuti, start_date, end_date, reason, status)
SELECT p.id, p.nama_pegawai,
  CASE MOD(ABS(CRC32(CONCAT(p.nik,'LCF'))),3) WHEN 0 THEN 'Sick' WHEN 1 THEN 'Annual' ELSE 'Casual' END AS jenis_cuti,
  DATE(CONCAT('2025-11-', LPAD(1 + MOD(ABS(CRC32(CONCAT(p.nik,'DF'))), 28), 2, '0'))),
  DATE_ADD(DATE(CONCAT('2025-11-', LPAD(1 + MOD(ABS(CRC32(CONCAT(p.nik,'DF'))), 28), 2, '0'))), INTERVAL 1 DAY),
  'Auto-seeded leave',
  CASE MOD(ABS(CRC32(CONCAT(p.nik,'SF'))),3) WHEN 0 THEN 'approved' WHEN 1 THEN 'pending' ELSE 'approved' END
FROM data_pegawai p
WHERE MOD(ABS(CRC32(CONCAT(p.nik,'FSEL'))), 12) = 0
AND NOT EXISTS (
  SELECT 1 FROM leave_applications l
  WHERE l.userId = p.id AND YEAR(l.start_date) = 2025 AND MONTH(l.start_date) = 11
);

-- Employee daily work hours (Jan-Feb) with occasional leaves
-- Table to store per-employee per-day hours and leave flags
CREATE TABLE employee_work_hours (
  id INT NOT NULL AUTO_INCREMENT,
  work_date DATE NOT NULL,
  nik VARCHAR(16) NOT NULL,
  nama_pegawai VARCHAR(100) NOT NULL,
  jabatan VARCHAR(120) NOT NULL,
  hours_worked TINYINT NOT NULL DEFAULT 0,
  is_leave TINYINT(1) NOT NULL DEFAULT 0,
  leave_type VARCHAR(20) DEFAULT NULL,
  createdAt DATETIME NOT NULL DEFAULT NOW(),
  updatedAt DATETIME NOT NULL DEFAULT NOW(),
  PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

TRUNCATE TABLE employee_work_hours;

-- Generate daily rows from 2024-01-01 to 2024-02-29 for all employees in data_pegawai
-- Use deterministic hashes to derive hours (6-12) and occasional leaves
DROP TEMPORARY TABLE IF EXISTS tmp_dates;
CREATE TEMPORARY TABLE tmp_dates (d DATE) ENGINE=MEMORY;
INSERT INTO tmp_dates (d)
SELECT DATE_ADD('2025-10-01', INTERVAL n DAY)
FROM (
  SELECT (tens.n*10 + ones.n) AS n
  FROM (
    SELECT 0 n UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL SELECT 5
  ) AS tens
  CROSS JOIN (
    SELECT 0 n UNION ALL SELECT 1 UNION ALL SELECT 2 UNION ALL SELECT 3 UNION ALL SELECT 4 UNION ALL 
           SELECT 5 n UNION ALL SELECT 6 UNION ALL SELECT 7 UNION ALL SELECT 8 UNION ALL SELECT 9
  ) AS ones
) t
WHERE n <= 60;

INSERT INTO employee_work_hours (work_date, nik, nama_pegawai, jabatan, hours_worked, is_leave, leave_type, createdAt, updatedAt)
SELECT 
  tmp.d AS work_date,
  p.nik,
  p.nama_pegawai,
  p.jabatan,
  -- Base hours 6-12 derived from hash
  CASE 
    WHEN MOD(ABS(CRC32(CONCAT(p.nik,'L',tmp.d))), 20) = 0 THEN 0
    ELSE 6 + MOD(ABS(CRC32(CONCAT(p.nik, tmp.d))), 7)
  END AS hours_worked,
  -- Mark leave roughly 1 out of 20 days
  CASE WHEN MOD(ABS(CRC32(CONCAT(p.nik,'L',tmp.d))), 20) = 0 THEN 1 ELSE 0 END AS is_leave,
  CASE 
    WHEN MOD(ABS(CRC32(CONCAT(p.nik,'L',tmp.d))), 20) = 0 THEN 
      CASE MOD(ABS(CRC32(CONCAT(p.nik,'T',tmp.d))), 3)
        WHEN 0 THEN 'Sick'
        WHEN 1 THEN 'Annual'
        ELSE 'Casual'
      END
    ELSE NULL
  END AS leave_type,
  NOW(), NOW()
FROM tmp_dates tmp
JOIN data_pegawai p
-- Optionally skip Sundays (treat as non-working days) by uncommenting below
-- WHERE DAYOFWEEK(tmp.d) <> 1
;

DROP TEMPORARY TABLE IF EXISTS tmp_dates;

-- Table: sessions
CREATE TABLE sessions (
sid varchar(36) NOT NULL,
expires datetime DEFAULT NULL,
data text DEFAULT NULL,
createdAt datetime NOT NULL,
updatedAt datetime NOT NULL,
PRIMARY KEY (sid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO sessions
(sid,expires,data,createdAt,updatedAt) VALUES
('0MLPCBnaz9ZGp2x_0-8wXkJbgbSigZKt','2023-05-22 14:13:30','{"cookie":{"originalMaxAge":null,"expires":null,"secure":false,"httpOnly":true,"path":"/"},"userId":"fa2b8473-ddcd-4c5a-b985-391a6dc87920"}','2023-05-21 13:03:24','2023-05-21 14:13:30'),
('DoMQVih9vBWp7XmzMmSEl1WgyIYO6Uqn','2023-05-22 14:04:37','{"cookie":{"originalMaxAge":null,"expires":null,"secure":false,"httpOnly":true,"path":"/"}}','2023-05-21 13:08:09','2023-05-21 14:04:37');

-- Foreign keys
ALTER TABLE data_jabatan
ADD CONSTRAINT data_jabatan_ibfk_1 FOREIGN KEY (userId) REFERENCES data_pegawai (id) ON DELETE NO ACTION ON UPDATE CASCADE,
ADD CONSTRAINT data_jabatan_ibfk_2 FOREIGN KEY (dataPegawaiId) REFERENCES data_pegawai (id) ON DELETE SET NULL ON UPDATE CASCADE;

COMMIT;