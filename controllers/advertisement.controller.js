import * as advertisementService from "../services/advertisement.service.js";

export async function createAdvertisement(req, res) {
  try {
    return await advertisementService.createAdvertisement(req, res);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function getAdvertisements(req, res) {
  try {
    return await advertisementService.getAdvertisements(req, res);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function getAdvertisement(req, res) {
  try {
    return await advertisementService.getAdvertisement(req, res);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function updateAdvertisement(req, res) {
  try {
    return await advertisementService.updateAdvertisement(req, res);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function deleteAdvertisement(req, res) {
  try {
    return await advertisementService.deleteAdvertisement(req, res);
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}
