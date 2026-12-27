import sharp from "sharp";
export const maxImageBytes=4*1024*1024;
const formats:Record<string,string>={"image/jpeg":"jpeg","image/png":"png","image/webp":"webp"};
// Decode, limit pixel count, normalize orientation and re-encode without metadata.
// This strips EXIF/GPS and filenames; it cannot anonymize depicted people or writing.
export async function sanitizeReviewImage(input:Uint8Array,mime:string){
  if(input.length<1||input.length>maxImageBytes||!formats[mime])throw new Error("invalid_image");
  const reader=sharp(input,{limitInputPixels:32000000,failOn:"error",animated:false});
  const meta=await reader.metadata();
  if(meta.format!==formats[mime]||!meta.width||!meta.height||(meta.pages??1)>1)throw new Error("invalid_image");
  const result=await reader.rotate().resize({width:2400,height:2400,fit:"inside",withoutEnlargement:true}).webp({quality:88}).toBuffer({resolveWithObject:true});
  if(result.data.length>maxImageBytes)throw new Error("large_image");
  return {bytes:new Uint8Array(result.data),width:result.info.width,height:result.info.height};
}
