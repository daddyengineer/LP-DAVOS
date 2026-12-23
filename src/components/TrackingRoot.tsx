import { ConsentBanner } from "@/components/ConsentBanner";

function envValue(value: string | undefined) {
  return value?.trim() ?? "";
}

export function TrackingRoot() {
  return (
    <ConsentBanner
      umamiWebsiteId={envValue(process.env.NEXT_PUBLIC_UMAMI_WEBSITE_ID)}
      umamiScriptUrl={envValue(process.env.NEXT_PUBLIC_UMAMI_SCRIPT_URL)}
      adsId={envValue(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID)}
      adsConversionLabel={envValue(process.env.NEXT_PUBLIC_GOOGLE_ADS_CONVERSION_LABEL)}
      adsWhatsappConversionLabel={envValue(
        process.env.NEXT_PUBLIC_GOOGLE_ADS_WHATSAPP_CONVERSION_LABEL,
      )}
    />
  );
}
