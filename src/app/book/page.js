"use client";

import { useEffect, useRef, useState } from "react";
import { cabinAirbnb } from "../property";
import styles from "./book.module.css";

function BookingFallback() {
  return (
    <p className={styles.note}>
      The booking calendar hasn’t loaded.{" "}
      <a href={cabinAirbnb} target="_blank" rel="noopener noreferrer">
        View the cabin on Airbnb ↗
      </a>
    </p>
  );
}

export default function Book() {
  const container = useRef(null);
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    const widget = container.current;
    const script = document.createElement("script");
    script.src = "https://app.ownerrez.com/widget.js";
    script.async = true;

    // A cross-origin iframe can fire "load" even on an error page.
    // OwnerRez sets the frame height when the calendar reports its size.
    const observer = new MutationObserver(() => {
      const frame = widget.querySelector("iframe");
      if (parseFloat(frame?.style.height) > 0) {
        clearTimeout(timeout);
        observer.disconnect();
        setStatus("ready");
      }
    });
    observer.observe(widget, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["style"],
    });

    // Keep observing after the timeout so a slow calendar can recover.
    const timeout = setTimeout(() => setStatus("fallback"), 12000);
    script.onerror = () => {
      clearTimeout(timeout);
      setStatus("fallback");
    };
    document.body.appendChild(script);

    return () => {
      clearTimeout(timeout);
      observer.disconnect();
      script.onerror = null;
      script.remove();
      widget.replaceChildren();
    };
  }, []);

  return (
    <div className={styles.page}>
      <section className={styles.section}>
        <div className={styles.container}>
          <h1 className={styles.title}>Book Your Stay</h1>
          <p className={styles.lead}>Check dates, request a quote or reserve Bearadise in the Smokies through OwnerRez.</p>
          <div role="status">
            {status === "fallback" && <BookingFallback />}
          </div>
          <noscript><BookingFallback /></noscript>
          <div id="ownerrez-widget-container" style={status === "ready" ? undefined : { visibility: "hidden", height: 0, overflow: "hidden" }}>
            <div
              ref={container}
              className="ownerrez-widget"
              data-propertyid="dcb31f5dee5c4c798252ddea699d32c9"
              data-widget-type="Bearadise in the Smokies - Booking/Inquiry"
              data-widgetid="7b5391064ae34b03972ade21d1f00b58"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
