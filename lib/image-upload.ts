
import { upload } from "@imagekit/next";

const MAX_IMAGE_UPLOAD_SIZE = 2 * 1024 * 1024

export function validateImageUpload(file: File){
    if(!file){
        throw new Error("File is missing")
    }
    

    if(file.size > MAX_IMAGE_UPLOAD_SIZE){
        throw new Error("Please upload an image less than 2 MB.")
    }

    return true;

}


export async function uploadImage(file: File) {
  if (!file) {
    throw new Error("Please select an image");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Only image files are allowed");
  }

  if (file.size > 5 * 1024 * 1024) {
    throw new Error("Image size must be less than 5MB");
  }

  // Get authentication credentials
  const authResponse = await fetch("/api/image-upload");

  if (!authResponse.ok) {
    throw new Error("Failed to authenticate ImageKit upload");
  }

  const auth = await authResponse.json();

  // Upload image
  const response = await upload({
    file,
    fileName: file.name,
    token: auth.token,
    signature: auth.signature,
    expire: auth.expire,
    publicKey: auth.publicKey,
    folder: "/uploads",
    useUniqueFileName: true,
  });

  return response;
}