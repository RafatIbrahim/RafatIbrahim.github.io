import React from 'react';

export default function ProjectSymbol({ id }: { id: string }) {
  if (id === 'smart-reorder' || id === 'shopware-production') {
    return (
      <div className="project-symbol shopware-symbol" aria-hidden="true">
        {id === 'smart-reorder' && <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
          <g className="reorder-arrows">
            <path d="M10 44A40 40 0 0 1 85 31m-1-15 2 16-16-2M90 56A40 40 0 0 1 15 69m1 15-2-16 16 2" />
          </g>
          <path d="m50 28 20 11v22L50 72 30 61V39z" fill="currentColor" fillOpacity=".08" />
          <path d="m30 39 20 11 20-11M50 50v22M40 34l20 11" strokeWidth="3" />
        </svg>}
        <img className="shopware-white" src="/projects/shopware/shopware_full-logo_horizontal_white.svg" width="552" height="119" alt="" />
        <img className="shopware-blue" src="/projects/shopware/Shopware_full-logo_horizontal_Blue.svg" width="552" height="119" alt="" />
      </div>
    );
  }

  if (id === 'product-data-validation') {
    return (
      <svg className="project-symbol validation-symbol" aria-hidden="true" viewBox="0 0 300 260"
        fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
        <defs>
          <linearGradient id="data-shading">
            <stop stopColor="currentColor" stopOpacity=".22" />
            <stop offset="1" stopColor="currentColor" stopOpacity=".03" />
          </linearGradient>
        </defs>
        <path d="M36 55v130c0 20 44 34 93 34l26-1a71 71 0 0 1 67-103V55a93 33 0 0 1-186 0Z" fill="url(#data-shading)" stroke="none" />
        <ellipse cx="129" cy="55" rx="93" ry="33" fill="currentColor" fillOpacity=".12" />
        <path d="M36 55v130c0 20 44 34 93 34h13M222 55v55M36 120c0 19 43 33 93 33l20-1" />
        <path d="M64 108v4m0 61v4M86 116l16 2m-16 63 16 2" />
        <path d="M124 119h29m-29 65h15" strokeOpacity=".55" />
        <g className="validation-check">
          <circle cx="218" cy="184" r="55" fill="currentColor" fillOpacity=".1" />
          <path d="m191 184 18 18 36-39" strokeWidth="10" />
        </g>
      </svg>
    );
  }

  return null;
}
