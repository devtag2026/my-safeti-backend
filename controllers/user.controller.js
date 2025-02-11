import * as userService from "../services/user.service.js";

export async function getAllUsers (req, res) {
    try {
        const users = await userService.getAllUsers();
        res.status(200).json(users);       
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