import { useEffect } from "react";
import { useQuery } from "@tanstack/react-query";

interface SeoHeadProps {
  page: string;
}

export function SeoHead({ page }: SeoHeadProps) {
  const { data: seo } = useQuery({
    queryKey: ["/api/page-seo", page],
    queryFn: () => fetch(`/api/page-seo/${page}`).then(r => r.json()),
  });

  useEffect(() => {
    if (!seo || !seo.page) return;

    if (seo.metaTitle) {
      document.title = seo.metaTitle;
    }

    const setMeta = (name: string, content: string, attr = "name") => {
      if (!content) return;
      let el = document.querySelector(`meta[${attr}="${name}"]`) as HTMLMetaElement;
      if (!el) {
        el = document.createElement("meta");
        el.setAttribute(attr, name);
        document.head.appendChild(el);
      }
      el.setAttribute("content", content);
    };

    if (seo.metaDescription) setMeta("description", seo.metaDescription);
    if (seo.metaKeywords) setMeta("keywords", seo.metaKeywords);
    if (seo.ogTitle) setMeta("og:title", seo.ogTitle, "property");
    if (seo.ogDescription) setMeta("og:description", seo.ogDescription, "property");
    if (seo.ogImage) setMeta("og:image", seo.ogImage, "property");
    if (seo.ogTitle) setMeta("twitter:title", seo.ogTitle, "name");
    if (seo.ogDescription) setMeta("twitter:description", seo.ogDescription, "name");

    if (seo.canonicalUrl) {
      let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement;
      if (!link) {
        link = document.createElement("link");
        link.setAttribute("rel", "canonical");
        document.head.appendChild(link);
      }
      link.setAttribute("href", seo.canonicalUrl);
    }

    return () => {
      document.title = "MYBD";
    };
  }, [seo]);

  return null;
}