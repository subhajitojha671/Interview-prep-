import { API_PATHS } from "./apiPaths";
import axiosInstance from "./axiosInstance";

const uploadImage = async (imageFile) => {
  // Guard clause: ensure file exists
  if (!imageFile) {
    throw new Error("No image file provided.");
  }

  const formData = new FormData();
  formData.append("image", imageFile); // Key MUST match Multer's upload.single("image")

  try {
    const response = await axiosInstance.post(
      API_PATHS.IMAGE.UPLOAD_IMAGE,
      formData,
      {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      }
    );

    return response.data;
  } catch (error) {
    console.error("Error uploading image:", error);
    throw error;
  }
};

export default uploadImage;