import Advertisement from "../db/models/advertisement.model.js";

export async function createAdvertisement(req, res) {
  try {
    const { title, description, image_url, status } = req.body;
    const newAd = new Advertisement({
      client_id: req.user.id,
      title,
      description,
      image_url,
      status,
    });
    await newAd.save();
    res
      .status(201)
      .json({
        msg: "Advertisement created successfully",
        advertisement: newAd,
      });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}

export async function getAdvertisements(req, res) {
  try {
    const advertisements = await Advertisement.find();
    res.status(200).json({ advertisements });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}

export async function getAdvertisement(req, res) {
  try {
    const advertisement = await Advertisement.findById(req.params.id);
    if (!advertisement) {
      return res.status(404).json({ msg: "Advertisement not found" });
    }
    res.status(200).json({ advertisement });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}

export async function updateAdvertisement(req, res) {
  try {
    const advertisement = await Advertisement.findById(req.params.id);
    if (!advertisement) {
      return res.status(404).json({ msg: "Advertisement not found" });
    }
    if (advertisement.client_id.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Unauthorized" });
    }
    const { title, description, image_url, status } = req.body;
    advertisement.title = title;
    advertisement.description = description;
    advertisement.image_url = image_url;
    advertisement.status = status;
    await advertisement.save();
    res
      .status(200)
      .json({ msg: "Advertisement updated successfully", advertisement });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}

export async function deleteAdvertisement(req, res) {
  try {
    const advertisement = await Advertisement.findById(req.params.id);
    if (!advertisement) {
      return res.status(404).json({ msg: "Advertisement not found" });
    }
    if (advertisement.client_id.toString() !== req.user.id) {
      return res.status(403).json({ msg: "Unauthorized" });
    }
    await advertisement.remove();
    res.status(200).json({ msg: "Advertisement deleted successfully" });
  } catch (error) {
    res.status(500).json({ msg: "Server Error", error });
  }
}
