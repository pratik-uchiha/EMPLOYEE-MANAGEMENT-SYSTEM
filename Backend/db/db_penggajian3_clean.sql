SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT /;
/!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS /;
/!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION /;
/!40101 SET NAMES utf8mb4 */;

-- Drop in FK-safe order

DROP TABLE IF EXISTS data_jabatan;
DROP TABLE IF EXISTS data_kehadiran;
DROP TABLE IF EXISTS data_pegawai;
DROP TABLE IF EXISTS potongan_gaji;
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
createdAt datetime NOT NULL,
updatedAt datetime NOT NULL,
PRIMARY KEY (id)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

TRUNCATE TABLE data_pegawai;

INSERT INTO data_pegawai
(id_pegawai,nik,nama_pegawai,username,password,jenis_kelamin,jabatan,tanggal_masuk,status,photo,url,hak_akses,createdAt,updatedAt) VALUES
('mgr-1001','1001','Tanaji Betkar','tanaji_betkar','admin123','Male','Manager','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','admin',NOW(),NOW()),[6]
('cnc-2001','2001','Ankit Kumar','ankit_kumar','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2002','2002','Siddhu S','siddhu_s','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2003','2003','Sagar Pawar','sagar_pawar','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2004','2004','Ajit Verma','ajit_verma','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2005','2005','Aryan K','aryan_k','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2006','2006','Jahid Kumar','jahid_kumar','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2007','2007','Juanid Khan','juanid_khan','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2008','2008','Jayram Bahir','jayram_bahir','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2009','2009','Gulab Singh','gulab_singh','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2010','2010','Pandurang','pandurang','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2011','2011','Pranav Sarkate','pranav_sarkate','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2012','2012','Raju R','raju_r','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2013','2013','Rohit Kumar','rohit_kumar','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('cnc-2014','2014','Santosh Roy','santosh_roy','password123','Male','CNC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('sup-3001','3001','Raj Narayan','raj_narayan','password123','Male','Supervisor','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('sup-3002','3002','Rakesh Patidar','rakesh_patidar','password123','Male','Supervisor','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('vmc-4001','4001','Sayad Sawale','sayad_sawale','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('vmc-4002','4002','Suraj Jatav','suraj_jatav','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('vmc-4003','4003','Prathamesh Sarkete','prathamesh_sarkete','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('vmc-4004','4004','Vaibhav Pawar','vaibhav_pawar','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('vmc-4005','4005','Narayan Kaushik','narayan_kaushik','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('vmc-4006','4006','Arun Singh','arun_singh','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('vmc-4007','4007','Kumar Kishore','kumar_kishore','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('vmc-4008','4008','Kunal Kamble','kunal_kamble','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('vmc-4009','4009','Sunil Dutt','sunil_dutt','password123','Male','VMC Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5001','5001','Anuradha Patil','anuradha_patil','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5002','5002','Gauri Singh','gauri_singh','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5003','5003','Hema Sarode','hema_sarode','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5004','5004','Kunti Singh','kunti_singh','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5005','5005','Shital Sathe','shital_sathe','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5006','5006','Ankita Pawle','ankita_pawle','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5007','5007','Sushila Kumar','sushila_kumar','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5008','5008','Kumari Geeta','kumari_geeta','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5009','5009','Pratibha Sarkate','pratibha_sarkate','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5010','5010','Shlesha Mane','shlesha_mane','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('drl-5011','5011','Sunita Kamble','sunita_kamble','password123','Female','Drill Operator','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('prg-6001','6001','Ullhas Nair','ullhas_nair','password123','Male','Programmer','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('prg-6002','6002','Tanaji Patil','tanaji_patil','password123','Male','Programmer','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('sls-7001','7001','Sumedh Bansode','sumedh_bansode','password123','Male','Sales','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('sls-7002','7002','Seema Kulkarni','seema_kulkarni','password123','Female','Sales','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW()),[6]
('sls-7003','7003','Vandana Hundare','vandana_hundare','password123','Female','Sales','2024-01-15','Permanent Employee','default.jpg','http://localhost:5000/images/default.jpg','employee',NOW(),NOW());[6]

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
('January','1001','Tanaji Betkar','Male','Manager',30,0,0,NOW(),NOW()),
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
('January','7003','Vandana Hundare','Female','Sales',30,0,0,NOW(),NOW());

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

INSERT INTO potongan_gaji
(potongan,jml_potongan,createdAt,updatedAt) VALUES
('Health Insurance',50000,NOW(),NOW()),
('Tax Deduction',100000,NOW(),NOW()),
('Provident Fund',50000,NOW(),NOW());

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

-- Add foreign keys after definitions and inserts

ALTER TABLE data_jabatan
ADD CONSTRAINT data_jabatan_ibfk_1 FOREIGN KEY (userId) REFERENCES data_pegawai (id) ON DELETE NO ACTION ON UPDATE CASCADE,
ADD CONSTRAINT data_jabatan_ibfk_2 FOREIGN KEY (dataPegawaiId) REFERENCES data_pegawai (id) ON DELETE SET NULL ON UPDATE CASCADE;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT /;
/!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS /;
/!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
