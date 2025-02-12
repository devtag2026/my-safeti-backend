import * as advertisementService from "../services/advertisement.service.js";

export async function createAdvertisement(req, res) {
  try {
    const data = { ...req.body, user_id: req.user.id };
    const ad = await advertisementService.createAdvertisement(data);
    return res.status(201).json({ ad });
  } catch (error) {
    console.log(`Error: ${error}`);
    return res.status(500).json({ msg: "Something went wrong" });
  }
}

export async function getAdvertisements(req, res) {
  try {
    const ads = await advertisementService.getAdvertisements(req.user.id);
    return res.status(200).json({ ads });
  } catch (error) {
    console.log(`Error: ${error}`);
    return res.status(500).json({ msg: "Something went wrong" });
  }
}

export async function getAdvertisement(req, res) {
  try {
    const ad = await advertisementService.getAdvertisement(req.params.id);
    if (!ad) {
      return res.status(404).json({ msg: "Advertisement not found" });
    }
    return res.status(200).json({ ad });
  } catch (error) {
    console.log(`Error: ${error}`);
    return res.status(500).json({ msg: "Something went wrong" });
  }
}

export async function updateAdvertisement(req, res) {
  try {
    const updatedAd = await advertisementService.updateAdvertisement(req.params.id, req.body);
    return res.status(200).json({ updatedAd });
  } catch (error) {
    console.log(`Error: ${error}`);
  }
}

export async function deleteAdvertisement(req, res) {
  try {
    const delAd = await advertisementService.deleteAdvertisement(req.params.id);
    return res.status(204).json({ delAd });
  } catch (error) {
    console.log(`Error: ${error}`);
    return res.status(500).json({ msg: "Something went wrong" });
  }
}
