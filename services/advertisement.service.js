import Advertisement from "../db/models/advertisement.model.js";

export async function createAdvertisement(data) {
  try {
    const newAd = new Advertisement(data);
    await newAd.save();
    return newAd;
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}

export async function getAdvertisements(userId) {
  try {
    const advertisements = await Advertisement.find({ user_id: userId });
    return advertisements;
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}

export async function getAdvertisement(id) {
  try {
    const advertisement = await Advertisement.findById(id);
    if (!advertisement) {
      return null;
    }
    return advertisement;
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}

export async function updateAdvertisement(id, body) {
  try {
    const updateAd = await Advertisement.findByIdAndUpdate(id, body, {
      new: true,
    });
    return updateAd;
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}

export async function deleteAdvertisement(id) {
  try {
    return await Advertisement.findByIdAndDelete(id);
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}
