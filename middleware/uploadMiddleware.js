// middleware/uploadMiddleware.js
import dotenv from 'dotenv';
dotenv.config(); // ✅ Load env variables first

import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';
import { CloudinaryStorage } from 'multer-storage-cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const getStorage = (folderName) => {
  return new CloudinaryStorage({
    cloudinary,
    params: {
      folder: folderName,
      allowed_formats: ['jpg', 'jpeg', 'png'],
      transformation: [{ width: 500, height: 500, crop: 'limit' }],
    },
  });
};

export const uploadUser = multer({ storage: getStorage('ecom-practice-users') });
export const uploadProduct = multer({ storage: getStorage('ecom-practice-products') });
