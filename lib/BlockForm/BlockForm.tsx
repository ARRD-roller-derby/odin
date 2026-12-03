import { useEffect, useRef, useState } from "react";
import BlockIndex from "../BlockIndex/BlockIndex";
import classes from "./BlockForm.module.css";

export default function BlockForm() {
  const widgetRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState(800);

  useEffect(() => {
    const widget = widgetRef.current;
    if (!widget) return;
    const observer = new ResizeObserver(([entry]) => {
      setScale(Math.min(1, entry.contentRect.width / 350));
    });
    observer.observe(widget);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      const data = event.data as { height?: number };
      if (event.origin !== "https://www.helloasso.com" || event.source !== iframeRef.current?.contentWindow || typeof data?.height !== "number" || !Number.isFinite(data.height) || data.height <= 0) {
        return;
      }
      setHeight(data.height);
    };

    window.addEventListener("message", handleMessage);
    return () => {
      window.removeEventListener("message", handleMessage);
    };
  }, []);

  return (
    <BlockIndex position="left">
      <div className={classes.container}>
        <div className={classes.txt}>
          <h2>BOOTCAMP N3 MIXTE - Bobo et Chloé David</h2>
          <div className={classes.desc}>
            <p>Bootcamp niveau <span className="highl">N3 mixte</span>, coaché par <span className="highl">Bonnie Tagueule (PRD)</span> et <span className="highl">Chloé David (Nothing Toulouse)</span>, toutes deux <span className="highl">Team France</span>.</p>
            <p>Réservé joueur·ses niveau N3 ou équivalent.</p>
            <p>1 jour et demi d&apos;entraînement intensif (samedi 13h-17h + dimanche journée).</p>
          </div>
        </div>
        <div ref={widgetRef} className={`containerImg ${classes.widget}`} style={{ height: height * scale }}>
            <iframe
              ref={iframeRef}
              id="haWidgetVignette"
              className={classes.iframe}
              title="Inscription au bootcamp sur HelloAsso"
              src="https://www.helloasso.com/associations/association-rouen-roller-derby-arrd/evenements/bootcamp-n3-mixte-bobo-et-chloe-david/widget-vignette"
              style={{ height, transform: `scale(${scale})` }}
            />
        </div>
        <iframe
          id="haWidgetButton"
          className={classes.mobileButton}
          scrolling="no"
          title="Inscription au bootcamp sur HelloAsso"
          src="https://www.helloasso.com/associations/association-rouen-roller-derby-arrd/evenements/bootcamp-n3-mixte-bobo-et-chloe-david/widget-bouton"
        />
      </div>
    </BlockIndex>
  );
}
