"use client";

import Script from "next/script";

export function GhlFormEmbed({
  formId,
  formName,
  height = 1400,
  mobileHeight = 1700,
}: {
  formId: string;
  formName: string;
  height?: number;
  mobileHeight?: number;
}) {
  return (
    <div className="lc-form-wrap w-full overflow-visible">
      <iframe
        src={`https://api.leadconnectorhq.com/widget/form/${formId}`}
        id={`inline-${formId}`}
        className="lc-form-frame block w-full rounded-[3px] border-0"
        style={{ height }}
        data-layout="{'id':'INLINE'}"
        data-trigger-type="alwaysShow"
        data-trigger-value=""
        data-activation-type="alwaysActivated"
        data-activation-value=""
        data-deactivation-type="neverDeactivate"
        data-deactivation-value=""
        data-form-name={formName}
        data-height={height}
        data-layout-iframe-id={`inline-${formId}`}
        data-form-id={formId}
        title={formName}
        scrolling="no"
      />
      <style jsx>{`
        @media (max-width: 767px) {
          .lc-form-frame {
            height: ${mobileHeight}px;
          }
        }
      `}</style>
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </div>
  );
}
