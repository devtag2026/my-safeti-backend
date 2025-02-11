import * as reportService from "../services/report.service.js";

export async function getAllReports (req, res) {
    try {
        return await reportService.getAllReports(req, res);
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}

export async function registerUser (req, res) {
    try {
        const users = await userService.registerUser(req, res);
        res.status(200).json(users);       
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}

export async function loginUser (req, res) {
    try {
        const users = await userService.loginUser(req, res);
        res.status(200).json(users);       
    } catch (error) {
        console.log(`Error: ${error}`);
    }
}

export async function updateUser (req, res) {
    try {
        const users = await userService.updateUser(req, res);
        res.status(200).json(users);       
    } catch (error) {
        console.log(`Error: ${error}`);    
    }
}