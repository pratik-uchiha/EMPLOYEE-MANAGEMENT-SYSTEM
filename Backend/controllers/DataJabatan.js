import DataJabatan from "../models/DataJabatanModel.js";
import DataPegawai from "../models/DataPegawaiModel.js";
import {Op} from "sequelize";

// show all job positions data
export const getDataJabatan = async (req, res) => {
    try {
        let response;
        if(req.hak_akses === "admin"){
            response = await DataJabatan.findAll({
                attributes:['id','nama_jabatan', 'gaji_pokok', 'tj_transport', 'uang_makan'],
                include:[{
                    model: DataPegawai,
                    attributes:['nama_pegawai', 'username', 'hak_akses'],
                }]
            });
        }else{
            if(req.userId !== DataJabatan.userId) return res.status(403).json({msg: "Access denied"});
            await DataJabatan.update({
                nama_jabatan, gaji_pokok, tj_transport, uang_makan
            },{
                where:{
                    [Op.and]:[ {id_jabatan: jabatan.id_jabatan} , {userId: req.userId}]
                },
            });
        }
        res.status(200).json(response);
    } catch (error) {
        res.status(500).json({msg: error.message});
    }
}

// method to add a job position
export const createDataJabatan = async (req, res) => {
    const {
            nama_jabatan, gaji_pokok, tj_transport, uang_makan
        } = req.body;
    try {
        if(req.hak_akses === "admin"){
            await DataJabatan.create({
                nama_jabatan: nama_jabatan,
                gaji_pokok: parseInt(gaji_pokok),
                tj_transport: parseInt(tj_transport),
                uang_makan: parseInt(uang_makan),
                userId: req.userId
            });
            res.status(201).json({msg: "Job position created successfully"});
        }else{
            return res.status(403).json({msg: "Access denied"});
        }
    } catch (error) {
        console.error('Error creating job position:', error);
        res.status(500).json({msg: error.message});
    }

}

// method to update a job position
export const updateDataJabatan = async (req, res) => {
    try {
        const jabatan = await DataJabatan.findOne({
            where:{
                id: req.params.id
            }
        });
    if(!jabatan) return res.status(404).json({msg: "Data not found"});
        const {nama_jabatan, gaji_pokok, tj_transport, uang_makan} = req.body;
        if(req.hak_akses === "admin"){
            await DataJabatan.update({
                nama_jabatan, gaji_pokok, tj_transport, uang_makan
            },{
                where: {
                    id: jabatan.id
                }
            });
        }else{
            if(req.userId !== DataJabatan.userId) return res.status(403).json({msg: "Access denied"});
            await DataJabatan.update({
                nama_jabatan, gaji_pokok, tj_transport, uang_makan
            },{
                where:{
                    [Op.and]:[ {id_jabatan: jabatan.id_jabatan} , {userId: req.userId}]
                },
            });
        }
        res.status(200).json({msg: "Data Jabatan updated successfully"});
    } catch (error) {
        res.status(500).json({msg: error.message});
    }
}

// method to delete a job position
export const deleteDataJabatan = async (req, res) => {
    try {
        const jabatan = await DataJabatan.findOne({
            where:{
                id: req.params.id
            }
        });
    if(!jabatan) return res.status(404).json({msg: "Data not found"});
        if(req.hak_akses === "admin"){
            await jabatan.destroy({
                where: {
                    id: jabatan.id
                }
            });
        }else{
            if(req.userId !== jabatan.userId) return res.status(403).json({msg: "Access denied"});
            await jabatan.destroy({
                where:{
                    [Op.and]:[ {id_jabatan: jabatan.id_jabatan} , {userId: req.userId}]
                },
            });
        }
    res.status(200).json({msg: "Job position deleted successfully"});
    } catch (error) {
        res.status(500).json({msg: error.message});
    }

}