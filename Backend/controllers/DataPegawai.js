import DataPegawai from "../models/DataPegawaiModel.js";
import argon2 from "argon2";
import path from "path";
import fs from "fs";

// show all employee data
export const getDataPegawai = async (req, res) => {
    try {
        const response = await DataPegawai.findAll({
            attributes: [
                'id','nik', 'nama_pegawai',
                'jenis_kelamin', 'jabatan', 'tanggal_masuk',
                'status', 'photo', 'hak_akses'
            ]
        });
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({msg: error.message});
    }
}

// method to find employee data by ID
export const getDataPegawaiByID = async (req, res) => {
    try {
        const response = await DataPegawai.findOne({
            attributes: [
                'id', 'nik', 'nama_pegawai',
                'jenis_kelamin', 'jabatan', 'tanggal_masuk',
                'status', 'photo', 'hak_akses'
            ],
            where: {
                id: req.params.id
            }
        });
        if(response){
            res.status(200).json(response);
        } else {
            res.status(404).json({msg: 'Employee with the specified ID not found'});
        }
    } catch (error) {
        res.status(500).json({msg: error.message});
    }
}

// TODO: method untuk mencari data pegawai berdasarkan NIK

// TODO: method untuk mencarai data pegawai berdasarkan Nama

// method to add a new employee
export const createDataPegawai = async (req, res) => {
    const {
            nik, nama_pegawai,
            username, password, confPassword, jenis_kelamin,
            jabatan, tanggal_masuk,
            status, hak_akses
        } = req.body;

    if(password !== confPassword) return res.status(400).json({msg: "Passwords do not match"});

    if (req.files === null || req.files.photo === undefined) {
        return res.status(400).json({msg: "No File Uploaded"});
    }
    const file = req.files.photo;
    const fileSize = file.data.length;
    const ext = path.extname(file.name);
    const fileName = file.md5 + ext;
    const url = `${req.protocol}://${req.get("host")}/images/${fileName}`;
    const allowedType = ['.png','.jpg','.jpeg'];

    if(!allowedType.includes(ext.toLocaleLowerCase())) return res.status(422).json({msg: "Invalid image type"});

    if(fileSize > 2000000) return res.status(422).json({msg: "Image must be less than 2 MB"});

    file.mv(`./public/images/${fileName}`, async(err) => {
        if(err) return res.status(500).json({msg: err.message});
        // Store password as plain text (as requested)
        try {
            await DataPegawai.create({
                nik: nik,
                nama_pegawai: nama_pegawai,
                username: username,
                password: password, // Store as plain text
                jenis_kelamin: jenis_kelamin,
                jabatan: jabatan,
                tanggal_masuk: tanggal_masuk,
                status: status,
                photo: fileName,
                url: url,
                hak_akses: hak_akses
            });
            res.status(201).json({msg: "Registration successful"});
        } catch (error) {
            console.log(error.message);
            res.status(500).json({msg: error.message});
        }
    })
}

// method to update employee data
export const updateDataPegawai = async (req, res) => {
    const pegawai = await DataPegawai.findOne({
        where: {
            id: req.params.id
        }
    });

    if (!pegawai) return res.status(404).json({msg: "Employee data not found"});
    const {
            nik, nama_pegawai,
            username, password, confPassword, jenis_kelamin,
            jabatan, tanggal_masuk,
            status, hak_akses
        } = req.body;

    let fileName = "";
    if(req.files === null){
        fileName = pegawai.photo;
    }else{
        const file = req.files.photo;
        const fileSize = file.data.length;
        const ext = path.extname(file.name);
        fileName = file.md5 + ext;
    const allowedType = ['.png', '.jpg', '.jpeg'];

    if(!allowedType.includes(ext.toLocaleLowerCase())) return res.status(422).json({msg: "Invalid image type"});

        if(fileSize > 2000000) return res.status(422).json({msg: "Image must be less than 2 MB"});

        const filepath = `./public/images/${pegawai.photo}`;
        fs.unlinkSync(filepath);

        file.mv(`./public/images/${fileName}`, (err)=>{
            if(err) return res.status(500).json({msg: err.message});
        });
    }

    const url = `${req.protocol}://${req.get("host")}/images/${fileName}`;

    let newPassword;
    if(password === "" || password === null){
        newPassword = pegawai.password
    }else{
        newPassword = password; // Store as plain text
    }
    if(password !== confPassword) return res.status(400).json({msg: "Passwords do not match"});
    try {
        await DataPegawai.update({
            nik: nik,
            nama_pegawai: nama_pegawai,
            username: username,
            password: newPassword,
            jenis_kelamin: jenis_kelamin,
            jabatan: jabatan,
            tanggal_masuk: tanggal_masuk,
            status: status,
            photo: fileName,
            url: url,
            hak_akses: hak_akses
        }, {
            where: {
                id: pegawai.id
            }
        });
        res.status(200).json({msg: "Employee data updated"});
    } catch (error) {
        res.status(400).json({msg: error.message});
    }
}

// method to delete employee data
export const deleteDataPegawai = async (req, res) => {
    const pegawai = await DataPegawai.findOne({
        where: {
            id: req.params.id
        }
    });
    if(!pegawai) return res.status(404).json({msg: "Employee data not found"});
    try {
        await DataPegawai.destroy({
            where:{
                id: pegawai.id
            }
        });
        res.status(200).json({msg: "Employee data deleted"});
    } catch (error) {
        res.status(400).json({msg: error.message});
    }
}