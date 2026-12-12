import { useRef, useState } from "react";
import { Expand, ExternalLink, X, ZoomIn, ZoomOut } from "lucide-react";
import type { Project } from "@/data/projects";

type ReportImageProps = {
  image: NonNullable<Project["images"]>[number];
  title: string;
  eager?: boolean;
};

export default function ReportImage({ image, title, eager }: ReportImageProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoomed, setZoomed] = useState(false);

  return (
    <div className="report">
      <button className="report-open" aria-label={`Enlarge ${image.alt}`}
        aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <img src={image.src} width={image.width} height={image.height} alt={image.alt}
          loading={eager ? "eager" : "lazy"} />
        <span><Expand size={16} /></span>
      </button>
      <dialog className="report-dialog" ref={dialog} aria-label={title}
        onClose={() => setZoomed(false)}
        onClick={(event) => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div className="flex items-center gap-1 border-b border-border px-2 py-1.5 sm:px-4">
          <p className="me-auto text-sm font-medium">{title}</p>
          <button className="icon-link shrink-0" aria-label={zoomed ? "Fit report" : "Zoom in"}
            onClick={() => setZoomed(!zoomed)}>
            {zoomed ? <ZoomOut /> : <ZoomIn />}
          </button>
          <a className="icon-link shrink-0" href={image.src} target="_blank" rel="noreferrer" aria-label="Open original image"><ExternalLink /></a>
          <button className="icon-link shrink-0" aria-label="Close report" onClick={() => dialog.current?.close()}><X /></button>
        </div>
        <div className="report-viewport" tabIndex={0} role="region" aria-label="Dashboard image">
          <img src={image.src} alt={image.alt} className={zoomed ? "magnified" : ""} loading="lazy" />
        </div>
      </dialog>
    </div>
  );
}
