// Shared Tailwind recipes keep the landing-page markup readable.
// Responsive overrides follow the original inclusive Figma breakpoints.
export const homeStyles = {
  "page": [
    "[--home-blue:#232e6e] [--home-red:#f7423b] [--home-red-ink:#ac2a25] [--home-yellow:#ebb727] text-[color:#000] bg-[color:#fff] pb-[77px]",
    "[&_a:focus-visible]:[outline:3px_solid_var(--home-blue)] [&_a:focus-visible]:outline-offset-[5px]",
    "[&_a_img]:shrink-0",
    "home-stack:pb-[64px]",
    "motion-reduce:[&_a]:transition-none",
  ].join(" "),
  "section": [
    "[width:calc(100%_-_124px)] max-w-[1316px] [margin-inline:auto] mt-[132px]",
    "home-tablet:[width:calc(100%_-_64px)] home-tablet:mt-[88px]",
    "home-stack:[width:calc(100%_-_40px)] home-stack:mt-[64px]",
  ].join(" "),
  "heading": [
    "text-[color:var(--home-blue)] text-[length:clamp(36px,_3.89vw,_56px)] font-bold leading-[1.1072] tracking-[-0.025em]",
  ].join(" "),
  "eyebrow": [
    "home-eyebrow",
    "text-[color:var(--home-red-ink)] text-[length:13px] font-bold leading-[20px] tracking-[0.1em] uppercase",
  ].join(" "),
  "hero": [
    "grid grid-cols-[minmax(0,_818fr)_minmax(0,_420fr)] items-center gap-[10px] max-w-[1248px] [width:calc(100%_-_192px)] pt-[64px] [margin-inline:auto]",
    "home-tablet:[width:calc(100%_-_64px)]",
    "home-stack:[width:calc(100%_-_40px)] home-stack:grid-cols-[1fr] home-stack:pt-[40px] home-stack:gap-[32px]",
  ].join(" "),
  "heroCopy": [
    "flex flex-col items-start gap-[24px]",
    "home-stack:gap-[20px]",
  ].join(" "),
  "heroTitle": [
    "w-full",
  ].join(" "),
  "heroKicker": [
    "text-[length:clamp(18px,_1.704vw,_24.536px)] leading-[31px]",
    "home-stack:text-[length:17px] home-stack:leading-[26px]",
  ].join(" "),
  "wordmark": [
    "[width:min(100%,_573px)] h-auto mt-[16px]",
    "home-stack:max-w-[440px]",
  ].join(" "),
  "heroDescription": [
    "max-w-[771px] text-[color:var(--home-red-ink)] text-[length:24px] leading-[30px]",
    "home-tablet:text-[length:20px] home-tablet:leading-[28px]",
    "home-stack:text-[length:18px] home-stack:leading-[28px]",
  ].join(" "),
  "heroMark": [
    "w-full h-auto",
    "home-stack:[width:min(64%,_280px)] home-stack:justify-self-center",
  ].join(" "),
  "heroActions": [
    "flex flex-wrap [gap:16px_38px]",
    "home-tablet:gap-[12px]",
    "home-phone:items-start home-phone:flex-col",
  ].join(" "),
  "button": [
    "inline-flex items-center justify-center gap-[10px] [padding:8px_16px] [border:2px_solid_var(--home-red)] rounded-[4px] text-[length:24px] leading-[27px] [transition:background-color_150ms_ease]",
    "home-tablet:text-[length:18px]",
    "home-stack:text-[length:16px] home-stack:gap-[8px] home-stack:[padding:8px_12px]",
  ].join(" "),
  "buttonPrimary": [
    "bg-[color:var(--home-red)] text-[color:#fff]",
    "[&:hover]:bg-[color:#db302a] [&:hover]:[border-color:#db302a]",
  ].join(" "),
  "buttonSecondary": [
    "text-[color:var(--home-red)]",
    "[&:hover]:bg-[color:#fee6e6]",
  ].join(" "),
  "about": [
    "max-w-[1274px] grid grid-cols-[minmax(0,_572fr)_minmax(0,_654fr)] gap-[48px] [align-items:start]",
    "[&_h2]:mb-[12px]",
    "home-tablet:gap-[32px] home-tablet:items-center",
    "home-stack:grid-cols-[1fr] home-stack:gap-[28px]",
  ].join(" "),
  "aboutLabel": [
    "flex items-center gap-[10px] mb-[12px]",
  ].join(" "),
  "aboutText": [
    "text-[length:18px] leading-[30px]",
    "[&_p_+_p]:mt-[30px]",
    "home-stack:text-[length:16px] home-stack:leading-[28px]",
    "home-stack:[&_p_+_p]:mt-[20px]",
  ].join(" "),
  "aboutImage": [
    "relative aspect-[654_/_410] overflow-hidden rounded-[12px]",
  ].join(" "),
  "cover": [
    "object-cover",
  ].join(" "),
  "vision": [
    "relative isolate overflow-hidden mt-[132px] min-h-[320px] grid place-items-center [padding:60px_24px] bg-[color:var(--home-blue)] text-[color:#fff]",
    "[&_.home-eyebrow]:text-[color:var(--home-yellow)]",
    "[&_h2]:text-[color:#fff]",
    "home-tablet:mt-[88px]",
    "home-stack:mt-[64px] home-stack:[padding:56px_24px]",
  ].join(" "),
  "visionCopy": [
    "relative z-[1] max-w-[816px] text-center",
  ].join(" "),
  "visionText": [
    "mt-[12px] text-[length:20px] font-semibold leading-[28px]",
    "home-stack:text-[length:17px] home-stack:leading-[28px]",
  ].join(" "),
  "visionLogo": [
    "absolute w-[420px] h-[423px] max-w-none pointer-events-none",
  ].join(" "),
  "visionLogoLeft": [
    "[left:calc(50%_-_930px)] top-[-274px] w-[420px] h-[488px] [transform:rotate(56.33deg)_skewX(8.38deg)]",
    "home-stack:left-[-140px] home-stack:top-[-135px] home-stack:w-[210px] home-stack:h-[244px]",
  ].join(" "),
  "visionLogoRight": [
    "[left:calc(50%_+_515px)] top-[128px] [transform:rotate(-135.71deg)]",
    "home-stack:left-[auto] home-stack:right-[-140px] home-stack:top-[auto] home-stack:bottom-[-85px] home-stack:w-[210px] home-stack:h-[211px]",
  ].join(" "),
  "missions": [
    "grid grid-cols-[repeat(3,_minmax(0,_1fr))] [gap:56px_34px]",
    "home-tablet:[gap:28px_20px]",
    "home-stack:grid-cols-[repeat(2,_minmax(0,_1fr))] home-stack:gap-[20px]",
    "home-phone:grid-cols-[1fr]",
  ].join(" "),
  "missionIntro": [
    "flex flex-col items-center justify-center min-h-[320px] text-center",
    "home-stack:[grid-column:1_/_-1] home-stack:min-h-[auto] home-stack:pb-[12px]",
  ].join(" "),
  "missionCard": [
    "grid grid-cols-[max-content_minmax(0,_1fr)] content-center [align-items:start] gap-[24px] min-h-[320px] [padding:40px_28px] rounded-[8px]",
    "home-tablet:gap-[16px] home-tablet:[padding:36px_22px]",
    "home-stack:min-h-[0] home-stack:[padding:28px_20px] home-stack:gap-[12px]",
    "home-phone:[padding:32px_24px]",
  ].join(" "),
  "missionRed": [
    "bg-[color:#fee6e6] [--mission-ink:#ac2a25] [--mission-number:#f7423b]",
  ].join(" "),
  "missionYellow": [
    "bg-[color:#fcf3dc] [--mission-ink:#6f530d] [--mission-number:#ebb727]",
  ].join(" "),
  "missionBlue": [
    "bg-[color:#eff0f4] [--mission-ink:#232e6e] [--mission-number:#232e6e]",
  ].join(" "),
  "missionNumber": [
    "text-[color:var(--mission-number)] text-[length:40px] font-bold leading-[48px] tracking-[-0.02em]",
    "home-stack:text-[length:28px] home-stack:leading-[34px]",
  ].join(" "),
  "missionTitle": [
    "text-[color:var(--mission-ink)] text-[length:clamp(26px,_2.778vw,_40px)] font-bold leading-[1.2] tracking-[-0.02em]",
    "home-stack:text-[length:26px] home-stack:leading-[34px]",
  ].join(" "),
  "missionText": [
    "mt-[12px] text-[length:18px] leading-[30px]",
    "home-tablet:text-[length:16px] home-tablet:leading-[26px]",
  ].join(" "),
  "eventsHeader": [
    "flex items-end justify-between gap-[24px] [margin:0_0_32px_38px]",
    "home-stack:ml-[0] home-stack:gap-[16px]",
  ].join(" "),
  "moreLink": [
    "inline-flex items-center gap-[8px] text-[color:var(--home-blue)] text-[length:16px] leading-[26px] whitespace-nowrap",
    "[&:hover]:underline",
    "home-stack:whitespace-normal home-stack:text-[length:14px]",
  ].join(" "),
  "moreArrow": [
    "[transform:rotate(180deg)_scaleY(-1)]",
  ].join(" "),
  "eventGrid": [
    "grid gap-[32px]",
    "home-stack:gap-[20px]",
  ].join(" "),
  "eventRow": [
    "grid grid-cols-[minmax(0,_755fr)_minmax(0,_514fr)] gap-[47px]",
    "[&+_&]:grid-cols-[minmax(0,_529fr)_minmax(0,_755fr)] [&+_&]:gap-[32px]",
    "[&+_&_figure]:[height:clamp(260px,_27.014vw,_389px)]",
    "[&+_&_figcaption]:left-[auto] [&+_&_figcaption]:right-[15px] [&+_&_figcaption]:bottom-[13px]",
    "home-stack:grid-cols-[1fr] home-stack:gap-[20px]",
    "home-stack:[&+_&]:grid-cols-[1fr] home-stack:[&+_&]:gap-[20px]",
    "home-stack:[&+_&_figure]:h-auto home-stack:[&+_&_figure]:aspect-[1.6]",
  ].join(" "),
  "eventPhoto": [
    "relative overflow-hidden rounded-[8px] min-w-0 [height:clamp(280px,_29.03vw,_418px)]",
    "home-stack:h-auto home-stack:aspect-[1.6]",
  ].join(" "),
  "eventAgusnus": [
    "absolute left-[0] top-[0.12%] w-full h-[129.36%] max-w-none",
  ].join(" "),
  "eventBonding": [
    "absolute left-[0] top-[-31.11%] w-[112.7%] h-[145.79%] max-w-none",
  ].join(" "),
  "eventCaption": [
    "absolute bottom-[18px] left-[17px] flex items-center gap-[10px] [max-width:calc(100%_-_34px)] [padding:2px_8px] bg-[color:#f5f5f5] text-[length:13px] font-bold leading-[20px] tracking-[0.1em] uppercase",
    "home-stack:text-[length:11px] home-stack:gap-[7px] home-stack:tracking-[0.06em]",
  ].join(" "),
  "organisations": [
    "max-w-[1258px]",
  ].join(" "),
  "organisationHeader": [
    "text-center mb-[45px]",
    "home-stack:mb-[28px]",
  ].join(" "),
  "organisationGrid": [
    "grid grid-cols-[repeat(3,_minmax(0,_1fr))] gap-[59px]",
    "home-tablet:gap-[28px]",
    "home-stack:grid-cols-[1fr] home-stack:gap-[36px] home-stack:max-w-[420px] home-stack:[margin-inline:auto]",
  ].join(" "),
  "organisationImage": [
    "relative aspect-[380_/_423] overflow-hidden rounded-[8px]",
  ].join(" "),
  "organisationName": [
    "mt-[16px] text-[color:var(--home-blue)] text-center text-[length:24px] font-semibold leading-[32px]",
    "home-tablet:text-[length:20px]",
  ].join(" "),
  "organisationDescription": [
    "text-[color:var(--home-red-ink)] text-center text-[length:20px] font-semibold leading-[28px]",
    "home-tablet:text-[length:17px]",
  ].join(" "),
} as const;
