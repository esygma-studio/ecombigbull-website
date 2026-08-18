/* @ds-bundle: {"format":4,"namespace":"EcomBigBullDesignSystem_b5ea59","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Input","sourcePath":"components/core/Input.jsx"},{"name":"SectionLabel","sourcePath":"components/core/SectionLabel.jsx"},{"name":"Footer","sourcePath":"components/layout/Footer.jsx"},{"name":"Navbar","sourcePath":"components/layout/Navbar.jsx"},{"name":"FeatureItem","sourcePath":"components/marketing/FeatureItem.jsx"},{"name":"PlatformStrip","sourcePath":"components/marketing/PlatformStrip.jsx"},{"name":"ProcessStep","sourcePath":"components/marketing/ProcessStep.jsx"},{"name":"ServiceCard","sourcePath":"components/marketing/ServiceCard.jsx"},{"name":"StatCard","sourcePath":"components/marketing/StatCard.jsx"},{"name":"TestimonialCard","sourcePath":"components/marketing/TestimonialCard.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"56f47b8125f2","components/core/Button.jsx":"3e6b986becca","components/core/Card.jsx":"dfd94b498d2b","components/core/Input.jsx":"9c77878c6e35","components/core/SectionLabel.jsx":"64264b1260b6","components/layout/Footer.jsx":"529945de02b6","components/layout/Navbar.jsx":"501a3bf1ec89","components/marketing/FeatureItem.jsx":"f43b168ff3d5","components/marketing/PlatformStrip.jsx":"e493eb783295","components/marketing/ProcessStep.jsx":"e86882351231","components/marketing/ServiceCard.jsx":"7e3a5fc43a77","components/marketing/StatCard.jsx":"3de60f2d3a57","components/marketing/TestimonialCard.jsx":"87c82a95bcf7","ui_kits/website/ContactModal.jsx":"b2d0763e9443","ui_kits/website/Hero.jsx":"13f0b5d866c2","ui_kits/website/Pages.jsx":"edb705f99790","ui_kits/website/Sections.jsx":"ffa239c41a13"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.EcomBigBullDesignSystem_b5ea59 = window.EcomBigBullDesignSystem_b5ea59 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * EcomBigBull Badge — the pill "eyebrow" chip, e.g. "eCOMMERCE GROWTH PARTNER".
 * tone: "brand" | "solid" | "neutral" | "success"
 */
function Badge({
  children,
  tone = "brand",
  dot = false,
  style = {},
  ...rest
}) {
  const tones = {
    brand: {
      background: "var(--brand-soft)",
      color: "var(--blue-300)",
      border: "1px solid var(--border-brand)"
    },
    solid: {
      background: "var(--grad-brand)",
      color: "var(--text-on-brand)",
      border: "1px solid transparent"
    },
    neutral: {
      background: "rgba(255,255,255,0.06)",
      color: "var(--text-secondary)",
      border: "1px solid var(--border)"
    },
    success: {
      background: "rgba(34,197,94,0.12)",
      color: "#4ADE80",
      border: "1px solid rgba(34,197,94,0.4)"
    }
  };
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-bold)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      padding: "7px 14px",
      borderRadius: "var(--radius-pill)",
      lineHeight: 1,
      ...tones[tone],
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 7,
      height: 7,
      borderRadius: "50%",
      background: "currentColor",
      display: "inline-block"
    }
  }), children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * EcomBigBull Button — electric-blue pill CTA.
 * variant: "primary" | "secondary" | "ghost"
 * size: "sm" | "md" | "lg"
 */
function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  onClick,
  type = "button",
  style = {},
  ...rest
}) {
  const sizes = {
    sm: {
      fontSize: 13,
      padding: "9px 16px",
      gap: 7
    },
    md: {
      fontSize: 15,
      padding: "13px 24px",
      gap: 9
    },
    lg: {
      fontSize: 16,
      padding: "16px 30px",
      gap: 10
    }
  };
  const variants = {
    primary: {
      background: "var(--grad-brand)",
      color: "var(--text-on-brand)",
      border: "1px solid transparent",
      boxShadow: "var(--glow-brand-sm)"
    },
    secondary: {
      background: "transparent",
      color: "var(--text-primary)",
      border: "1px solid var(--border-strong)",
      boxShadow: "none"
    },
    ghost: {
      background: "transparent",
      color: "var(--text-accent)",
      border: "1px solid transparent",
      boxShadow: "none"
    }
  };
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  const v = variants[variant];
  const hoverStyle = !disabled && hover ? variant === "primary" ? {
    boxShadow: "var(--glow-brand-md)",
    filter: "brightness(1.05)"
  } : variant === "secondary" ? {
    borderColor: "var(--border-brand)",
    background: "var(--brand-soft)"
  } : {
    color: "var(--blue-300)"
  } : {};
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    onClick: onClick,
    disabled: disabled,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      gap: sizes[size].gap,
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-bold)",
      fontSize: sizes[size].fontSize,
      lineHeight: 1,
      padding: sizes[size].padding,
      borderRadius: "var(--radius-pill)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.5 : 1,
      width: fullWidth ? "100%" : "auto",
      whiteSpace: "nowrap",
      transform: press && !disabled ? "scale(0.98)" : "scale(1)",
      transition: "transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), background var(--dur-base) var(--ease-out), filter var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)",
      ...v,
      ...hoverStyle,
      ...style
    }
  }, rest), iconLeft, children, iconRight);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Card — the base dark navy surface used across the site. Faint top sheen,
 * hairline border, soft shadow; optionally lifts + glows blue on hover.
 * padding: "sm" | "md" | "lg"
 */
function Card({
  children,
  padding = "md",
  interactive = false,
  glow = false,
  style = {},
  ...rest
}) {
  const pads = {
    sm: 18,
    md: 24,
    lg: 32
  };
  const [hover, setHover] = React.useState(false);
  const lifted = interactive && hover;
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => interactive && setHover(true),
    onMouseLeave: () => interactive && setHover(false),
    style: {
      position: "relative",
      background: "var(--surface-card)",
      backgroundImage: "var(--grad-card)",
      border: `1px solid ${lifted ? "var(--border-brand)" : "var(--border)"}`,
      borderRadius: "var(--radius-lg)",
      padding: pads[padding],
      boxShadow: glow ? "var(--glow-brand-sm)" : lifted ? "var(--shadow-lg), var(--glow-brand-sm)" : "var(--shadow-md)",
      transform: lifted ? "translateY(-4px)" : "translateY(0)",
      transition: "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)",
      cursor: interactive ? "pointer" : "default",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Input — dark text field for lead-capture forms.
 * Supports optional leading icon and label.
 */
function Input({
  label,
  icon = null,
  error = "",
  style = {},
  wrapStyle = {},
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 8,
      fontFamily: "var(--font-body)",
      ...wrapStyle
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-sm)",
      fontWeight: "var(--fw-semibold)",
      color: "var(--text-secondary)"
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 10,
      background: "rgba(255,255,255,0.04)",
      border: `1px solid ${error ? "var(--danger)" : focus ? "var(--border-brand)" : "var(--border-strong)"}`,
      borderRadius: "var(--radius-md)",
      padding: "0 14px",
      boxShadow: focus ? "var(--ring-focus)" : "none",
      transition: "border-color var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)"
    }
  }, icon && /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--text-muted)",
      display: "inline-flex"
    }
  }, icon), /*#__PURE__*/React.createElement("input", _extends({
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      background: "transparent",
      border: "none",
      outline: "none",
      color: "var(--text-primary)",
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-body)",
      padding: "13px 0",
      ...style
    }
  }, rest))), error && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-xs)",
      color: "var(--danger)"
    }
  }, error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Input.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionLabel.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * SectionLabel — the small blue uppercase eyebrow above section titles,
 * e.g. "OUR SERVICES", "WHY CHOOSE ECOMBIGBULL".
 * align: "center" | "left"
 */
function SectionLabel({
  children,
  align = "center",
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-extrabold)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      color: "var(--text-accent)",
      textAlign: align,
      lineHeight: 1.2,
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { SectionLabel });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionLabel.jsx", error: String((e && e.message) || e) }); }

// components/layout/Footer.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DEFAULT_COLUMNS = [{
  title: "Company",
  links: ["About Us", "Case Studies", "Blog", "Careers"]
}, {
  title: "Services",
  links: ["Amazon Management", "eBay Management", "Walmart Management", "Shopify Growth", "TikTok Shop Management"]
}, {
  title: "Platforms",
  links: ["Amazon", "eBay", "Walmart", "TikTok Shop", "Shopify"]
}, {
  title: "Resources",
  links: ["Blog", "Guides", "Tools", "FAQs"]
}];

/**
 * Footer — brand block (logo + tagline + socials), link columns, contact info,
 * and a legal bar. Dark navy.
 */
function Footer({
  logoSrc = "",
  tagline = "We Build, We Manage, You Grow.",
  columns = DEFAULT_COLUMNS,
  contact = {
    email: "hello@ecombigbull.com",
    phone: "+1 (800) 123-4567",
    hours: "Mon–Fri: 9AM–6PM EST",
    location: "Dubai, UAE"
  },
  socials = ["Facebook", "LinkedIn", "YouTube", "Instagram"],
  copyright = "© 2026 EcomBigBull. All Rights Reserved.",
  style = {},
  ...rest
}) {
  const colStyle = {
    display: "flex",
    flexDirection: "column",
    gap: 10
  };
  const headStyle = {
    fontSize: "var(--fs-sm)",
    fontWeight: "var(--fw-bold)",
    color: "var(--text-primary)",
    marginBottom: 6,
    letterSpacing: "0.02em"
  };
  const linkStyle = {
    fontSize: "var(--fs-sm)",
    color: "var(--text-muted)",
    textDecoration: "none"
  };
  return /*#__PURE__*/React.createElement("footer", _extends({
    style: {
      background: "var(--navy-900)",
      borderTop: "1px solid var(--border)",
      fontFamily: "var(--font-body)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "56px var(--container-pad) 28px",
      display: "grid",
      gridTemplateColumns: "1.6fr repeat(4, 1fr) 1.4fr",
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 16
    }
  }, logoSrc ? /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: "EcomBigBull",
    style: {
      height: 40,
      alignSelf: "flex-start"
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-extrabold)",
      fontSize: 22,
      color: "var(--text-primary)",
      letterSpacing: "var(--ls-tight)"
    }
  }, "ECOM", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--brand)"
    }
  }, "BIGBULL")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-sm)",
      color: "var(--text-muted)",
      maxWidth: 240,
      lineHeight: "var(--lh-normal)"
    }
  }, tagline), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 10
    }
  }, socials.map((s, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    title: s,
    onClick: e => e.preventDefault(),
    style: {
      width: 34,
      height: 34,
      borderRadius: "50%",
      border: "1px solid var(--border-strong)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--text-secondary)",
      fontSize: 12,
      textDecoration: "none"
    }
  }, s.charAt(0))))), columns.map((col, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: colStyle
  }, /*#__PURE__*/React.createElement("span", {
    style: headStyle
  }, col.title), col.links.map((l, j) => /*#__PURE__*/React.createElement("a", {
    key: j,
    href: "#",
    onClick: e => e.preventDefault(),
    style: linkStyle
  }, l)))), /*#__PURE__*/React.createElement("div", {
    style: colStyle
  }, /*#__PURE__*/React.createElement("span", {
    style: headStyle
  }, "Contact Us"), /*#__PURE__*/React.createElement("span", {
    style: linkStyle
  }, contact.email), /*#__PURE__*/React.createElement("span", {
    style: linkStyle
  }, contact.phone), /*#__PURE__*/React.createElement("span", {
    style: linkStyle
  }, contact.hours), /*#__PURE__*/React.createElement("span", {
    style: linkStyle
  }, contact.location))), /*#__PURE__*/React.createElement("div", {
    style: {
      borderTop: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "18px var(--container-pad)",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      flexWrap: "wrap",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-xs)",
      color: "var(--text-tertiary)"
    }
  }, copyright), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 20
    }
  }, /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontSize: "var(--fs-xs)",
      color: "var(--text-tertiary)",
      textDecoration: "none"
    }
  }, "Privacy Policy"), /*#__PURE__*/React.createElement("a", {
    href: "#",
    onClick: e => e.preventDefault(),
    style: {
      fontSize: "var(--fs-xs)",
      color: "var(--text-tertiary)",
      textDecoration: "none"
    }
  }, "Terms & Conditions")))));
}
Object.assign(__ds_scope, { Footer });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Footer.jsx", error: String((e && e.message) || e) }); }

// components/layout/Navbar.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * Navbar — the top navigation bar: logo, nav links, and a primary CTA.
 * Becomes a glass bar (blur) when `scrolled`.
 */
function Navbar({
  logoSrc = "",
  brand = "EcomBigBull",
  links = ["Home", "Services", "Platforms", "Results", "About Us", "Resources"],
  activeIndex = 0,
  ctaLabel = "Book a Free Call",
  onCta,
  onSelect,
  scrolled = false,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("nav", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24,
      padding: "16px 32px",
      background: scrolled ? "var(--surface-glass)" : "transparent",
      backdropFilter: scrolled ? "var(--blur-glass)" : "none",
      WebkitBackdropFilter: scrolled ? "var(--blur-glass)" : "none",
      borderBottom: `1px solid ${scrolled ? "var(--border)" : "transparent"}`,
      fontFamily: "var(--font-body)",
      transition: "background var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      flexShrink: 0
    }
  }, logoSrc ? /*#__PURE__*/React.createElement("img", {
    src: logoSrc,
    alt: brand,
    style: {
      height: 34
    }
  }) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-extrabold)",
      fontSize: 20,
      color: "var(--text-primary)",
      letterSpacing: "var(--ls-tight)"
    }
  }, "ECOM", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--brand)"
    }
  }, "BIGBULL"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 28
    }
  }, links.map((l, i) => /*#__PURE__*/React.createElement("a", {
    key: i,
    href: "#",
    onClick: e => {
      e.preventDefault();
      onSelect && onSelect(i, l);
    },
    style: {
      fontSize: "var(--fs-sm)",
      fontWeight: i === activeIndex ? "var(--fw-bold)" : "var(--fw-medium)",
      color: i === activeIndex ? "var(--text-primary)" : "var(--text-secondary)",
      textDecoration: "none",
      position: "relative",
      paddingBottom: 4,
      transition: "color var(--dur-base) var(--ease-out)",
      borderBottom: i === activeIndex ? "2px solid var(--brand)" : "2px solid transparent"
    }
  }, l))), /*#__PURE__*/React.createElement("button", {
    onClick: onCta,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontFamily: "var(--font-body)",
      fontWeight: "var(--fw-bold)",
      fontSize: "var(--fs-sm)",
      color: "var(--text-on-brand)",
      background: "var(--grad-brand)",
      border: "none",
      borderRadius: "var(--radius-pill)",
      padding: "11px 22px",
      cursor: "pointer",
      boxShadow: "var(--glow-brand-sm)",
      flexShrink: 0
    }
  }, ctaLabel));
}
Object.assign(__ds_scope, { Navbar });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/layout/Navbar.jsx", error: String((e && e.message) || e) }); }

// components/marketing/FeatureItem.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * FeatureItem — icon + title + short description, laid out inline (no card).
 * Used in the "Why Choose EcomBigBull" row.
 * layout: "row" (icon left) | "stack" (icon top)
 */
function FeatureItem({
  icon = null,
  title,
  description,
  layout = "stack",
  style = {},
  ...rest
}) {
  const isRow = layout === "row";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: isRow ? "row" : "column",
      alignItems: isRow ? "flex-start" : "center",
      textAlign: isRow ? "left" : "center",
      gap: 12,
      fontFamily: "var(--font-body)",
      ...style
    }
  }, rest), icon != null && /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      width: 48,
      height: 48,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "var(--radius-md)",
      background: "var(--brand-soft)",
      color: "var(--blue-400)"
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 5
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-body)",
      fontWeight: "var(--fw-bold)",
      color: "var(--text-primary)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-sm)",
      lineHeight: "var(--lh-normal)",
      color: "var(--text-muted)"
    }
  }, description)));
}
Object.assign(__ds_scope, { FeatureItem });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/FeatureItem.jsx", error: String((e && e.message) || e) }); }

// components/marketing/PlatformStrip.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
const DEFAULT_PLATFORMS = [{
  slug: "amazon",
  name: "Amazon",
  color: "FF9900"
}, {
  slug: "ebay",
  name: "eBay",
  color: "E53238"
}, {
  slug: "walmart",
  name: "Walmart",
  color: "0071DC"
}, {
  slug: "tiktok",
  name: "TikTok Shop",
  color: "111111"
}, {
  slug: "shopify",
  name: "Shopify",
  color: "95BF47"
}];

/**
 * PlatformStrip — the floating white "Platforms We Manage" band showing the
 * marketplace logos. Logos are local brand SVGs in `assets/platforms/`.
 * logoBase: path to that folder, relative to the consuming page.
 * theme: "light" (white band, brand glyphs) | "dark" (mono on navy)
 */
function PlatformStrip({
  platforms = DEFAULT_PLATFORMS,
  label = "Platforms We Manage",
  theme = "light",
  logoBase = "assets/platforms",
  style = {},
  ...rest
}) {
  const light = theme === "light";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      background: light ? "var(--white)" : "var(--surface-card)",
      border: light ? "none" : "1px solid var(--border)",
      borderRadius: "var(--radius-xl)",
      boxShadow: light ? "var(--shadow-float)" : "var(--shadow-md)",
      padding: "24px 32px 28px",
      fontFamily: "var(--font-body)",
      ...style
    }
  }, rest), label && /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      fontSize: "var(--fs-label)",
      fontWeight: "var(--fw-extrabold)",
      letterSpacing: "var(--ls-label)",
      textTransform: "uppercase",
      color: "var(--brand)",
      marginBottom: 18
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-around",
      flexWrap: "wrap",
      gap: 28
    }
  }, platforms.map((p, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    title: p.name,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `${logoBase}/${p.slug}.svg`,
    alt: p.name,
    style: {
      height: 28,
      width: 28,
      objectFit: "contain",
      filter: light ? "none" : "brightness(0) invert(1)",
      opacity: light ? 1 : 0.75,
      transition: "opacity var(--dur-base) var(--ease-out)"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: "var(--fw-bold)",
      fontSize: 15,
      color: light ? "var(--navy-900)" : "rgba(255,255,255,.85)"
    }
  }, p.name)))));
}
Object.assign(__ds_scope, { PlatformStrip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/PlatformStrip.jsx", error: String((e && e.message) || e) }); }

// components/marketing/ProcessStep.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ProcessStep — a numbered step in the "How We Work" flow:
 * circular blue-outline number chip + title + description.
 */
function ProcessStep({
  number,
  icon = null,
  title,
  description,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      textAlign: "center",
      gap: 12,
      fontFamily: "var(--font-body)",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 64,
      height: 64,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "50%",
      background: "var(--brand-soft)",
      border: "1px solid var(--border-brand)",
      color: "var(--blue-300)",
      boxShadow: "var(--glow-brand-sm)"
    }
  }, icon != null ? icon : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 22,
      fontWeight: "var(--fw-extrabold)"
    }
  }, number)), icon != null && number != null && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: -6,
      right: -6,
      minWidth: 24,
      height: 24,
      padding: "0 6px",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "var(--radius-pill)",
      background: "var(--grad-brand)",
      color: "var(--white)",
      fontSize: 12,
      fontWeight: "var(--fw-bold)",
      boxSizing: "border-box"
    }
  }, number)), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-h4)",
      fontWeight: "var(--fw-bold)",
      color: "var(--text-primary)",
      letterSpacing: "var(--ls-tight)"
    }
  }, title), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-sm)",
      lineHeight: "var(--lh-normal)",
      color: "var(--text-muted)",
      maxWidth: 200
    }
  }, description));
}
Object.assign(__ds_scope, { ProcessStep });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/ProcessStep.jsx", error: String((e && e.message) || e) }); }

// components/marketing/ServiceCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * ServiceCard — icon chip + title + description + "Learn More →" link.
 * The core building block of the "End-to-End eCommerce Solutions" grid.
 */
function ServiceCard({
  icon = null,
  title,
  description,
  linkLabel = "Learn More",
  onClick,
  style = {},
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    onClick: onClick,
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 12,
      background: "var(--surface-card)",
      backgroundImage: "var(--grad-card)",
      border: `1px solid ${hover ? "var(--border-brand)" : "var(--border)"}`,
      borderRadius: "var(--radius-lg)",
      padding: 22,
      boxShadow: hover ? "var(--shadow-lg), var(--glow-brand-sm)" : "var(--shadow-md)",
      transform: hover ? "translateY(-4px)" : "translateY(0)",
      transition: "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out), border-color var(--dur-base) var(--ease-out)",
      cursor: onClick ? "pointer" : "default",
      fontFamily: "var(--font-body)",
      height: "100%",
      boxSizing: "border-box"
    }
  }, rest), icon != null && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "var(--radius-md)",
      background: "var(--brand-soft)",
      color: "var(--blue-400)"
    }
  }, icon), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-h4)",
      fontWeight: "var(--fw-bold)",
      color: "var(--text-primary)",
      letterSpacing: "var(--ls-tight)"
    }
  }, title), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-sm)",
      lineHeight: "var(--lh-normal)",
      color: "var(--text-muted)",
      flex: 1
    }
  }, description), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 6,
      fontSize: "var(--fs-sm)",
      fontWeight: "var(--fw-bold)",
      color: "var(--text-accent)"
    }
  }, linkLabel, /*#__PURE__*/React.createElement("span", {
    style: {
      transform: hover ? "translateX(4px)" : "translateX(0)",
      transition: "transform var(--dur-base) var(--ease-out)"
    }
  }, "\u2192")));
}
Object.assign(__ds_scope, { ServiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/ServiceCard.jsx", error: String((e && e.message) || e) }); }

// components/marketing/StatCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * StatCard — a KPI tile: icon chip + big number + label.
 * ("250+ / Stores Managed", "$100M+ / Revenue Generated")
 */
function StatCard({
  icon = null,
  value,
  label,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: 16,
      background: "var(--surface-card)",
      backgroundImage: "var(--grad-card)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: "20px 22px",
      boxShadow: "var(--shadow-md)",
      fontFamily: "var(--font-body)",
      ...style
    }
  }, rest), icon != null && /*#__PURE__*/React.createElement("span", {
    style: {
      flexShrink: 0,
      width: 46,
      height: 46,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "var(--radius-md)",
      background: "var(--brand-soft)",
      color: "var(--blue-400)"
    }
  }, icon), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-stat)",
      fontWeight: "var(--fw-extrabold)",
      color: "var(--text-primary)",
      letterSpacing: "var(--ls-tight)",
      lineHeight: 1
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-sm)",
      color: "var(--text-muted)",
      fontWeight: "var(--fw-medium)"
    }
  }, label)));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/marketing/TestimonialCard.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * TestimonialCard — quote + star rating + avatar/name/location.
 * rating: 0..5
 */
function TestimonialCard({
  quote,
  rating = 5,
  name,
  location,
  avatar = null,
  style = {},
  ...rest
}) {
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18,
      background: "var(--surface-card)",
      backgroundImage: "var(--grad-card)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: 26,
      boxShadow: "var(--shadow-md)",
      fontFamily: "var(--font-body)",
      height: "100%",
      boxSizing: "border-box",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    "aria-hidden": true,
    style: {
      fontFamily: "var(--font-display)",
      fontSize: 44,
      lineHeight: 0.6,
      color: "var(--blue-500)",
      opacity: 0.6,
      height: 22
    }
  }, "\u201C"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-body)",
      lineHeight: "var(--lh-relaxed)",
      color: "var(--text-secondary)",
      flex: 1
    }
  }, quote), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12
    }
  }, avatar != null ? /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      overflow: "hidden",
      flexShrink: 0,
      border: "1px solid var(--border-strong)"
    }
  }, typeof avatar === "string" ? /*#__PURE__*/React.createElement("img", {
    src: avatar,
    alt: name,
    style: {
      width: "100%",
      height: "100%",
      objectFit: "cover"
    }
  }) : avatar) : /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      borderRadius: "50%",
      flexShrink: 0,
      background: "var(--grad-brand)",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      color: "var(--white)",
      fontWeight: "var(--fw-bold)"
    }
  }, typeof name === "string" ? name.charAt(0) : "?"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-sm)",
      fontWeight: "var(--fw-bold)",
      color: "var(--text-primary)"
    }
  }, name), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--fs-xs)",
      color: "var(--text-muted)"
    }
  }, location))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 2,
      color: "var(--gold)",
      fontSize: 15
    }
  }, Array.from({
    length: 5
  }).map((_, i) => /*#__PURE__*/React.createElement("span", {
    key: i,
    style: {
      opacity: i < rating ? 1 : 0.25
    }
  }, "\u2605")))));
}
Object.assign(__ds_scope, { TestimonialCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/marketing/TestimonialCard.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/ContactModal.jsx
try { (() => {
// EcomBigBull website — booking modal + contact section.
const {
  Input,
  Button,
  Badge
} = window.EcomBigBullDesignSystem_b5ea59;
const CI = (n, s = 18) => /*#__PURE__*/React.createElement("i", {
  "data-lucide": n,
  style: {
    width: s,
    height: s
  }
});
function BookingForm({
  onSubmit,
  compact
}) {
  const [sent, setSent] = React.useState(false);
  if (sent) {
    return /*#__PURE__*/React.createElement("div", {
      style: {
        textAlign: "center",
        padding: "24px 8px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        width: 56,
        height: 56,
        borderRadius: "50%",
        background: "var(--brand-soft)",
        color: "var(--success)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center"
      }
    }, CI("check", 26)), /*#__PURE__*/React.createElement("h3", {
      style: {
        margin: 0,
        fontFamily: "var(--font-display)",
        color: "var(--text-primary)",
        fontSize: 22
      }
    }, "You're booked!"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        color: "var(--text-muted)",
        fontSize: 14
      }
    }, "Our team will reach out within 24 hours to confirm your free strategy call."));
  }
  return /*#__PURE__*/React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      setSent(true);
      onSubmit && onSubmit();
    },
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: compact ? "1fr" : "1fr 1fr",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Full name",
    placeholder: "Jane Doe",
    icon: CI("user"),
    required: true
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Work email",
    placeholder: "you@brand.com",
    type: "email",
    icon: CI("mail"),
    required: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: compact ? "1fr" : "1fr 1fr",
      gap: 14
    }
  }, /*#__PURE__*/React.createElement(Input, {
    label: "Store URL",
    placeholder: "mystore.com",
    icon: CI("link")
  }), /*#__PURE__*/React.createElement(Input, {
    label: "Monthly revenue",
    placeholder: "$10k \u2013 $50k",
    icon: CI("dollar-sign")
  })), /*#__PURE__*/React.createElement(Button, {
    type: "submit",
    variant: "primary",
    size: "lg",
    fullWidth: true,
    iconRight: CI("arrow-right")
  }, "Book My Free Call"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      textAlign: "center",
      fontSize: 12,
      color: "var(--text-tertiary)"
    }
  }, "No long-term contract \xB7 100% confidential"));
}
function ContactModal({
  open,
  onClose
}) {
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: "fixed",
      inset: 0,
      background: "rgba(3,5,10,.72)",
      backdropFilter: "blur(6px)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 100,
      padding: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    onClick: e => e.stopPropagation(),
    style: {
      width: "100%",
      maxWidth: 520,
      background: "var(--surface-card)",
      backgroundImage: "var(--grad-card)",
      border: "1px solid var(--border-strong)",
      borderRadius: "var(--radius-xl)",
      padding: 32,
      boxShadow: "var(--shadow-lg), var(--glow-brand-sm)",
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: onClose,
    "aria-label": "Close",
    style: {
      position: "absolute",
      top: 16,
      right: 16,
      width: 34,
      height: 34,
      borderRadius: "50%",
      border: "1px solid var(--border)",
      background: "transparent",
      color: "var(--text-muted)",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, CI("x", 18)), /*#__PURE__*/React.createElement(Badge, {
    tone: "brand",
    dot: true
  }, "Free Strategy Call"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "16px 0 6px",
      fontFamily: "var(--font-display)",
      fontSize: 26,
      fontWeight: 800,
      color: "var(--text-primary)",
      letterSpacing: "-0.02em"
    }
  }, "Let's grow your store"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 22px",
      color: "var(--text-muted)",
      fontSize: 14
    }
  }, "Tell us about your business and we'll map out your growth plan \u2014 free."), /*#__PURE__*/React.createElement(BookingForm, {
    onSubmit: () => {}
  })));
}
Object.assign(window, {
  ContactModal,
  BookingForm
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/ContactModal.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
// EcomBigBull website — Hero. Bull with marketplace logos orbiting on an arc.
const {
  Badge,
  Button
} = window.EcomBigBullDesignSystem_b5ea59;
const ORBIT = [{
  slug: "amazon",
  name: "Amazon"
}, {
  slug: "walmart",
  name: "Walmart"
}, {
  slug: "ebay",
  name: "eBay"
}, {
  slug: "tiktok",
  name: "TikTok Shop"
}, {
  slug: "shopify",
  name: "Shopify"
}];
function Hero({
  onBook
}) {
  const [hovered, setHovered] = React.useState(null);
  const R = 44; // orbit radius as % of stage
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "40px var(--container-pad) 72px",
      display: "grid",
      gridTemplateColumns: "1.05fr 1fr",
      gap: 40,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    className: "heroSkyline"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: 24
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "brand",
    dot: true
  }, "eCommerce Growth Partner"), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-display-xl)",
      fontWeight: 800,
      letterSpacing: "-0.02em",
      lineHeight: 1.02,
      color: "var(--text-primary)"
    }
  }, "We Build.", /*#__PURE__*/React.createElement("br", null), "We Manage.", /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--brand)"
    }
  }, "You Grow.")), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-lg)",
      lineHeight: 1.6,
      color: "var(--text-secondary)",
      maxWidth: 460
    }
  }, "We help brands launch, scale, and manage profitable stores across Amazon, eBay, Walmart, TikTok Shop, and Shopify \u2014 with data-driven strategies and proven results."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 14,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: onBook,
    iconRight: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "phone",
      style: {
        width: 18,
        height: 18
      }
    })
  }, "Book Free Strategy Call"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    iconRight: /*#__PURE__*/React.createElement("i", {
      "data-lucide": "arrow-right",
      style: {
        width: 18,
        height: 18
      }
    })
  }, "Explore Services")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 12,
      marginTop: 6
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex"
    }
  }, ["a1", "a2", "a3", "a4"].map((k, i) => /*#__PURE__*/React.createElement("img", {
    key: k,
    src: `https://i.pravatar.cc/64?img=${i + 11}`,
    alt: "",
    style: {
      width: 38,
      height: 38,
      borderRadius: "50%",
      border: "2px solid var(--navy-950)",
      marginLeft: i ? -12 : 0
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 38,
      height: 38,
      borderRadius: "50%",
      border: "2px solid var(--navy-950)",
      marginLeft: -12,
      background: "var(--grad-brand)",
      color: "#fff",
      fontSize: 11,
      fontWeight: 700,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, "120+")), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: "var(--text-muted)",
      lineHeight: 1.4
    }
  }, "Trusted by 120+", /*#__PURE__*/React.createElement("br", null), "eCommerce Brands Worldwide"))), /*#__PURE__*/React.createElement("div", {
    className: "heroStage",
    style: {
      position: "relative",
      aspectRatio: "1/1",
      maxWidth: 500,
      justifySelf: "center",
      width: "100%"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: "8%",
      borderRadius: "50%",
      background: "var(--grad-glow)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: "10%",
      borderRadius: "50%",
      border: "1px solid rgba(59,130,246,.35)",
      boxShadow: "inset 0 0 60px rgba(11,92,248,.25)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "heroRing",
    style: {
      position: "absolute",
      inset: "12%",
      borderRadius: "50%",
      border: "1px dashed rgba(59,130,246,.4)"
    }
  }), /*#__PURE__*/React.createElement("img", {
    src: "../../assets/bull-mark.png",
    alt: "EcomBigBull",
    style: {
      position: "absolute",
      top: "30%",
      left: "26%",
      width: "56%",
      filter: "drop-shadow(0 20px 40px rgba(11,92,248,.5))",
      zIndex: 2
    }
  }), /*#__PURE__*/React.createElement("div", {
    className: "orbit"
  }, ORBIT.map((p, i) => {
    const a = i / ORBIT.length * 2 * Math.PI - Math.PI / 2;
    const x = 50 + R * Math.cos(a),
      y = 50 + R * Math.sin(a);
    const on = hovered === p.slug;
    return /*#__PURE__*/React.createElement("div", {
      key: p.slug,
      className: "chip",
      style: {
        left: x + "%",
        top: y + "%"
      }
    }, /*#__PURE__*/React.createElement("div", {
      className: "chipInner",
      onMouseEnter: () => setHovered(p.slug),
      onMouseLeave: () => setHovered(null),
      style: {
        transform: on ? "scale(1.16)" : "scale(1)",
        boxShadow: on ? "0 14px 40px rgba(11,92,248,.55), 0 0 0 6px rgba(11,92,248,.16)" : "0 10px 28px rgba(0,0,0,.5), 0 0 0 6px rgba(255,255,255,.04)"
      }
    }, /*#__PURE__*/React.createElement("img", {
      src: `../../assets/platforms/${p.slug}.svg`,
      alt: p.name,
      style: {
        width: 30,
        height: 30
      }
    }), /*#__PURE__*/React.createElement("span", {
      className: "chipLabel",
      style: {
        opacity: on ? 1 : 0
      }
    }, p.name)));
  }))));
}
Object.assign(window, {
  Hero
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Pages.jsx
try { (() => {
// EcomBigBull website — routed pages (Services, Results, Contact).
const {
  SectionLabel,
  Badge
} = window.EcomBigBullDesignSystem_b5ea59;
const PC = (n, s = 18) => /*#__PURE__*/React.createElement("i", {
  "data-lucide": n,
  style: {
    width: s,
    height: s
  }
});
function PageHero({
  label,
  title,
  sub
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: "var(--container-max)",
      margin: "0 auto",
      padding: "48px var(--container-pad) 8px",
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 12
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, label), /*#__PURE__*/React.createElement("h1", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-display-lg)",
      fontWeight: 800,
      letterSpacing: "-0.02em",
      color: "var(--text-primary)"
    }
  }, title), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-lg)",
      color: "var(--text-muted)",
      maxWidth: 640,
      lineHeight: 1.55
    }
  }, sub));
}
function ServicesPage() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHero, {
    label: "Our Services",
    title: "End-to-End eCommerce Solutions",
    sub: "One partner to build, manage, and scale your presence on every major marketplace."
  }), /*#__PURE__*/React.createElement(window.ServicesSection, null), /*#__PURE__*/React.createElement(window.PlatformBand, null), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 72
    }
  }));
}
function ResultsPage() {
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHero, {
    label: "Proven Results",
    title: "Our Success Speaks",
    sub: "Real growth for real brands, backed by transparent reporting."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      height: 8
    }
  }), /*#__PURE__*/React.createElement(window.ResultsSection, null), /*#__PURE__*/React.createElement(window.ProcessSection, null), /*#__PURE__*/React.createElement(window.TestimonialsSection, null));
}
const CONTACT_INFO = [{
  icon: "mail",
  label: "Email",
  value: "hello@ecombigbull.com"
}, {
  icon: "phone",
  label: "Phone",
  value: "+1 (800) 123-4567"
}, {
  icon: "clock",
  label: "Hours",
  value: "Mon–Fri: 9AM–6PM EST"
}, {
  icon: "map-pin",
  label: "Location",
  value: "Dubai, UAE"
}];
function ContactPage() {
  const {
    BookingForm
  } = window;
  return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(PageHero, {
    label: "Get In Touch",
    title: "Book a Free Strategy Call",
    sub: "Tell us about your store \u2014 we'll build a custom growth plan, no strings attached."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      maxWidth: 1000,
      margin: "0 auto",
      padding: "40px var(--container-pad) 80px",
      display: "grid",
      gridTemplateColumns: "0.9fr 1.1fr",
      gap: 32,
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 18
    }
  }, CONTACT_INFO.map(c => /*#__PURE__*/React.createElement("div", {
    key: c.label,
    style: {
      display: "flex",
      gap: 14,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 46,
      height: 46,
      borderRadius: "var(--radius-md)",
      background: "var(--brand-soft)",
      color: "var(--blue-400)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0
    }
  }, PC(c.icon, 20)), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 12,
      color: "var(--text-tertiary)",
      textTransform: "uppercase",
      letterSpacing: ".1em",
      fontWeight: 700
    }
  }, c.label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      color: "var(--text-primary)",
      fontWeight: 600
    }
  }, c.value)))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 8,
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, ["Response within 24 hours", "Dedicated account manager", "Weekly performance reports"].map(t => /*#__PURE__*/React.createElement("div", {
    key: t,
    style: {
      display: "flex",
      gap: 10,
      alignItems: "center",
      color: "var(--text-secondary)",
      fontSize: 14
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--success)"
    }
  }, PC("check-circle", 17)), t)))), /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-card)",
      backgroundImage: "var(--grad-card)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-xl)",
      padding: 30,
      boxShadow: "var(--shadow-md)"
    }
  }, /*#__PURE__*/React.createElement(BookingForm, null))));
}
Object.assign(window, {
  ServicesPage,
  ResultsPage,
  ContactPage
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Pages.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Sections.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
// EcomBigBull website — homepage content sections.
const {
  SectionLabel,
  ServiceCard,
  FeatureItem,
  StatCard,
  ProcessStep,
  TestimonialCard,
  Button
} = window.EcomBigBullDesignSystem_b5ea59;
const I = (n, s = 20) => /*#__PURE__*/React.createElement("i", {
  "data-lucide": n,
  style: {
    width: s,
    height: s
  }
});
// Brand-logo glyph in a white chip — for platform-specific services.
const PLogo = slug => /*#__PURE__*/React.createElement("span", {
  style: {
    width: "100%",
    height: "100%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#fff",
    borderRadius: "inherit"
  }
}, /*#__PURE__*/React.createElement("img", {
  src: `../../assets/platforms/${slug}.svg`,
  alt: "",
  style: {
    width: 22,
    height: 22
  }
}));
const Container = ({
  children,
  style
}) => /*#__PURE__*/React.createElement("div", {
  style: {
    maxWidth: "var(--container-max)",
    margin: "0 auto",
    padding: "0 var(--container-pad)",
    ...style
  }
}, children);
function Heading({
  label,
  title,
  sub,
  light
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: 10,
      marginBottom: 44
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, label), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-h1)",
      fontWeight: 800,
      letterSpacing: "-0.02em",
      color: light ? "#fff" : "var(--text-primary)"
    }
  }, title), sub && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: "var(--fs-lg)",
      color: light ? "rgba(255,255,255,.75)" : "var(--text-muted)",
      maxWidth: 620,
      lineHeight: 1.55
    }
  }, sub));
}
const STATS = [{
  icon: I("shopping-cart"),
  value: "250+",
  label: "Stores Managed"
}, {
  icon: I("trending-up"),
  value: "$100M+",
  label: "Revenue Generated"
}, {
  icon: I("smile"),
  value: "98%",
  label: "Client Satisfaction"
}, {
  icon: I("globe"),
  value: "15+",
  label: "Countries Served"
}];
function StatRow() {
  return /*#__PURE__*/React.createElement(Container, {
    style: {
      marginTop: -36,
      position: "relative",
      zIndex: 4
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 16
    }
  }, STATS.map(s => /*#__PURE__*/React.createElement(StatCard, _extends({
    key: s.label
  }, s)))));
}
const PLATFORMS = [{
  slug: "amazon",
  name: "Amazon"
}, {
  slug: "walmart",
  name: "Walmart"
}, {
  slug: "ebay",
  name: "eBay"
}, {
  slug: "tiktok",
  name: "TikTok Shop"
}, {
  slug: "shopify",
  name: "Shopify"
}];
function PlatformBand() {
  return /*#__PURE__*/React.createElement(Container, {
    style: {
      marginTop: 44
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "#fff",
      borderRadius: "var(--radius-xl)",
      boxShadow: "var(--shadow-lg)",
      padding: "24px 28px",
      display: "flex",
      alignItems: "center",
      gap: 28,
      flexWrap: "wrap",
      justifyContent: "space-between"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 2,
      minWidth: 190
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 17,
      color: "var(--navy-950)",
      letterSpacing: "-0.01em"
    }
  }, "Platforms We Manage"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 12.5,
      color: "#5b6472"
    }
  }, "One team across every major marketplace.")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: 34,
      flexWrap: "wrap"
    }
  }, PLATFORMS.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.slug,
    title: p.name,
    style: {
      display: "flex",
      alignItems: "center",
      gap: 9
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: `../../assets/platforms/${p.slug}.svg`,
    alt: p.name,
    style: {
      height: 30,
      width: 30,
      objectFit: "contain"
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: 15,
      color: "var(--navy-900)"
    }
  }, p.name))))));
}
const SERVICES = [{
  icon: PLogo("amazon"),
  platform: true,
  title: "Amazon Management",
  description: "FBA, FBM, PPC, SEO and full account management."
}, {
  icon: PLogo("walmart"),
  platform: true,
  title: "Walmart Management",
  description: "WFS, listings, ads and account health management."
}, {
  icon: PLogo("ebay"),
  platform: true,
  title: "eBay Management",
  description: "Store setup, listing optimization and performance marketing."
}, {
  icon: PLogo("tiktok"),
  platform: true,
  title: "TikTok Shop",
  description: "Store setup, creator content, ads and growth strategies."
}, {
  icon: PLogo("shopify"),
  platform: true,
  title: "Shopify Growth",
  description: "Store development, CRO and performance marketing."
}, {
  icon: I("rocket"),
  title: "Private Label Launch",
  description: "From product research to brand launch and ranking."
}, {
  icon: I("search"),
  title: "Product Research",
  description: "High-demand product research and validation."
}, {
  icon: I("list-checks"),
  title: "Listing Optimization",
  description: "SEO-optimized listings that convert and rank higher."
}, {
  icon: I("line-chart"),
  title: "PPC & Advertising",
  description: "Data-driven ad campaigns for maximum ROAS."
}, {
  icon: I("clipboard-check"),
  title: "Store Audit",
  description: "In-depth audit to identify gaps and growth opportunities."
}];
function ServicesSection() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(Heading, {
    label: "Our Services",
    title: "End-to-End eCommerce Solutions",
    sub: "Whether you sell on one marketplace or all of them, we handle strategy, setup, ads, and daily management."
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(5,1fr)",
      gap: 16
    }
  }, SERVICES.map(s => /*#__PURE__*/React.createElement(ServiceCard, {
    key: s.title,
    icon: s.icon,
    title: s.title,
    description: s.description
  })))));
}
const WHY = [{
  icon: I("bar-chart-3", 24),
  title: "Data-Driven Strategies",
  description: "We use advanced analytics to drive measurable growth."
}, {
  icon: I("users", 24),
  title: "Experienced Team",
  description: "eCommerce experts with years of proven success."
}, {
  icon: I("user-check", 24),
  title: "Dedicated Account Manager",
  description: "One expert to handle and grow your business."
}, {
  icon: I("file-text", 24),
  title: "Transparent Reporting",
  description: "Real-time insights and clear communication."
}, {
  icon: I("calendar-check", 24),
  title: "Weekly Performance Reports",
  description: "Stay informed with weekly updates and action plans."
}];
function WhyChoose() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "56px 0",
      background: "var(--bg-band)",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "center",
      marginBottom: 36
    }
  }, /*#__PURE__*/React.createElement(SectionLabel, null, "Why Choose EcomBigBull")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(5,1fr)",
      gap: 22
    }
  }, WHY.map(w => /*#__PURE__*/React.createElement(FeatureItem, _extends({
    key: w.title
  }, w))))));
}

/* ---- Gen Z USP: interactive manifesto over Times Square ---- */
const USP = [{
  n: "01",
  icon: I("users", 18),
  tag: "We Are the Audience",
  head: "We don't study the customer.\nWe are the customer.",
  body: "Gen Z isn't a target demographic on a slide — it's who we are. We shop, scroll, and set the trends we build your campaigns around, so your brand speaks the language buyers actually use."
}, {
  n: "02",
  icon: I("flame", 18),
  tag: "We Drive the Culture",
  head: "The culture moves\nbecause we move it.",
  body: "We turn what's next into what sells — spotting the shift before the industry names it. When the culture moves the market, being early isn't luck. It's our default setting."
}, {
  n: "03",
  icon: I("zap", 18),
  tag: "Creative, Not Conventional",
  head: "We don't inherit playbooks.\nWe write new ones.",
  body: "Rebellious by instinct, disciplined by data. We ignore the 'this is how it's always been done' rules and replace them with ideas built for how people really buy today."
}, {
  n: "04",
  icon: I("compass", 18),
  tag: "We Figure It Out First",
  head: "We build the path.\nOthers follow it.",
  body: "New strategies, new channels, new ways to scale — we test, break, and rebuild until it works. By the time it's a best practice everywhere else, you're already ahead of it."
}];
function UspSection() {
  const [active, setActive] = React.useState(0);
  const a = USP[active];
  return /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      overflow: "hidden",
      background: "var(--navy-950)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "url('../../assets/city/nyc-times.jpg') center/cover no-repeat",
      opacity: .38
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(105deg,rgba(5,8,15,.96) 30%,rgba(5,8,15,.55) 70%,rgba(11,92,248,.35)),radial-gradient(120% 100% at 100% 0,rgba(11,92,248,.4),transparent 55%)"
    }
  }), /*#__PURE__*/React.createElement(Container, {
    style: {
      position: "relative",
      zIndex: 1,
      padding: "84px var(--container-pad)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "0.9fr 1.1fr",
      gap: 54,
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(SectionLabel, null, "Why We're Different"), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: "16px 0 14px",
      fontFamily: "var(--font-display)",
      fontSize: 44,
      fontWeight: 800,
      lineHeight: 1.04,
      letterSpacing: "-0.025em",
      color: "#fff"
    }
  }, "We're the generation", /*#__PURE__*/React.createElement("br", null), "that ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--brand)"
    }
  }, "drives the market"), " \u2014", /*#__PURE__*/React.createElement("br", null), "not the one chasing it."), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "0 0 30px",
      fontSize: 16,
      lineHeight: 1.6,
      color: "rgba(255,255,255,.72)",
      maxWidth: 430
    }
  }, "Born in New York, building for brands worldwide. Our edge isn't a strategy we learned \u2014 it's a culture we live. Tap through what that means for your growth."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 10
    }
  }, USP.map((u, i) => {
    const on = i === active;
    return /*#__PURE__*/React.createElement("button", {
      key: u.n,
      onClick: () => setActive(i),
      style: {
        textAlign: "left",
        display: "flex",
        alignItems: "center",
        gap: 14,
        padding: "13px 16px",
        borderRadius: "var(--radius-md)",
        cursor: "pointer",
        transition: "all .22s cubic-bezier(.2,.8,.2,1)",
        background: on ? "rgba(11,92,248,.16)" : "rgba(255,255,255,.04)",
        border: `1px solid ${on ? "var(--brand)" : "rgba(255,255,255,.09)"}`,
        transform: on ? "translateX(6px)" : "none"
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        fontSize: 13,
        color: on ? "var(--blue-300)" : "rgba(255,255,255,.4)",
        width: 22
      }
    }, u.n), /*#__PURE__*/React.createElement("span", {
      style: {
        width: 34,
        height: 34,
        borderRadius: 9,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        background: on ? "var(--grad-brand)" : "rgba(255,255,255,.08)",
        color: "#fff"
      }
    }, u.icon), /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        fontSize: 15.5,
        color: on ? "#fff" : "rgba(255,255,255,.72)"
      }
    }, u.tag));
  }))), /*#__PURE__*/React.createElement("div", {
    key: active,
    className: "uspPanel",
    style: {
      position: "relative",
      background: "linear-gradient(160deg,rgba(15,23,42,.72),rgba(5,8,15,.72))",
      backdropFilter: "blur(6px)",
      border: "1px solid var(--border-strong)",
      borderRadius: "var(--radius-xl)",
      padding: "48px 46px",
      minHeight: 300,
      boxShadow: "var(--shadow-lg)",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: -18,
      right: 6,
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: 150,
      lineHeight: 1,
      color: "rgba(11,92,248,.12)"
    }
  }, a.n), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: 8,
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: ".08em",
      textTransform: "uppercase",
      color: "var(--blue-300)",
      marginBottom: 18
    }
  }, a.icon, " ", a.tag), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: "0 0 18px",
      fontFamily: "var(--font-display)",
      fontSize: 34,
      fontWeight: 800,
      lineHeight: 1.1,
      letterSpacing: "-0.02em",
      color: "#fff",
      whiteSpace: "pre-line",
      position: "relative"
    }
  }, a.head), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 16.5,
      lineHeight: 1.65,
      color: "rgba(255,255,255,.8)",
      position: "relative",
      maxWidth: 520
    }
  }, a.body)))));
}
const RESULTS = [{
  icon: I("dollar-sign"),
  value: "$3.2M+",
  label: "Revenue Generated for an Amazon Brand"
}, {
  icon: I("trending-up"),
  value: "400%",
  label: "Average Sales Growth within 6 Months"
}, {
  icon: I("package"),
  value: "200K+",
  label: "Orders Managed Across All Platforms"
}, {
  icon: I("rocket"),
  value: "50+",
  label: "Brands Successfully Launched"
}];
function ResultsSection() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(Heading, {
    label: "Proven Results",
    title: "Our Success Speaks"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(4,1fr)",
      gap: 16
    }
  }, RESULTS.map(r => /*#__PURE__*/React.createElement("div", {
    key: r.label,
    style: {
      background: "var(--surface-card)",
      backgroundImage: "var(--grad-card)",
      border: "1px solid var(--border)",
      borderRadius: "var(--radius-lg)",
      padding: 22,
      boxShadow: "var(--shadow-md)",
      position: "relative",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 44,
      height: 44,
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      borderRadius: "var(--radius-md)",
      background: "var(--brand-soft)",
      color: "var(--blue-400)",
      marginBottom: 14
    }
  }, r.icon), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--fs-stat)",
      fontWeight: 800,
      color: "var(--text-primary)",
      letterSpacing: "-0.02em",
      lineHeight: 1
    }
  }, r.value), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--fs-sm)",
      color: "var(--text-muted)",
      marginTop: 6,
      lineHeight: 1.45
    }
  }, r.label))))));
}
const PROCESS = [{
  number: "01",
  icon: I("message-circle"),
  title: "Free Consultation",
  description: "We understand your goals and challenges."
}, {
  number: "02",
  icon: I("target"),
  title: "Strategy & Planning",
  description: "We create a customized growth strategy."
}, {
  number: "03",
  icon: I("settings"),
  title: "Store Setup",
  description: "We build and optimize your store."
}, {
  number: "04",
  icon: I("rocket"),
  title: "Launch",
  description: "We launch with proven marketing strategies."
}, {
  number: "05",
  icon: I("bar-chart-3"),
  title: "Scale",
  description: "We scale with data-driven ads and optimizations."
}, {
  number: "06",
  icon: I("refresh-cw"),
  title: "Ongoing Management",
  description: "We manage and grow your business."
}];
function ProcessSection() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "56px 0",
      background: "var(--bg-band)",
      borderTop: "1px solid var(--border)",
      borderBottom: "1px solid var(--border)"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(Heading, {
    label: "Our Process",
    title: "How We Work"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      display: "grid",
      gridTemplateColumns: "repeat(6,1fr)",
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 32,
      left: "8%",
      right: "8%",
      height: 1,
      borderTop: "1px dashed var(--border-strong)",
      zIndex: 0
    }
  }), PROCESS.map(p => /*#__PURE__*/React.createElement("div", {
    key: p.number,
    style: {
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement(ProcessStep, p))))));
}
const TESTIMONIALS = [{
  rating: 5,
  name: "John D.",
  location: "USA",
  quote: "EcomBigBull helped us launch our Amazon brand from scratch and hit $100K/month in revenue within 6 months. Highly recommended!"
}, {
  rating: 5,
  name: "Sarah K.",
  location: "UK",
  quote: "Their team is professional, responsive, and delivers real results. Our TikTok Shop is growing like never before!"
}, {
  rating: 5,
  name: "Mike R.",
  location: "Canada",
  quote: "Best eCommerce agency we've worked with. Transparent reporting and amazing support!"
}];
function TestimonialsSection() {
  return /*#__PURE__*/React.createElement("section", {
    style: {
      padding: "var(--section-y) 0"
    }
  }, /*#__PURE__*/React.createElement(Container, null, /*#__PURE__*/React.createElement(Heading, {
    label: "Client Testimonials",
    title: "What Our Clients Say"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3,1fr)",
      gap: 18
    }
  }, TESTIMONIALS.map(t => /*#__PURE__*/React.createElement(TestimonialCard, _extends({
    key: t.name
  }, t))))));
}
function CtaBanner({
  onBook
}) {
  return /*#__PURE__*/React.createElement(Container, {
    style: {
      paddingBottom: 72
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      overflow: "hidden",
      background: "var(--grad-brand)",
      borderRadius: "var(--radius-xl)",
      padding: "40px 44px",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      gap: 24,
      flexWrap: "wrap",
      boxShadow: "var(--glow-brand-md)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "url('../../assets/city/global-london.jpg') center/cover no-repeat",
      opacity: .3,
      mixBlendMode: "overlay"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(90deg,var(--brand) 20%,rgba(11,92,248,.45))"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      zIndex: 1
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontFamily: "var(--font-display)",
      fontSize: 28,
      fontWeight: 800,
      color: "#fff",
      letterSpacing: "-0.02em"
    }
  }, "Ready to Build, Manage & Grow", /*#__PURE__*/React.createElement("br", null), "Your eCommerce Business?"), /*#__PURE__*/React.createElement("p", {
    style: {
      margin: "10px 0 0",
      color: "rgba(255,255,255,.9)",
      fontSize: 15
    }
  }, "Book a free strategy call with our experts today.")), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      zIndex: 1,
      display: "flex",
      flexDirection: "column",
      gap: 16,
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    onClick: onBook,
    style: {
      background: "#fff",
      color: "var(--brand)",
      borderColor: "#fff"
    },
    iconRight: I("phone", 18)
  }, "Book Free Strategy Call"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 20,
      color: "rgba(255,255,255,.92)",
      fontSize: 12,
      fontWeight: 600,
      flexWrap: "wrap"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 6,
      alignItems: "center"
    }
  }, I("file-x", 15), " No Long-Term Contract"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 6,
      alignItems: "center"
    }
  }, I("shield-check", 15), " 100% Confidential"), /*#__PURE__*/React.createElement("span", {
    style: {
      display: "flex",
      gap: 6,
      alignItems: "center"
    }
  }, I("target", 15), " Results-Driven Approach")))));
}
Object.assign(window, {
  StatRow,
  PlatformBand,
  ServicesSection,
  WhyChoose,
  UspSection,
  ResultsSection,
  ProcessSection,
  TestimonialsSection,
  CtaBanner,
  UIContainer: Container,
  UIHeading: Heading,
  uiIcon: I
});
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Sections.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.SectionLabel = __ds_scope.SectionLabel;

__ds_ns.Footer = __ds_scope.Footer;

__ds_ns.Navbar = __ds_scope.Navbar;

__ds_ns.FeatureItem = __ds_scope.FeatureItem;

__ds_ns.PlatformStrip = __ds_scope.PlatformStrip;

__ds_ns.ProcessStep = __ds_scope.ProcessStep;

__ds_ns.ServiceCard = __ds_scope.ServiceCard;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.TestimonialCard = __ds_scope.TestimonialCard;

})();
