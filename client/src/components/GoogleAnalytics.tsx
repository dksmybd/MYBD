import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

export function GoogleAnalytics() {
  const { data: settings = [] } = useQuery({
    queryKey: ["/api/settings"],
    queryFn: () => fetch("/api/settings").then(r => r.json()),
  });

  useEffect(() => {
    const gaId = settings.find((s: any) => s.key === "google_analytics_id")?.value;
    const gtmId = settings.find((s: any) => s.key === "google_tag_manager_id")?.value;

    if (gaId && !document.querySelector(`script[src*="googletagmanager.com/gtag"]`)) {
      const script = document.createElement("script");
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${gaId}`;
      document.head.appendChild(script);

      const inlineScript = document.createElement("script");
      inlineScript.textContent = `
        window.dataLayer = window.dataLayer || [];
        function gtag(){dataLayer.push(arguments);}
        gtag('js', new Date());
        gtag('config', '${gaId}');
      `;
      document.head.appendChild(inlineScript);
    }

    if (gtmId && !document.querySelector(`script[src*="googletagmanager.com/gtm"]`)) {
      const script = document.createElement("script");
      script.textContent = `
        (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
        new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
        j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
        'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
        })(window,document,'script','dataLayer','${gtmId}');
      `;
      document.head.insertBefore(script, document.head.firstChild);
    }
  }, [settings]);

  return null;
}