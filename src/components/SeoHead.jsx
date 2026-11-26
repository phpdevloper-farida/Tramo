import React, { useEffect } from 'react';

export default function SeoHead({ title, description, keywords }) {
  useEffect(() => {
    const siteName = "Tramo Technolab";
    const fullTitle = title ? `${title} | ${siteName}` : `${siteName} — Financial Infrastructure & Alternate Banking Platform`;
    document.title = fullTitle;

    // Update meta description
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement('meta');
      metaDesc.name = "description";
      document.head.appendChild(metaDesc);
    }
    metaDesc.content = description || "Tramo Technolab delivers real-world banking platforms, domestic remittances (DMT), AePS, BBPS, and Credit for Bharat across 83 Lakh+ customers.";

    // Update OpenGraph title
    let ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.content = fullTitle;

    // Update OpenGraph description
    let ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.content = metaDesc.content;
  }, [title, description, keywords]);

  return null;
}
