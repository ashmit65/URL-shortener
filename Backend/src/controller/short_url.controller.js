import { createShortUrlWithoutUser } from "../services/short_url.service.js";

export const createShortUrl = async (req, res) => {
  try {
    const { url } = req.body;
    if (!url) {
      return res.status(400).json({ message: "url is required" });
    }

    const shortUrl = await createShortUrlWithoutUser(url);
    res.send(process.env.APP_URL + shortUrl);
  } catch (err) {
    console.error("Failed to create short url:", err);
    res.status(500).json({ message: "Internal server error" });
  }
};

const redirectFromShortUrl = async(req,res) =>{
  const {shortUrl} = req.params;
  const url = await findUrlFromShortUrl(shortUrl)
  res.redirect(url)
}