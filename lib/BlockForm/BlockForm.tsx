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
    <BlockIndex position="left" compact>
      <div className={classes.container}>
        {/*<div className={classes.txt}>
          <h2>Rentrée 2026 : Essais Roller Derby</h2>
          <div className={classes.desc}>
            <p>
              Venez découvrir notre merveilleuse discipline qu&apos;est le roller
              derby ! (gratuit)
            </p>
            <p>
              <span className="highl">Tous les dimanches de septembre de 17h00 à 19h30.</span>
            </p>
            <p>Au programme :</p>
            <p>- Un échauffement commun tous niveaux confondus</p>
            <p>- Patinage et réalisation d&apos;exercices simples</p>
            <p>
              - Un mini-point d&apos;apprentissage des règles du roller derby avec
              mise en situation (sans patins)
            </p>
            <p>
              - En fin de session un petit moment d&apos;échange pendant lequel vous
              pourrez poser toutes vos questions.
            </p>
          </div>
        </div>*/}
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
      </div>
    </BlockIndex>
  );
}
