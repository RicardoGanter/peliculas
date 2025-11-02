import ImageKit from "imagekit"

const imagekit = new ImageKit({
  publicKey: process.env.IMAGEKIT_PUBLIC_KEY || "TU_PUBLIC_KEY",
  privateKey: process.env.IMAGEKIT_PRIVATE_KEY || "TU_PRIVATE_KEY",
  urlEndpoint: process.env.IMAGEKIT_URL_ENDPOINT || "https://ik.imagekit.io/your_imagekit_id/",
})

export default imagekit