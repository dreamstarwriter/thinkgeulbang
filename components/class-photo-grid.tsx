import Image from "next/image";
import "./class-photo-grid.css";

type ClassPhoto = { src:string; caption:string; alt:string; width?:number; height?:number };
export function ClassPhotoGrid({photos, columns=3}: {photos:readonly ClassPhoto[]; columns?:2|3|4}) {
  return <div className="class-photo-grid" data-columns={columns}>
    {photos.map(photo => <figure key={photo.src}>
      <div className="class-photo-frame">
        <Image fill src={photo.src} alt={photo.alt} sizes="(max-width: 620px) 92vw, (max-width: 1000px) 44vw, 30vw" unoptimized={photo.src.startsWith("/images/legacy/")} />
      </div>
      <figcaption>{photo.caption}</figcaption>
    </figure>)}
  </div>;
}
