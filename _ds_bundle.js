/* @ds-bundle: {"format":4,"namespace":"HumanHoursDesignSystem_479b56","components":[{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Icon","sourcePath":"components/core/Icon.jsx"},{"name":"IconButton","sourcePath":"components/core/IconButton.jsx"},{"name":"Logo","sourcePath":"components/core/Logo.jsx"},{"name":"Wordmark","sourcePath":"components/core/Wordmark.jsx"},{"name":"Badge","sourcePath":"components/display/Badge.jsx"},{"name":"MediaPlaceholder","sourcePath":"components/display/MediaPlaceholder.jsx"},{"name":"ProductCard","sourcePath":"components/display/ProductCard.jsx"},{"name":"SectionHeader","sourcePath":"components/display/SectionHeader.jsx"},{"name":"StepIndicator","sourcePath":"components/display/StepIndicator.jsx"},{"name":"Tabs","sourcePath":"components/display/Tabs.jsx"},{"name":"Tag","sourcePath":"components/display/Tag.jsx"},{"name":"Dialog","sourcePath":"components/feedback/Dialog.jsx"},{"name":"Toast","sourcePath":"components/feedback/Toast.jsx"},{"name":"Tooltip","sourcePath":"components/feedback/Tooltip.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"ChoiceCard","sourcePath":"components/forms/ChoiceCard.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"TextArea","sourcePath":"components/forms/TextArea.jsx"},{"name":"TextField","sourcePath":"components/forms/TextField.jsx"},{"name":"Candle","sourcePath":"components/objects/Candle.jsx"},{"name":"DateStamp","sourcePath":"components/objects/DateStamp.jsx"},{"name":"FlipCard","sourcePath":"components/objects/FlipCard.jsx"},{"name":"LetterSheet","sourcePath":"components/objects/LetterSheet.jsx"}],"sourceHashes":{"components/core/Button.jsx":"85eaf30b8b01","components/core/Icon.jsx":"a316b50c26d2","components/core/IconButton.jsx":"5bacad353009","components/core/Logo.jsx":"8e9c8e9a5511","components/core/Wordmark.jsx":"dba04f6a0f6a","components/core/assetBase.js":"09486d6d537a","components/display/Badge.jsx":"4c1f1df6960e","components/display/MediaPlaceholder.jsx":"dc80eeff184a","components/display/ProductCard.jsx":"ab510662f30f","components/display/SectionHeader.jsx":"cc09e411bc21","components/display/StepIndicator.jsx":"a2a0798a9ff1","components/display/Tabs.jsx":"78d00a58a967","components/display/Tag.jsx":"66aba4173d26","components/feedback/Dialog.jsx":"c3413e425c3b","components/feedback/Toast.jsx":"0418fd3f6af2","components/feedback/Tooltip.jsx":"5d3888fb8e0f","components/forms/Checkbox.jsx":"8215be7b6995","components/forms/ChoiceCard.jsx":"b3364695ffbc","components/forms/Radio.jsx":"196f9b8d40b6","components/forms/Select.jsx":"5d2943ede7b1","components/forms/Switch.jsx":"3d3eafe61b86","components/forms/TextArea.jsx":"013cc5bf05ef","components/forms/TextField.jsx":"0dd9ae0eb971","components/objects/Candle.jsx":"8023398a6434","components/objects/DateStamp.jsx":"620d6b87340a","components/objects/FlipCard.jsx":"f517c20b60e3","components/objects/LetterSheet.jsx":"6a917abf22cf","ui_kits/create/Steps.jsx":"db23e79c65d1","ui_kits/receive/Moment.jsx":"4e846f42f055","ui_kits/receive/Room.jsx":"570b90fb53e1","ui_kits/website/Closing.jsx":"ddebaf83252d","ui_kits/website/Experience.jsx":"c2c31c655d85","ui_kits/website/Header.jsx":"7433ee011847","ui_kits/website/Hero.jsx":"79a47cb49e5e"},"inlinedExternals":[],"unexposedExports":[{"name":"assetUrl","sourcePath":"components/core/assetBase.js"}]} */

(() => {

const __ds_ns = (window.HumanHoursDesignSystem_479b56 = window.HumanHoursDesignSystem_479b56 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Icon.jsx
try { (() => {
const CDN = 'https://unpkg.com/lucide-static@0.460.0/icons/';
function Icon({
  name,
  size = 20,
  color = 'currentColor',
  label,
  style
}) {
  const url = 'url(' + CDN + name + '.svg)';
  return /*#__PURE__*/React.createElement("span", {
    role: label ? 'img' : undefined,
    "aria-label": label,
    "aria-hidden": label ? undefined : true,
    style: {
      display: 'inline-block',
      flex: 'none',
      width: size,
      height: size,
      background: color,
      WebkitMaskImage: url,
      maskImage: url,
      WebkitMaskSize: 'contain',
      maskSize: 'contain',
      WebkitMaskRepeat: 'no-repeat',
      maskRepeat: 'no-repeat',
      WebkitMaskPosition: 'center',
      maskPosition: 'center',
      ...style
    }
  });
}
Object.assign(__ds_scope, { Icon });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Icon.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const {
  useState
} = React;
const SIZES = {
  sm: {
    h: 'var(--control-sm)',
    px: 16,
    fs: 14,
    ic: 16
  },
  md: {
    h: 'var(--control-md)',
    px: 22,
    fs: 15,
    ic: 18
  },
  lg: {
    h: 'var(--control-lg)',
    px: 30,
    fs: 17,
    ic: 20
  }
};
function Button({
  children,
  variant = 'primary',
  size = 'md',
  iconLeft,
  iconRight,
  disabled,
  fullWidth,
  onClick,
  type = 'button',
  style
}) {
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const s = SIZES[size] || SIZES.md;
  const V = {
    primary: {
      bg: hover ? 'var(--ink-0)' : 'var(--charcoal)',
      fg: 'var(--paper-1)',
      bd: 'transparent'
    },
    accent: {
      bg: hover ? 'var(--accent-strong)' : 'var(--accent)',
      fg: 'var(--on-accent)',
      bd: 'transparent'
    },
    secondary: {
      bg: hover ? 'var(--paper-2)' : 'transparent',
      fg: 'var(--fg-1)',
      bd: 'var(--charcoal)'
    },
    ghost: {
      bg: hover ? 'rgba(38,38,38,.06)' : 'transparent',
      fg: 'var(--fg-1)',
      bd: 'transparent'
    },
    inverse: {
      bg: hover ? '#fff' : 'var(--paper-1)',
      fg: 'var(--charcoal)',
      bd: 'transparent'
    }
  }[variant] || {};
  return /*#__PURE__*/React.createElement("button", {
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: 8,
      height: s.h,
      padding: '0 ' + s.px + 'px',
      width: fullWidth ? '100%' : undefined,
      borderRadius: 'var(--radius-pill)',
      border: '1px solid ' + V.bd,
      background: V.bg,
      color: V.fg,
      fontFamily: 'var(--font-sans)',
      fontSize: s.fs,
      fontWeight: 600,
      letterSpacing: '-0.01em',
      whiteSpace: 'nowrap',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .4 : 1,
      transform: press && !disabled ? 'scale(.98)' : 'none',
      transition: 'background var(--dur-fast) var(--ease-paper), transform var(--dur-fast) var(--ease-paper)',
      ...style
    }
  }, iconLeft && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconLeft,
    size: s.ic
  }), children, iconRight && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: iconRight,
    size: s.ic
  }));
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/IconButton.jsx
try { (() => {
const {
  useState
} = React;
function IconButton({
  icon,
  label,
  variant = 'ghost',
  size = 'md',
  onClick,
  disabled,
  style
}) {
  const [hover, setHover] = useState(false);
  const d = {
    sm: 36,
    md: 44,
    lg: 56
  }[size] || 44;
  const V = {
    ghost: {
      bg: hover ? 'rgba(38,38,38,.07)' : 'transparent',
      fg: 'var(--fg-1)',
      bd: 'transparent'
    },
    outline: {
      bg: hover ? 'var(--paper-2)' : 'transparent',
      fg: 'var(--fg-1)',
      bd: 'var(--border-default)'
    },
    solid: {
      bg: hover ? 'var(--ink-0)' : 'var(--charcoal)',
      fg: 'var(--paper-1)',
      bd: 'transparent'
    },
    glass: {
      bg: hover ? 'rgba(255,255,255,.7)' : 'var(--glass)',
      fg: 'var(--charcoal)',
      bd: 'rgba(255,255,255,.7)'
    }
  }[variant];
  return /*#__PURE__*/React.createElement("button", {
    "aria-label": label,
    title: label,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      width: d,
      height: d,
      display: 'inline-grid',
      placeItems: 'center',
      borderRadius: 'var(--radius-pill)',
      border: '1px solid ' + V.bd,
      background: V.bg,
      color: V.fg,
      backdropFilter: variant === 'glass' ? 'blur(var(--blur-glass))' : undefined,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .4 : 1,
      transition: 'background var(--dur-fast) var(--ease-paper)',
      ...style
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: size === 'lg' ? 24 : size === 'sm' ? 16 : 20
  }));
}
Object.assign(__ds_scope, { IconButton });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/IconButton.jsx", error: String((e && e.message) || e) }); }

// components/core/assetBase.js
try { (() => {
function findBase() {
  if (typeof document === 'undefined') return '';
  const s = document.currentScript && /_ds_bundle\.js/.test(document.currentScript.src) ? document.currentScript : Array.from(document.scripts).find(x => /_ds_bundle\.js(\?|$)/.test(x.src));
  return s ? s.src.replace(/_ds_bundle\.js.*$/, '') : '';
}
const BASE = findBase();
function assetUrl(p) {
  return (BASE || findBase()) + p;
}
Object.assign(__ds_scope, { assetUrl });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/assetBase.js", error: String((e && e.message) || e) }); }

// components/core/Logo.jsx
try { (() => {
const RATIO = {
  lockup: 1481 / 1666,
  symbol: 1247 / 1215,
  wordmark: 1481 / 290
};
function Logo({
  variant = 'lockup',
  tone = 'main',
  height = 40,
  alt = 'Human Hours',
  style
}) {
  const t = variant === 'wordmark' && tone === 'main' ? 'brown' : tone;
  const file = {
    lockup: 'logo',
    symbol: 'symbol',
    wordmark: 'wordmark'
  }[variant] + '-' + t + '.png';
  return /*#__PURE__*/React.createElement("img", {
    src: __ds_scope.assetUrl('assets/' + file),
    alt: alt,
    height: height,
    width: Math.round(height * RATIO[variant]),
    style: {
      display: 'block',
      height,
      width: 'auto',
      ...style
    }
  });
}
Object.assign(__ds_scope, { Logo });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Logo.jsx", error: String((e && e.message) || e) }); }

// components/core/Wordmark.jsx
try { (() => {
function Wordmark({
  size = 20,
  tone = 'ink',
  withSymbol = true,
  style
}) {
  const t = tone === 'inverse' ? 'mint' : 'brown';
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: Math.round(size * 0.45),
      lineHeight: 0,
      ...style
    }
  }, withSymbol && /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "symbol",
    tone: tone === 'inverse' ? 'mint' : 'main',
    height: Math.round(size * 1.5),
    alt: ""
  }), /*#__PURE__*/React.createElement(__ds_scope.Logo, {
    variant: "wordmark",
    tone: t,
    height: Math.round(size * 0.8)
  }));
}
Object.assign(__ds_scope, { Wordmark });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Wordmark.jsx", error: String((e && e.message) || e) }); }

// components/display/Badge.jsx
try { (() => {
const T = {
  neutral: ['var(--paper-2)', 'var(--fg-2)'],
  accent: ['var(--accent-soft)', 'var(--accent-strong)'],
  soon: ['transparent', 'var(--fg-3)'],
  success: ['var(--success-50)', 'var(--success)'],
  warning: ['var(--warning-50)', 'var(--warning)'],
  inverse: ['var(--charcoal)', 'var(--paper-1)']
};
function Badge({
  children,
  tone = 'neutral',
  style
}) {
  const [bg, fg] = T[tone] || T.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 22,
      padding: '0 9px',
      borderRadius: 'var(--radius-pill)',
      background: bg,
      color: fg,
      boxShadow: tone === 'soon' ? 'inset 0 0 0 1px var(--warm-gray)' : 'none',
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      fontWeight: 500,
      letterSpacing: '.06em',
      textTransform: 'uppercase',
      whiteSpace: 'nowrap',
      ...style
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Badge.jsx", error: String((e && e.message) || e) }); }

// components/display/MediaPlaceholder.jsx
try { (() => {
function MediaPlaceholder({
  label = '이미지',
  ratio,
  tone = 'paper',
  style
}) {
  const dark = tone === 'dark';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width: '100%',
      height: ratio ? undefined : '100%',
      aspectRatio: ratio,
      display: 'grid',
      placeItems: 'center',
      position: 'relative',
      background: dark ? '#2B2722' : 'var(--bg-sunken)',
      backgroundImage: 'repeating-linear-gradient(135deg, transparent 0 11px, ' + (dark ? 'rgba(255,255,255,.04)' : 'rgba(38,38,38,.04)') + ' 11px 12px)',
      ...style
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: dark ? 'rgba(245,243,237,.5)' : 'var(--fg-3)',
      padding: '0 12px',
      textAlign: 'center'
    }
  }, label));
}
Object.assign(__ds_scope, { MediaPlaceholder });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/MediaPlaceholder.jsx", error: String((e && e.message) || e) }); }

// components/display/ProductCard.jsx
try { (() => {
const {
  useState
} = React;
function ProductCard({
  eyebrow,
  title,
  body,
  media,
  status,
  cta,
  onClick,
  style
}) {
  const [hover, setHover] = useState(false);
  return /*#__PURE__*/React.createElement("article", {
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'flex',
      flexDirection: 'column',
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-sheet)',
      boxShadow: hover && onClick ? 'var(--shadow-lift)' : 'var(--shadow-paper)',
      cursor: onClick ? 'pointer' : 'default',
      transform: hover && onClick ? 'translateY(-2px)' : 'none',
      transition: 'box-shadow var(--dur-base) var(--ease-paper), transform var(--dur-base) var(--ease-paper)',
      overflow: 'hidden',
      ...style
    }
  }, media && /*#__PURE__*/React.createElement("div", {
    style: {
      aspectRatio: '4 / 3',
      background: 'var(--bg-sunken)',
      overflow: 'hidden'
    }
  }, media), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 10,
      padding: '20px 22px 22px',
      flex: 1
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      gap: 8
    }
  }, eyebrow && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--fg-3)'
    }
  }, eyebrow), status === 'soon' && /*#__PURE__*/React.createElement(__ds_scope.Badge, {
    tone: "soon"
  }, "\uC900\uBE44 \uC911")), /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: '-0.015em',
      lineHeight: 1.3
    }
  }, title), body && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 15,
      lineHeight: 1.65,
      color: 'var(--fg-2)'
    }
  }, body), cta && /*#__PURE__*/React.createElement("span", {
    style: {
      marginTop: 'auto',
      paddingTop: 8,
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      fontSize: 14,
      fontWeight: 600
    }
  }, cta, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "arrow-right",
    size: 16,
    style: {
      transform: hover ? 'translateX(3px)' : 'none',
      transition: 'transform var(--dur-fast) var(--ease-paper)'
    }
  }))));
}
Object.assign(__ds_scope, { ProductCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/ProductCard.jsx", error: String((e && e.message) || e) }); }

// components/display/SectionHeader.jsx
try { (() => {
function SectionHeader({
  index,
  eyebrow,
  title,
  body,
  align = 'left',
  size = 'lg',
  tone = 'ink',
  style
}) {
  const inv = tone === 'inverse';
  const fs = {
    xl: 'var(--text-display)',
    lg: 'var(--text-h1)',
    md: 'var(--text-h2)'
  }[size];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 20,
      alignItems: align === 'center' ? 'center' : 'flex-start',
      textAlign: align,
      maxWidth: align === 'center' ? 760 : 680,
      marginInline: align === 'center' ? 'auto' : 0,
      ...style
    }
  }, (index || eyebrow) && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      gap: 12,
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: inv ? 'var(--warm-gray)' : 'var(--fg-3)'
    }
  }, index && /*#__PURE__*/React.createElement("span", null, index), index && eyebrow && /*#__PURE__*/React.createElement("span", null, "\u2014"), eyebrow && /*#__PURE__*/React.createElement("span", null, eyebrow)), /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 'clamp(32px, 6vw, ' + fs + ')',
      lineHeight: 'var(--leading-tight)',
      fontWeight: 600,
      letterSpacing: 'var(--tracking-display)',
      color: inv ? 'var(--paper-1)' : 'var(--fg-1)',
      textWrap: 'balance'
    }
  }, title), body && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      fontSize: 'var(--text-lg)',
      lineHeight: 'var(--leading-body)',
      color: inv ? 'var(--warm-gray)' : 'var(--fg-2)',
      maxWidth: 'var(--measure-text)',
      textWrap: 'pretty'
    }
  }, body));
}
Object.assign(__ds_scope, { SectionHeader });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/SectionHeader.jsx", error: String((e && e.message) || e) }); }

// components/display/StepIndicator.jsx
try { (() => {
function StepIndicator({
  steps = [],
  current = 0,
  style
}) {
  return /*#__PURE__*/React.createElement("ol", {
    style: {
      display: 'flex',
      gap: 0,
      margin: 0,
      padding: 0,
      listStyle: 'none',
      ...style
    }
  }, steps.map((s, i) => {
    const done = i < current,
      on = i === current;
    return /*#__PURE__*/React.createElement("li", {
      key: i,
      style: {
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        height: 2,
        background: done || on ? 'var(--charcoal)' : 'var(--paper-3)',
        transition: 'background var(--dur-base) var(--ease-paper)'
      }
    }), /*#__PURE__*/React.createElement("span", {
      style: {
        display: 'flex',
        gap: 8,
        alignItems: 'baseline',
        paddingRight: 12
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        letterSpacing: '.08em',
        color: on ? 'var(--fg-1)' : 'var(--fg-3)'
      }
    }, String(i + 1).padStart(2, '0')), /*#__PURE__*/React.createElement("span", {
      style: {
        fontSize: 13,
        fontWeight: on ? 600 : 400,
        color: on || done ? 'var(--fg-1)' : 'var(--fg-3)',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }, s)));
  }));
}
Object.assign(__ds_scope, { StepIndicator });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/StepIndicator.jsx", error: String((e && e.message) || e) }); }

// components/display/Tabs.jsx
try { (() => {
function Tabs({
  items = [],
  value,
  onChange,
  variant = 'underline',
  style
}) {
  if (variant === 'segmented') return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'inline-flex',
      padding: 4,
      gap: 2,
      borderRadius: 'var(--radius-pill)',
      background: 'var(--paper-2)',
      ...style
    }
  }, items.map(it => {
    const on = it.id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(it.id),
      style: {
        height: 36,
        padding: '0 16px',
        border: 0,
        borderRadius: 'var(--radius-pill)',
        background: on ? 'var(--surface-sheet)' : 'transparent',
        boxShadow: on ? 'var(--shadow-paper)' : 'none',
        fontFamily: 'var(--font-sans)',
        fontSize: 14,
        fontWeight: on ? 600 : 500,
        color: on ? 'var(--fg-1)' : 'var(--fg-2)',
        cursor: 'pointer',
        transition: 'all var(--dur-fast) var(--ease-paper)'
      }
    }, it.label);
  }));
  return /*#__PURE__*/React.createElement("div", {
    role: "tablist",
    style: {
      display: 'flex',
      gap: 28,
      borderBottom: '1px solid var(--border-hairline)',
      ...style
    }
  }, items.map(it => {
    const on = it.id === value;
    return /*#__PURE__*/React.createElement("button", {
      key: it.id,
      role: "tab",
      "aria-selected": on,
      onClick: () => onChange && onChange(it.id),
      style: {
        padding: '12px 0',
        marginBottom: -1,
        border: 0,
        borderBottom: '2px solid ' + (on ? 'var(--charcoal)' : 'transparent'),
        background: 'transparent',
        fontFamily: 'var(--font-sans)',
        fontSize: 15,
        fontWeight: on ? 600 : 500,
        color: on ? 'var(--fg-1)' : 'var(--fg-3)',
        cursor: 'pointer'
      }
    }, it.label);
  }));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Tabs.jsx", error: String((e && e.message) || e) }); }

// components/display/Tag.jsx
try { (() => {
const {
  useState
} = React;
function Tag({
  children,
  selected,
  onClick,
  onRemove,
  style
}) {
  const [hover, setHover] = useState(false);
  return /*#__PURE__*/React.createElement("span", {
    role: onClick ? 'button' : undefined,
    tabIndex: onClick ? 0 : undefined,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 6,
      height: 34,
      padding: onRemove ? '0 8px 0 14px' : '0 14px',
      borderRadius: 'var(--radius-pill)',
      fontSize: 14,
      background: selected ? 'var(--charcoal)' : hover && onClick ? 'var(--paper-2)' : 'var(--surface-card)',
      color: selected ? 'var(--paper-1)' : 'var(--fg-1)',
      boxShadow: selected ? 'none' : 'inset 0 0 0 1px var(--border-default)',
      cursor: onClick ? 'pointer' : 'default',
      transition: 'background var(--dur-fast) var(--ease-paper)',
      ...style
    }
  }, children, onRemove && /*#__PURE__*/React.createElement("button", {
    "aria-label": "\uC0AD\uC81C",
    onClick: e => {
      e.stopPropagation();
      onRemove();
    },
    style: {
      border: 0,
      background: 'transparent',
      color: 'inherit',
      padding: 2,
      display: 'grid',
      cursor: 'pointer'
    }
  }, /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "x",
    size: 14
  })));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/display/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Dialog.jsx
try { (() => {
const {
  useEffect
} = React;
function Dialog({
  open,
  onClose,
  title,
  children,
  actions,
  width = 440
}) {
  useEffect(() => {
    if (!open) return;
    const k = e => e.key === 'Escape' && onClose && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);
  if (!open) return null;
  return /*#__PURE__*/React.createElement("div", {
    onClick: onClose,
    style: {
      position: 'fixed',
      inset: 0,
      zIndex: 100,
      display: 'grid',
      placeItems: 'center',
      padding: 24,
      background: 'var(--overlay-scrim)',
      animation: 'hh-fade-up var(--dur-base) var(--ease-out)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    role: "dialog",
    "aria-modal": "true",
    "aria-label": typeof title === 'string' ? title : undefined,
    onClick: e => e.stopPropagation(),
    style: {
      width: '100%',
      maxWidth: width,
      background: 'var(--surface-card)',
      borderRadius: 'var(--radius-lg)',
      boxShadow: 'var(--shadow-object)',
      padding: '28px 28px 24px',
      display: 'flex',
      flexDirection: 'column',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: 16
    }
  }, /*#__PURE__*/React.createElement("h3", {
    style: {
      margin: 0,
      fontSize: 22,
      fontWeight: 600,
      letterSpacing: '-0.015em',
      lineHeight: 1.35
    }
  }, title), onClose && /*#__PURE__*/React.createElement(__ds_scope.IconButton, {
    icon: "x",
    label: "\uB2EB\uAE30",
    size: "sm",
    onClick: onClose,
    style: {
      marginTop: -4,
      marginRight: -8
    }
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 15,
      lineHeight: 1.7,
      color: 'var(--fg-2)'
    }
  }, children), actions && /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      justifyContent: 'flex-end',
      gap: 8,
      marginTop: 8
    }
  }, actions)));
}
Object.assign(__ds_scope, { Dialog });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Dialog.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Toast.jsx
try { (() => {
function Toast({
  message,
  icon = 'check',
  action,
  onAction,
  style
}) {
  return /*#__PURE__*/React.createElement("div", {
    role: "status",
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      minHeight: 48,
      padding: '0 8px 0 18px',
      borderRadius: 'var(--radius-pill)',
      background: 'var(--charcoal)',
      color: 'var(--paper-1)',
      boxShadow: 'var(--shadow-lift)',
      fontSize: 14,
      animation: 'hh-fade-up var(--dur-base) var(--ease-out)',
      paddingRight: action ? 8 : 20,
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 16
  }), /*#__PURE__*/React.createElement("span", null, message), action && /*#__PURE__*/React.createElement("button", {
    onClick: onAction,
    style: {
      height: 34,
      padding: '0 14px',
      border: 0,
      borderRadius: 999,
      background: 'rgba(255,255,255,.12)',
      color: 'inherit',
      fontFamily: 'inherit',
      fontSize: 13,
      fontWeight: 600,
      cursor: 'pointer'
    }
  }, action));
}
Object.assign(__ds_scope, { Toast });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Toast.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Tooltip.jsx
try { (() => {
const {
  useState
} = React;
function Tooltip({
  label,
  children,
  placement = 'top'
}) {
  const [show, setShow] = useState(false);
  const pos = placement === 'bottom' ? {
    top: 'calc(100% + 8px)'
  } : {
    bottom: 'calc(100% + 8px)'
  };
  return /*#__PURE__*/React.createElement("span", {
    onMouseEnter: () => setShow(true),
    onMouseLeave: () => setShow(false),
    onFocus: () => setShow(true),
    onBlur: () => setShow(false),
    style: {
      position: 'relative',
      display: 'inline-flex'
    }
  }, children, /*#__PURE__*/React.createElement("span", {
    role: "tooltip",
    style: {
      position: 'absolute',
      left: '50%',
      ...pos,
      transform: 'translateX(-50%) translateY(' + (show ? 0 : 4) + 'px)',
      opacity: show ? 1 : 0,
      pointerEvents: 'none',
      whiteSpace: 'nowrap',
      padding: '6px 10px',
      borderRadius: 'var(--radius-sm)',
      background: 'var(--charcoal)',
      color: 'var(--paper-1)',
      fontSize: 12,
      lineHeight: 1.4,
      transition: 'all var(--dur-fast) var(--ease-paper)',
      zIndex: 50
    }
  }, label));
}
Object.assign(__ds_scope, { Tooltip });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Tooltip.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  description,
  checked,
  onChange,
  disabled
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "checkbox",
    checked: !!checked,
    disabled: disabled,
    onChange: e => onChange && onChange(e.target.checked),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      marginTop: 2,
      flex: 'none',
      display: 'grid',
      placeItems: 'center',
      borderRadius: 4,
      border: '1.5px solid ' + (checked ? 'var(--charcoal)' : 'var(--warm-gray)'),
      background: checked ? 'var(--charcoal)' : 'var(--surface-sheet)',
      color: 'var(--paper-1)',
      transition: 'all var(--dur-fast) var(--ease-paper)'
    }
  }, checked && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 14
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: 'var(--fg-1)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--fg-3)',
      lineHeight: 1.5
    }
  }, description)));
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/ChoiceCard.jsx
try { (() => {
const {
  useState
} = React;
function ChoiceCard({
  title,
  description,
  meta,
  icon,
  selected,
  onClick,
  disabled,
  style
}) {
  const [hover, setHover] = useState(false);
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-pressed": !!selected,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
      position: 'relative',
      textAlign: 'left',
      display: 'flex',
      flexDirection: 'column',
      gap: 6,
      padding: '20px 20px 18px',
      background: selected ? 'var(--surface-sheet)' : 'var(--surface-card)',
      borderRadius: 'var(--radius-md)',
      border: 0,
      boxShadow: selected ? 'inset 0 0 0 1.5px var(--charcoal)' : hover ? 'inset 0 0 0 1px var(--warm-gray), var(--shadow-paper)' : 'inset 0 0 0 1px var(--border-hairline)',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1,
      fontFamily: 'var(--font-sans)',
      color: 'var(--fg-1)',
      transition: 'box-shadow var(--dur-fast) var(--ease-paper)',
      ...style
    }
  }, icon && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: icon,
    size: 22,
    style: {
      marginBottom: 10,
      color: 'var(--fg-2)'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 17,
      fontWeight: 600,
      letterSpacing: '-0.01em'
    }
  }, title), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      lineHeight: 1.55,
      color: 'var(--fg-2)'
    }
  }, description), meta && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      color: 'var(--fg-3)',
      marginTop: 6
    }
  }, meta), /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      top: 16,
      right: 16,
      width: 22,
      height: 22,
      borderRadius: '50%',
      display: 'grid',
      placeItems: 'center',
      background: selected ? 'var(--charcoal)' : 'transparent',
      boxShadow: selected ? 'none' : 'inset 0 0 0 1.5px var(--warm-gray)',
      color: 'var(--paper-1)'
    }
  }, selected && /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "check",
    size: 13
  })));
}
Object.assign(__ds_scope, { ChoiceCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/ChoiceCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  description,
  checked,
  onChange,
  name,
  value,
  disabled
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'flex',
      gap: 12,
      alignItems: 'flex-start',
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1
    }
  }, /*#__PURE__*/React.createElement("input", {
    type: "radio",
    name: name,
    value: value,
    checked: !!checked,
    disabled: disabled,
    onChange: () => onChange && onChange(value),
    style: {
      position: 'absolute',
      opacity: 0,
      width: 0,
      height: 0
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      marginTop: 2,
      flex: 'none',
      display: 'grid',
      placeItems: 'center',
      borderRadius: '50%',
      border: '1.5px solid ' + (checked ? 'var(--charcoal)' : 'var(--warm-gray)'),
      background: 'var(--surface-sheet)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: '50%',
      background: 'var(--charcoal)',
      transform: checked ? 'scale(1)' : 'scale(0)',
      transition: 'transform var(--dur-fast) var(--ease-out)'
    }
  })), /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'flex',
      flexDirection: 'column'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15,
      color: 'var(--fg-1)'
    }
  }, label), description && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 13,
      color: 'var(--fg-3)',
      lineHeight: 1.5
    }
  }, description)));
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
const {
  useId
} = React;
function Label({
  label,
  optional,
  htmlFor
}) {
  if (!label) return null;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--fg-1)',
      display: 'flex',
      gap: 6
    }
  }, label, optional && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: 'var(--fg-3)'
    }
  }, "(\uC120\uD0DD)"));
}
function Hint({
  hint,
  error
}) {
  if (!hint && !error) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.5,
      color: error ? 'var(--danger)' : 'var(--fg-3)'
    }
  }, error || hint);
}
function Select({
  label,
  hint,
  optional,
  options = [],
  value,
  defaultValue,
  onChange,
  style
}) {
  const id = useId();
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      ...style
    }
  }, /*#__PURE__*/React.createElement(Label, {
    label: label,
    optional: optional,
    htmlFor: id
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: 'relative'
    }
  }, /*#__PURE__*/React.createElement("select", {
    id: id,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    style: {
      appearance: 'none',
      width: '100%',
      height: 'var(--control-lg)',
      padding: '0 44px 0 16px',
      background: 'var(--surface-sheet)',
      border: '1px solid var(--border-default)',
      borderRadius: 'var(--radius-sm)',
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: 'var(--fg-1)',
      cursor: 'pointer'
    }
  }, options.map(o => typeof o === 'string' ? /*#__PURE__*/React.createElement("option", {
    key: o
  }, o) : /*#__PURE__*/React.createElement("option", {
    key: o.value,
    value: o.value
  }, o.label))), /*#__PURE__*/React.createElement(__ds_scope.Icon, {
    name: "chevron-down",
    size: 18,
    style: {
      position: 'absolute',
      right: 16,
      top: '50%',
      marginTop: -9,
      pointerEvents: 'none',
      color: 'var(--fg-2)'
    }
  })), /*#__PURE__*/React.createElement(Hint, {
    hint: hint
  }));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  label,
  checked,
  onChange,
  disabled
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? .45 : 1
    }
  }, /*#__PURE__*/React.createElement("button", {
    type: "button",
    role: "switch",
    "aria-checked": !!checked,
    disabled: disabled,
    onClick: () => onChange && onChange(!checked),
    style: {
      width: 44,
      height: 26,
      padding: 3,
      borderRadius: 999,
      border: 0,
      background: checked ? 'var(--charcoal)' : 'var(--paper-3)',
      cursor: 'inherit',
      transition: 'background var(--dur-base) var(--ease-paper)'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      display: 'block',
      width: 20,
      height: 20,
      borderRadius: '50%',
      background: '#fff',
      boxShadow: '0 1px 3px rgba(0,0,0,.2)',
      transform: checked ? 'translateX(18px)' : 'none',
      transition: 'transform var(--dur-base) var(--ease-out)'
    }
  })), label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 15
    }
  }, label));
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextArea.jsx
try { (() => {
const {
  useState,
  useId
} = React;
function Label({
  label,
  optional,
  htmlFor
}) {
  if (!label) return null;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--fg-1)',
      display: 'flex',
      gap: 6
    }
  }, label, optional && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: 'var(--fg-3)'
    }
  }, "(\uC120\uD0DD)"));
}
function Hint({
  hint,
  error
}) {
  if (!hint && !error) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.5,
      color: error ? 'var(--danger)' : 'var(--fg-3)'
    }
  }, error || hint);
}
function TextArea({
  label,
  hint,
  error,
  optional,
  value,
  defaultValue,
  onChange,
  placeholder,
  rows = 5,
  variant = 'default',
  maxLength,
  style
}) {
  const id = useId();
  const [focus, setFocus] = useState(false);
  const letter = variant === 'letter';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      ...style
    }
  }, /*#__PURE__*/React.createElement(Label, {
    label: label,
    optional: optional,
    htmlFor: id
  }), /*#__PURE__*/React.createElement("textarea", {
    id: id,
    rows: rows,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    placeholder: placeholder,
    maxLength: maxLength,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      resize: 'vertical',
      padding: letter ? '24px 28px' : '14px 16px',
      background: 'var(--surface-sheet)',
      borderRadius: letter ? 'var(--radius-sheet)' : 'var(--radius-sm)',
      border: '1px solid ' + (error ? 'var(--danger)' : focus ? 'var(--charcoal)' : letter ? 'var(--border-hairline)' : 'var(--border-default)'),
      outline: 0,
      boxShadow: letter ? 'var(--shadow-paper)' : 'none',
      fontFamily: letter ? 'var(--font-letter)' : 'var(--font-sans)',
      fontSize: letter ? 18 : 16,
      lineHeight: letter ? 'var(--leading-letter)' : 1.6,
      color: 'var(--fg-1)',
      backgroundImage: letter ? 'repeating-linear-gradient(transparent 0 35px, rgba(38,38,38,.08) 35px 36px)' : undefined,
      backgroundPosition: '0 22px'
    }
  }), /*#__PURE__*/React.createElement(Hint, {
    hint: hint,
    error: error
  }));
}
Object.assign(__ds_scope, { TextArea });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextArea.jsx", error: String((e && e.message) || e) }); }

// components/forms/TextField.jsx
try { (() => {
const {
  useState,
  useId
} = React;
function Label({
  label,
  optional,
  htmlFor
}) {
  if (!label) return null;
  return /*#__PURE__*/React.createElement("label", {
    htmlFor: htmlFor,
    style: {
      fontSize: 14,
      fontWeight: 600,
      color: 'var(--fg-1)',
      display: 'flex',
      gap: 6
    }
  }, label, optional && /*#__PURE__*/React.createElement("span", {
    style: {
      fontWeight: 400,
      color: 'var(--fg-3)'
    }
  }, "(\uC120\uD0DD)"));
}
function Hint({
  hint,
  error
}) {
  if (!hint && !error) return null;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: 13,
      lineHeight: 1.5,
      color: error ? 'var(--danger)' : 'var(--fg-3)'
    }
  }, error || hint);
}
function TextField({
  label,
  hint,
  error,
  optional,
  value,
  defaultValue,
  onChange,
  placeholder,
  type = 'text',
  disabled,
  maxLength,
  suffix,
  style
}) {
  const id = useId();
  const [focus, setFocus] = useState(false);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      ...style
    }
  }, /*#__PURE__*/React.createElement(Label, {
    label: label,
    optional: optional,
    htmlFor: id
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      alignItems: 'center',
      height: 'var(--control-lg)',
      padding: '0 16px',
      background: 'var(--surface-sheet)',
      borderRadius: 'var(--radius-sm)',
      border: '1px solid ' + (error ? 'var(--danger)' : focus ? 'var(--charcoal)' : 'var(--border-default)'),
      opacity: disabled ? .5 : 1,
      transition: 'border-color var(--dur-fast) var(--ease-paper)'
    }
  }, /*#__PURE__*/React.createElement("input", {
    id: id,
    type: type,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    placeholder: placeholder,
    disabled: disabled,
    maxLength: maxLength,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      flex: 1,
      minWidth: 0,
      border: 0,
      outline: 0,
      background: 'transparent',
      fontFamily: 'var(--font-sans)',
      fontSize: 16,
      color: 'var(--fg-1)'
    }
  }), suffix && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: 14,
      color: 'var(--fg-3)',
      marginLeft: 8
    }
  }, suffix)), /*#__PURE__*/React.createElement(Hint, {
    hint: hint,
    error: error
  }));
}
Object.assign(__ds_scope, { TextField });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/TextField.jsx", error: String((e && e.message) || e) }); }

// components/objects/Candle.jsx
try { (() => {
function Candle({
  lit = true,
  color = 'var(--wax)',
  height = 64,
  onClick,
  label = '촛불'
}) {
  const w = Math.max(8, Math.round(height / 7));
  return /*#__PURE__*/React.createElement("button", {
    type: "button",
    "aria-label": label + (lit ? ' — 켜짐' : ' — 꺼짐'),
    "aria-pressed": !lit,
    onClick: onClick,
    style: {
      position: 'relative',
      width: w + 16,
      height: height + 40,
      padding: 0,
      border: 0,
      background: 'transparent',
      cursor: onClick ? 'pointer' : 'default',
      display: 'flex',
      alignItems: 'flex-end',
      justifyContent: 'center'
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: '50%',
      bottom: height + 2,
      width: 1.5,
      height: 8,
      background: '#3a3530',
      transform: 'translateX(-50%)',
      borderRadius: 1
    }
  }), lit && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: '50%',
      bottom: height + 7,
      width: w * 1.3,
      height: w * 2.6,
      borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
      transformOrigin: '50% 100%',
      background: 'radial-gradient(ellipse at 50% 70%, var(--flame-core) 0 30%, var(--flame) 60%, rgba(242,184,75,0) 100%)',
      boxShadow: '0 0 18px 6px rgba(242,184,75,.35)',
      animation: 'hh-flicker 1.6s ease-in-out infinite'
    }
  }), !lit && /*#__PURE__*/React.createElement("span", {
    style: {
      position: 'absolute',
      left: '50%',
      bottom: height + 10,
      width: 10,
      height: 16,
      borderRadius: '50%',
      background: 'rgba(140,136,128,.35)',
      filter: 'blur(3px)',
      animation: 'hh-smoke 1.4s ease-out forwards'
    }
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      width: w,
      height,
      background: color,
      borderRadius: '2px 2px 1px 1px',
      boxShadow: 'inset -2px 0 0 rgba(0,0,0,.06), inset 2px 0 0 rgba(255,255,255,.4)'
    }
  }));
}
Object.assign(__ds_scope, { Candle });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/objects/Candle.jsx", error: String((e && e.message) || e) }); }

// components/objects/DateStamp.jsx
try { (() => {
function DateStamp({
  date,
  label,
  size = 'md',
  tone = 'ink',
  style
}) {
  const big = size === 'lg';
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'inline-flex',
      flexDirection: 'column',
      gap: 4,
      color: tone === 'inverse' ? 'var(--paper-1)' : 'var(--fg-1)',
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 11,
      letterSpacing: '.08em',
      textTransform: 'uppercase',
      opacity: .6
    }
  }, label), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: big ? 44 : 15,
      letterSpacing: big ? '-0.03em' : '.02em',
      lineHeight: 1
    }
  }, date));
}
Object.assign(__ds_scope, { DateStamp });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/objects/DateStamp.jsx", error: String((e && e.message) || e) }); }

// components/objects/FlipCard.jsx
try { (() => {
function FlipCard({
  flipped,
  front,
  back,
  width = 360,
  height = 480,
  onTransitionEnd,
  style
}) {
  const face = {
    position: 'absolute',
    inset: 0,
    backfaceVisibility: 'hidden',
    WebkitBackfaceVisibility: 'hidden',
    borderRadius: 'var(--radius-md)',
    overflow: 'hidden',
    boxShadow: 'var(--shadow-object)'
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      width,
      height,
      maxWidth: '100%',
      perspective: 1600,
      ...style
    }
  }, /*#__PURE__*/React.createElement("div", {
    onTransitionEnd: onTransitionEnd,
    style: {
      position: 'relative',
      width: '100%',
      height: '100%',
      transformStyle: 'preserve-3d',
      transform: flipped ? 'rotateY(180deg)' : 'none',
      transition: 'transform var(--dur-flip) var(--ease-turn)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: face
  }, front), /*#__PURE__*/React.createElement("div", {
    style: {
      ...face,
      transform: 'rotateY(180deg)'
    }
  }, back)));
}
Object.assign(__ds_scope, { FlipCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/objects/FlipCard.jsx", error: String((e && e.message) || e) }); }

// components/objects/LetterSheet.jsx
try { (() => {
const PAPER = {
  plain: '#FFFFFF',
  ivory: 'var(--paper-0)',
  kraft: '#D8BF98'
};
function LetterSheet({
  to,
  from,
  date,
  children,
  stationery = 'plain',
  lined = false,
  style
}) {
  return /*#__PURE__*/React.createElement("article", {
    style: {
      background: PAPER[stationery] || PAPER.plain,
      borderRadius: 'var(--radius-sheet)',
      boxShadow: 'var(--shadow-lift)',
      padding: 'clamp(28px,5vw,56px) clamp(24px,5vw,56px)',
      color: 'var(--charcoal)',
      fontFamily: 'var(--font-letter)',
      fontSize: 18,
      lineHeight: 'var(--leading-letter)',
      backgroundImage: lined ? 'repeating-linear-gradient(transparent 0 35px, rgba(38,38,38,.08) 35px 36px)' : undefined,
      ...style
    }
  }, date && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: 'var(--font-mono)',
      fontSize: 12,
      letterSpacing: '.08em',
      color: 'var(--fg-3)',
      marginBottom: 20
    }
  }, date), to && /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: 16
    }
  }, to), /*#__PURE__*/React.createElement("div", {
    style: {
      whiteSpace: 'pre-line',
      maxWidth: 'var(--measure-letter)',
      textWrap: 'pretty'
    }
  }, children), from && /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 28,
      textAlign: 'right'
    }
  }, from));
}
Object.assign(__ds_scope, { LetterSheet });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/objects/LetterSheet.jsx", error: String((e && e.message) || e) }); }

// ui_kits/create/Steps.jsx
try { (() => {
(() => {
  const {
    ChoiceCard,
    TextField,
    TextArea,
    Select,
    Checkbox,
    Radio,
    Tabs,
    Candle,
    LetterSheet,
    MediaPlaceholder,
    Badge
  } = window.HumanHoursDesignSystem_479b56;
  const OCC = [['birthday', 'cake', '생일', '나이별 촛불, 소원, 생일 편지'], ['anniversary', 'heart', '연애·결혼기념일', '함께한 시간, 두 사람의 사진'], ['milestone', 'award', '취업·합격·승진', '축하 오브젝트, 전광판, 응원'], ['newstart', 'graduation-cap', '졸업·새로운 시작', '편지, 추억, 앞으로의 응원'], ['thanks', 'sparkles', '감사·응원', '맞춤 장면, 메시지, 작은 선물']];
  const grid = {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill,minmax(200px,1fr))',
    gap: 12
  };
  const H = ({
    t,
    b
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      display: 'flex',
      flexDirection: 'column',
      gap: 8,
      marginBottom: 8
    }
  }, /*#__PURE__*/React.createElement("h2", {
    style: {
      margin: 0,
      fontSize: 30,
      fontWeight: 600,
      letterSpacing: 'var(--tracking-heading)'
    }
  }, t), b && /*#__PURE__*/React.createElement("p", {
    style: {
      margin: 0,
      color: 'var(--fg-2)'
    }
  }, b));
  function StepOccasion({
    v,
    set
  }) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(H, {
      t: "\uC5B4\uB5A4 \uB0A0\uC744 \uAE30\uB150\uD560\uAE4C\uC694?"
    }), /*#__PURE__*/React.createElement("div", {
      style: grid
    }, OCC.map(([id, ic, t, d]) => /*#__PURE__*/React.createElement(ChoiceCard, {
      key: id,
      icon: ic,
      title: t,
      description: d,
      selected: v.occasion === id,
      onClick: () => set({
        occasion: id
      })
    }))), /*#__PURE__*/React.createElement(TextField, {
      label: "\uBC1B\uB294 \uC0AC\uB78C \uC774\uB984",
      value: v.to,
      onChange: e => set({
        to: e.target.value
      }),
      placeholder: "\uC9C0\uC724",
      style: {
        maxWidth: 360
      }
    }));
  }
  function StepDetails({
    v,
    set
  }) {
    const bday = v.occasion === 'birthday';
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(H, {
      t: "\uD544\uC694\uD55C \uAC83\uB9CC \uC54C\uB824 \uC8FC\uC138\uC694.",
      b: "\uBAA8\uB450 \uC120\uD0DD \uD56D\uBAA9\uC774\uC5D0\uC694. \uBE44\uC6CC \uB450\uC5B4\uB3C4 \uAD1C\uCC2E\uC544\uC694."
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(200px,1fr))',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement(TextField, {
      label: "\uB0A0\uC9DC",
      optional: true,
      value: v.date,
      onChange: e => set({
        date: e.target.value
      }),
      placeholder: "2026.11.28"
    }), bday ? /*#__PURE__*/React.createElement(TextField, {
      label: "\uB098\uC774",
      optional: true,
      suffix: "\uC0B4",
      value: v.age,
      onChange: e => set({
        age: e.target.value
      }),
      placeholder: "28"
    }) : /*#__PURE__*/React.createElement(TextField, {
      label: v.occasion === 'anniversary' ? '함께한 기간' : '성취한 일',
      optional: true,
      placeholder: v.occasion === 'anniversary' ? '3년' : '첫 출근'
    }), bday && /*#__PURE__*/React.createElement(Select, {
      label: "\uCD1B\uBD88",
      options: ['나이만큼', '숫자 촛불'],
      hint: "\uCD1B\uBD88\uC774 \uB9CE\uC73C\uBA74 \uC22B\uC790 \uCD1B\uBD88\uC774 \uC77D\uAE30 \uD3B8\uD574\uC694."
    })));
  }
  function StepFormat({
    v,
    set
  }) {
    const F = [['letter', 'mail', '편지만', '링크로 여는 한 장의 편지', 'Letter'], ['moment', 'flame', '인터랙티브 Moment', v.occasion === 'birthday' ? '촛불을 끄면 편지가 나타나요' : '맞춤 오브젝트 뒤에 편지', 'Moment → Letter'], ['room', 'door-open', 'Moment + Room', '편지 뒤에 둘러볼 공간까지', 'Moment → Letter → Room']];
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(H, {
      t: "\uC5B4\uB5BB\uAC8C \uC804\uD560\uAE4C\uC694?",
      b: "\uBC1B\uB294 \uC0AC\uB78C\uC740 \uCF00\uC774\uD06C \u2192 \uD3B8\uC9C0 \u2192 \uC120\uD0DD\uC801\uC73C\uB85C \uACF5\uAC04 \uC21C\uC11C\uB85C \uACBD\uD5D8\uD574\uC694."
    }), /*#__PURE__*/React.createElement("div", {
      style: grid
    }, F.map(([id, ic, t, d, m]) => /*#__PURE__*/React.createElement(ChoiceCard, {
      key: id,
      icon: ic,
      title: t,
      description: d,
      meta: m,
      selected: v.format === id,
      onClick: () => set({
        format: id
      })
    }))));
  }
  function StepTheme({
    v,
    set
  }) {
    const T = [['quiet', 'Quiet Room', '차분하고 사적인'], ['celebration', 'Celebration Room', '화려하고 유쾌한'], ['memory', 'Memory Room', '기록과 회상'], ['milestone', 'Milestone Room', '새로운 시작']];
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(H, {
      t: "\uACF5\uAC04\uC758 \uBD84\uC704\uAE30\uB97C \uACE8\uB77C \uC8FC\uC138\uC694.",
      b: "\uAE30\uBCF8\uAC12\uC73C\uB85C \uBC14\uB85C \uC644\uC131\uD560 \uC218 \uC788\uC5B4\uC694."
    }), /*#__PURE__*/React.createElement("div", {
      style: grid
    }, T.map(([id, t, d], i) => /*#__PURE__*/React.createElement("div", {
      key: id,
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        aspectRatio: '4 / 3',
        borderRadius: 'var(--radius-md)',
        background: 'var(--room-' + id + '-bg)',
        position: 'relative',
        overflow: 'hidden'
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        position: 'absolute',
        left: '50%',
        top: '40%',
        width: 28,
        height: 28,
        transform: 'translate(-50%,-50%)',
        borderRadius: '50%',
        background: 'var(--room-' + id + '-light)',
        boxShadow: '0 0 40px 12px var(--room-' + id + '-light)',
        opacity: .8
      }
    })), /*#__PURE__*/React.createElement(ChoiceCard, {
      title: t,
      description: d,
      meta: i > 1 ? '준비 중' : undefined,
      disabled: i > 1,
      selected: v.theme === id,
      onClick: () => set({
        theme: id
      })
    })))));
  }
  function StepLetter({
    v,
    set
  }) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(H, {
      t: "\uD3B8\uC9C0\uB97C \uC368 \uC8FC\uC138\uC694.",
      b: "\uD55C \uC904\uC774\uC5B4\uB3C4, \uC9C1\uC811 \uC4F4 \uB9C8\uC74C."
    }), /*#__PURE__*/React.createElement(TextArea, {
      variant: "letter",
      rows: 7,
      value: v.letter,
      onChange: e => set({
        letter: e.target.value
      }),
      placeholder: "\uD55C \uC904\uC774\uC5B4\uB3C4 \uCDA9\uBD84\uD574\uC694."
    }), v.format === 'room' && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Checkbox, {
      label: "\uD034\uC988 \uCD94\uAC00",
      description: "\uB450 \uC0AC\uB78C\uC758 \uAE30\uC5B5, \uC88B\uC544\uD558\uB294 \uAC83, \uBE48\uCE78 \uCC44\uC6B0\uAE30",
      checked: v.quiz,
      onChange: c => set({
        quiz: c
      })
    }), /*#__PURE__*/React.createElement(Checkbox, {
      label: "\uC120\uBB3C \uB9C1\uD06C",
      description: "\uB514\uC9C0\uD138 \uBA54\uC2DC\uC9C0, \uC774\uBBF8\uC9C0, \uC678\uBD80 \uC120\uBB3C \uB9C1\uD06C",
      checked: v.gift,
      onChange: c => set({
        gift: c
      })
    }), /*#__PURE__*/React.createElement(TextField, {
      label: "\uC804\uAD11\uD310 \uBB38\uAD6C",
      optional: true,
      value: v.board,
      onChange: e => set({
        board: e.target.value
      }),
      placeholder: "\uC0DD\uC77C \uCD95\uD558\uD574, \uC9C0\uC724"
    })));
  }
  function StepShare({
    v,
    set
  }) {
    return /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(H, {
      t: "\uB204\uAC00 \uBCFC \uC218 \uC788\uC744\uAE4C\uC694?",
      b: "\uB9C1\uD06C\uB294 \uCD94\uCE21\uD558\uAE30 \uC5B4\uB835\uAC8C \uB9CC\uB4E4\uC5B4\uC9C0\uACE0 \uAC80\uC0C9\uC5D4\uC9C4\uC5D0 \uB178\uCD9C\uB418\uC9C0 \uC54A\uC544\uC694."
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 14
      }
    }, /*#__PURE__*/React.createElement(Radio, {
      name: "scope",
      value: "private",
      label: "\uBC1B\uB294 \uC0AC\uB78C\uB9CC",
      description: "\uC811\uADFC \uCF54\uB4DC\uB85C \uD55C \uBC88 \uB354 \uBCF4\uD638\uD574\uC694",
      checked: v.scope === 'private',
      onChange: s => set({
        scope: s
      })
    }), /*#__PURE__*/React.createElement(Radio, {
      name: "scope",
      value: "link",
      label: "\uB9C1\uD06C\uAC00 \uC788\uB294 \uC0AC\uB78C",
      checked: v.scope === 'link',
      onChange: s => set({
        scope: s
      })
    })));
  }
  function Preview({
    v
  }) {
    const [mode, setMode] = React.useState('front');
    const n = Math.min(Number(v.age) || 5, 9);
    return /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 16
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("span", {
      className: "hh-label"
    }, "\uBC1B\uB294 \uC0AC\uB78C \uC2DC\uC810"), /*#__PURE__*/React.createElement(Tabs, {
      variant: "segmented",
      value: mode,
      onChange: setMode,
      items: [{
        id: 'front',
        label: '앞면'
      }, {
        id: 'back',
        label: '편지'
      }]
    })), mode === 'front' ? /*#__PURE__*/React.createElement("div", {
      style: {
        aspectRatio: '3 / 4',
        borderRadius: 'var(--radius-md)',
        boxShadow: 'var(--shadow-lift)',
        background: 'linear-gradient(180deg,var(--paper-0),var(--paper-2))',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'flex-end',
        alignItems: 'center',
        paddingBottom: 36
      }
    }, v.format === 'letter' ? /*#__PURE__*/React.createElement("div", {
      style: {
        alignSelf: 'stretch',
        flex: 1,
        display: 'grid',
        placeItems: 'center',
        fontSize: 14,
        color: 'var(--fg-3)'
      }
    }, "\uD3B8\uC9C0\uB9CC \uBCF4\uB0B4\uC694 \u2014 \uBC14\uB85C \uD3B8\uC9C0\uAC00 \uC5F4\uB824\uC694") : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        alignItems: 'flex-end',
        marginBottom: -4
      }
    }, Array.from({
      length: n
    }).map((_, i) => /*#__PURE__*/React.createElement(Candle, {
      key: i,
      height: 44
    }))), /*#__PURE__*/React.createElement("div", {
      style: {
        width: '78%',
        height: 96,
        borderRadius: '6px 6px 3px 3px',
        background: '#fff',
        boxShadow: 'var(--shadow-paper)',
        display: 'grid',
        placeItems: 'center',
        fontFamily: 'var(--font-letter)'
      }
    }, v.to || '이름'))) : /*#__PURE__*/React.createElement(LetterSheet, {
      date: v.date || undefined,
      to: (v.to || '이름') + '에게,',
      style: {
        minHeight: 300,
        fontSize: 16,
        padding: 28
      }
    }, v.letter || '편지 내용이 여기에 보여요.'), v.format === 'room' && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        alignItems: 'center',
        fontSize: 13,
        color: 'var(--fg-2)'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: "inverse"
    }, "Room"), v.theme === 'celebration' ? 'Celebration' : 'Quiet', " Room\uC774 \uD3B8\uC9C0 \uB4A4\uC5D0 \uC774\uC5B4\uC838\uC694"));
  }
  Object.assign(window, {
    StepOccasion,
    StepDetails,
    StepFormat,
    StepTheme,
    StepLetter,
    StepShare,
    CreatePreview: Preview
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/create/Steps.jsx", error: String((e && e.message) || e) }); }

// ui_kits/receive/Moment.jsx
try { (() => {
(() => {
  const {
    Button,
    Candle,
    FlipCard,
    LetterSheet,
    Dialog,
    Wordmark,
    IconButton
  } = window.HumanHoursDesignSystem_479b56;
  const Shell = ({
    children,
    dark
  }) => /*#__PURE__*/React.createElement("div", {
    style: {
      minHeight: '100vh',
      display: 'flex',
      flexDirection: 'column',
      background: dark ? 'var(--room-quiet-bg)' : 'var(--bg-page)',
      color: dark ? 'var(--paper-1)' : 'var(--fg-1)',
      transition: 'background var(--dur-slow) var(--ease-paper)'
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: 'var(--nav-height)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      padding: '0 24px'
    }
  }, /*#__PURE__*/React.createElement(Wordmark, {
    size: 16,
    tone: dark ? 'inverse' : 'ink'
  }), /*#__PURE__*/React.createElement(IconButton, {
    icon: "volume-x",
    label: "\uC18C\uB9AC \uCF1C\uAE30",
    size: "sm",
    variant: dark ? 'glass' : 'ghost'
  })), /*#__PURE__*/React.createElement("main", {
    style: {
      flex: 1,
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '24px 20px 56px',
      gap: 32,
      textAlign: 'center'
    }
  }, children));
  function Invite({
    data,
    onEnter
  }) {
    return /*#__PURE__*/React.createElement(Shell, null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        letterSpacing: '.08em',
        color: 'var(--fg-3)'
      }
    }, "BIRTHDAY \xB7 ", data.date), /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        fontSize: 'clamp(32px,6vw,56px)',
        fontWeight: 600,
        letterSpacing: 'var(--tracking-display)',
        lineHeight: 1.2,
        textWrap: 'balance'
      }
    }, data.to, "\uB2D8, ", data.from, "\uAC00 \uC900\uBE44\uD55C", /*#__PURE__*/React.createElement("br", null), "\uC0DD\uC77C \uCD95\uD558\uAC00 \uB3C4\uCC29\uD588\uC5B4\uC694."), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        color: 'var(--fg-2)'
      }
    }, "\uCC9C\uCC9C\uD788, \uB2F9\uC2E0\uC758 \uC18D\uB3C4\uB85C \uC5F4\uC5B4 \uBCF4\uC138\uC694."), /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      variant: "accent",
      iconRight: "arrow-right",
      onClick: onEnter
    }, "\uC785\uC7A5\uD558\uAE30"));
  }
  function Cake({
    data,
    onDone,
    onSkip
  }) {
    const n = 5;
    const [lit, setLit] = React.useState(Array(n).fill(true));
    const [ask, setAsk] = React.useState(false);
    const [listening, setListening] = React.useState(false);
    const [flipped, setFlipped] = React.useState(false);
    const out = lit.every(l => !l);
    const blowOne = () => setLit(a => {
      const i = a.indexOf(true);
      return i < 0 ? a : a.map((x, j) => j === i ? false : x);
    });
    React.useEffect(() => {
      const k = e => {
        if (e.code === 'Space') {
          e.preventDefault();
          blowOne();
        }
      };
      window.addEventListener('keydown', k);
      return () => window.removeEventListener('keydown', k);
    }, []);
    React.useEffect(() => {
      if (!listening) return;
      const t = setInterval(blowOne, 380);
      return () => clearInterval(t);
    }, [listening]);
    React.useEffect(() => {
      if (out) {
        setListening(false);
        const t = setTimeout(() => setFlipped(true), 700);
        return () => clearTimeout(t);
      }
    }, [out]);
    return /*#__PURE__*/React.createElement(Shell, null, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 10
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 'clamp(26px,4vw,36px)',
        fontWeight: 600,
        letterSpacing: 'var(--tracking-heading)'
      }
    }, flipped ? '당신에게 온 편지' : listening ? '후— 불어 보세요.' : '소원을 빌고, 후—.'), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--fg-3)'
      }
    }, flipped ? '' : '촛불을 누르거나 스페이스 키로도 끌 수 있어요.')), /*#__PURE__*/React.createElement(FlipCard, {
      flipped: flipped,
      width: 340,
      height: 440,
      onTransitionEnd: () => flipped && onDone(),
      front: /*#__PURE__*/React.createElement("div", {
        style: {
          height: '100%',
          background: 'linear-gradient(180deg,var(--paper-0),var(--paper-2))',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 44
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          gap: 14,
          alignItems: 'flex-end',
          marginBottom: -4
        }
      }, lit.map((l, i) => /*#__PURE__*/React.createElement(Candle, {
        key: i,
        lit: l,
        height: i % 2 ? 56 : 64,
        onClick: () => setLit(a => a.map((x, j) => j === i ? false : x))
      }))), /*#__PURE__*/React.createElement("div", {
        style: {
          width: '78%',
          height: 140,
          borderRadius: '8px 8px 4px 4px',
          background: 'var(--surface-sheet)',
          boxShadow: 'var(--shadow-lift)',
          display: 'grid',
          placeItems: 'center',
          fontFamily: 'var(--font-letter)',
          fontSize: 18
        }
      }, data.cakeText)),
      back: /*#__PURE__*/React.createElement("div", {
        style: {
          height: '100%',
          background: '#fff',
          padding: 32,
          textAlign: 'left',
          fontFamily: 'var(--font-letter)',
          fontSize: 17,
          lineHeight: 2
        }
      }, data.to, "\uC5D0\uAC8C,", /*#__PURE__*/React.createElement("br", null), "\u2026")
    }), !flipped && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      iconLeft: "mic",
      onClick: () => setAsk(true),
      disabled: listening
    }, listening ? '듣는 중…' : '마이크로 불기'), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: onSkip
    }, "\uBC14\uB85C \uD3B8\uC9C0 \uBCF4\uAE30")), /*#__PURE__*/React.createElement(Dialog, {
      open: ask,
      onClose: () => setAsk(false),
      title: "\uB9C8\uC774\uD06C\uB97C \uC0AC\uC6A9\uD560\uAE4C\uC694?",
      actions: /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Button, {
        variant: "ghost",
        size: "sm",
        onClick: () => setAsk(false)
      }, "\uD654\uBA74 \uB20C\uB7EC \uB044\uAE30"), /*#__PURE__*/React.createElement(Button, {
        size: "sm",
        iconLeft: "mic",
        onClick: () => {
          setAsk(false);
          setListening(true);
        }
      }, "\uB9C8\uC774\uD06C \uC0AC\uC6A9"))
    }, "\uBC14\uB78C \uC18C\uB9AC\uB97C \uBE0C\uB77C\uC6B0\uC800\uC5D0\uC11C \uBC14\uB85C \uAC10\uC9C0\uD574 \uCD1B\uBD88\uC744 \uAEBC\uC694. \uB179\uC74C \uD30C\uC77C\uC740 \uC800\uC7A5\uD558\uC9C0 \uC54A\uC544\uC694."));
  }
  function Letter({
    data,
    onRoom,
    onLater
  }) {
    return /*#__PURE__*/React.createElement(Shell, null, /*#__PURE__*/React.createElement(LetterSheet, {
      date: data.date,
      to: data.to + '에게,',
      from: '— ' + data.from + '가',
      style: {
        width: '100%',
        maxWidth: 560,
        textAlign: 'left',
        animation: 'hh-fade-up var(--dur-slow) var(--ease-out)'
      }
    }, data.letter), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--fg-2)'
      }
    }, data.from, "\uAC00 \uACF5\uAC04\uB3C4 \uD558\uB098 \uC900\uBE44\uD588\uC5B4\uC694."), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "accent",
      iconRight: "arrow-right",
      onClick: onRoom
    }, "\uC900\uBE44\uD55C \uACF5\uAC04 \uB458\uB7EC\uBCF4\uAE30"), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      onClick: onLater
    }, "\uB098\uC911\uC5D0 \uBCF4\uAE30"))));
  }
  Object.assign(window, {
    ReceiveShell: Shell,
    Invite,
    Cake,
    Letter
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/receive/Moment.jsx", error: String((e && e.message) || e) }); }

// ui_kits/receive/Room.jsx
try { (() => {
(() => {
  const {
    Button,
    IconButton,
    Dialog,
    LetterSheet,
    MediaPlaceholder,
    Tooltip,
    Badge,
    Wordmark,
    Toast,
    TextArea
  } = window.HumanHoursDesignSystem_479b56;
  function Room({
    data,
    onExit
  }) {
    const objs = [{
      id: 'letter',
      x: '22%',
      y: '58%',
      icon: 'mail',
      name: '봉투',
      title: '하은의 편지',
      kind: 'letter',
      body: '지윤아 생일 축하해! 다음엔 꼭 같이 케이크 먹자.'
    }, {
      id: 'photo',
      x: '50%',
      y: '38%',
      icon: 'image',
      name: '액자',
      title: '2024.08 — 제주',
      kind: 'photo'
    }, {
      id: 'quiz',
      x: '76%',
      y: '62%',
      icon: 'circle-help',
      name: '메모',
      title: '우리가 처음 만난 곳은?',
      kind: 'quiz'
    }];
    const [found, setFound] = React.useState([]);
    const [open, setOpen] = React.useState(null);
    const [hint, setHint] = React.useState(false);
    const [gift, setGift] = React.useState(false);
    const discover = o => {
      setOpen(o);
      if (!found.includes(o.id)) setFound(f => [...f, o.id]);
    };
    const giftReady = found.length >= 2;
    return /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: '100vh',
        background: 'var(--room-quiet-bg)',
        color: 'var(--paper-1)',
        display: 'flex',
        flexDirection: 'column'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        height: 'var(--nav-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement(Wordmark, {
      size: 16,
      tone: "inverse"
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        alignItems: 'center',
        gap: 8
      }
    }, /*#__PURE__*/React.createElement("span", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        color: 'var(--warm-gray)'
      }
    }, "\uBC1C\uACAC ", found.length, " / ", objs.length), /*#__PURE__*/React.createElement(Tooltip, {
      label: "\uD78C\uD2B8 \uBCF4\uAE30",
      placement: "bottom"
    }, /*#__PURE__*/React.createElement(IconButton, {
      icon: "lightbulb",
      label: "\uD78C\uD2B8",
      variant: "glass",
      size: "sm",
      onClick: () => setHint(h => !h)
    })), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "inverse",
      iconRight: "door-open",
      onClick: onExit
    }, "\uBC29 \uB098\uC11C\uAE30"))), /*#__PURE__*/React.createElement("div", {
      style: {
        flex: 1,
        position: 'relative',
        margin: '0 24px 24px',
        borderRadius: 'var(--radius-sheet)',
        overflow: 'hidden',
        minHeight: 480
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: '50%',
        top: '-20%',
        width: '60%',
        aspectRatio: '1',
        transform: 'translateX(-50%)',
        borderRadius: '50%',
        background: 'radial-gradient(circle, var(--room-quiet-light) 0%, transparent 60%)',
        opacity: .3
      }
    }), /*#__PURE__*/React.createElement(MediaPlaceholder, {
      tone: "dark",
      label: "Quiet Room \u2014 \uCC3D\uAC00 \xB7 \uD14C\uC774\uBE14 \xB7 \uC870\uBA85 (3D)",
      style: {
        background: 'transparent'
      }
    }), objs.map(o => {
      const got = found.includes(o.id);
      return /*#__PURE__*/React.createElement("button", {
        key: o.id,
        onClick: () => discover(o),
        "aria-label": o.name,
        style: {
          position: 'absolute',
          left: o.x,
          top: o.y,
          transform: 'translate(-50%,-50%)',
          width: 64,
          height: 64,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,.5)',
          background: got ? 'rgba(243,217,164,.25)' : 'rgba(255,255,255,.1)',
          backdropFilter: 'blur(12px)',
          color: 'var(--paper-1)',
          cursor: 'pointer',
          display: 'grid',
          placeItems: 'center',
          boxShadow: hint && !got ? '0 0 0 8px rgba(243,217,164,.25), 0 0 32px rgba(243,217,164,.6)' : 'none',
          transition: 'all var(--dur-base) var(--ease-paper)'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          width: 22,
          height: 22,
          display: 'block',
          background: 'currentColor',
          WebkitMask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + o.icon + '.svg) center/contain no-repeat',
          mask: 'url(https://unpkg.com/lucide-static@0.460.0/icons/' + o.icon + '.svg) center/contain no-repeat'
        }
      }));
    }), giftReady && /*#__PURE__*/React.createElement("button", {
      onClick: () => setGift(true),
      style: {
        position: 'absolute',
        left: '50%',
        bottom: 32,
        transform: 'translateX(-50%)',
        animation: 'hh-fade-up var(--dur-slow) var(--ease-out)',
        border: 0,
        background: 'transparent',
        cursor: 'pointer'
      }
    }, /*#__PURE__*/React.createElement(Badge, {
      tone: "inverse",
      style: {
        height: 36,
        padding: '0 16px',
        fontSize: 12,
        background: 'var(--room-quiet-light)',
        color: 'var(--charcoal)'
      }
    }, "\uC120\uBB3C \uC0C1\uC790\uAC00 \uB098\uD0C0\uB0AC\uC5B4\uC694 \u2014 \uC5F4\uAE30")), hint && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: 24,
        bottom: 24,
        fontSize: 13,
        color: 'var(--room-quiet-light)'
      }
    }, "\uBE5B\uB098\uB294 \uACF3\uC744 \uB20C\uB7EC \uBCF4\uC138\uC694. \uAC74\uB108\uB6F0\uACE0 \uBC14\uB85C \uBC29\uC744 \uB098\uC11C\uB3C4 \uAD1C\uCC2E\uC544\uC694.")), /*#__PURE__*/React.createElement(Dialog, {
      open: !!open,
      onClose: () => setOpen(null),
      title: open && open.title,
      width: 480,
      actions: /*#__PURE__*/React.createElement(Button, {
        size: "sm",
        onClick: () => setOpen(null)
      }, "\uB2EB\uAE30")
    }, open && open.kind === 'letter' && /*#__PURE__*/React.createElement(LetterSheet, {
      from: "\u2014 \uD558\uC740"
    }, open.body), open && open.kind === 'photo' && /*#__PURE__*/React.createElement(MediaPlaceholder, {
      ratio: "4 / 3",
      label: "\uC0AC\uC9C4 \u2014 \uBCF4\uB0B4\uB294 \uC0AC\uB78C\uC774 \uC62C\uB9B0 \uC774\uBBF8\uC9C0"
    }), open && open.kind === 'quiz' && /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 8,
        flexWrap: 'wrap'
      }
    }, ['학교 도서관', '동네 카페', '여름 캠프'].map(a => /*#__PURE__*/React.createElement(Button, {
      key: a,
      size: "sm",
      variant: "secondary",
      onClick: () => setOpen(null)
    }, a)), /*#__PURE__*/React.createElement("div", {
      style: {
        width: '100%',
        fontSize: 13,
        color: 'var(--fg-3)',
        marginTop: 4
      }
    }, "\uC815\uB2F5\uC774 \uC544\uB2C8\uC5B4\uB3C4 \uB2E4\uC74C\uC73C\uB85C \uB118\uC5B4\uAC00\uC694."))), /*#__PURE__*/React.createElement(Dialog, {
      open: gift,
      onClose: () => setGift(false),
      title: "\uBBFC\uC11C\uAC00 \uC900\uBE44\uD55C \uC120\uBB3C",
      actions: /*#__PURE__*/React.createElement(Button, {
        size: "sm",
        iconRight: "external-link",
        onClick: () => setGift(false)
      }, "\uC120\uBB3C \uBCF4\uB7EC \uAC00\uAE30")
    }, /*#__PURE__*/React.createElement(MediaPlaceholder, {
      ratio: "16 / 9",
      label: "\uC120\uBB3C \uC774\uBBF8\uC9C0 / \uC678\uBD80 \uB9C1\uD06C"
    })));
  }
  function Board({
    data,
    onReplay
  }) {
    const [toast, setToast] = React.useState(null);
    const [reply, setReply] = React.useState(false);
    const flash = m => {
      setToast(m);
      setTimeout(() => setToast(null), 2000);
    };
    return /*#__PURE__*/React.createElement("div", {
      style: {
        minHeight: '100vh',
        background: 'var(--surface-inverse)',
        color: 'var(--paper-1)',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '64px 20px',
        gap: 36,
        position: 'relative'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        letterSpacing: '.08em',
        color: 'var(--room-quiet-light)'
      }
    }, data.date), /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        fontSize: 'clamp(44px,9vw,112px)',
        fontWeight: 600,
        letterSpacing: '-0.03em',
        lineHeight: 1.05,
        textShadow: '0 0 40px rgba(243,217,164,.35)'
      }
    }, "\uC0DD\uC77C \uCD95\uD558\uD574,", /*#__PURE__*/React.createElement("br", null), data.to), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        maxWidth: '28em',
        fontFamily: 'var(--font-letter)',
        fontSize: 20,
        lineHeight: 1.9,
        color: 'var(--paper-2)'
      }
    }, "\uC62C\uD574\uB3C4, \uADF8\uB2E4\uC74C \uD574\uC5D0\uB3C4 \uB108\uC758 \uB0A0\uC744 \uD568\uAED8 \uAE30\uC5B5\uD560\uAC8C."), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--warm-gray)'
      }
    }, "\uBBFC\uC11C \xB7 \uD558\uC740 \xB7 \uB3C4\uC724 \xB7 \uC11C\uC9C4"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 10,
        flexWrap: 'wrap',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "inverse",
      iconLeft: "download",
      onClick: () => flash('이미지로 저장했어요')
    }, "\uC800\uC7A5"), /*#__PURE__*/React.createElement(Button, {
      variant: "secondary",
      style: {
        color: 'var(--paper-1)',
        borderColor: 'rgba(245,243,237,.5)'
      },
      iconLeft: "pen-line",
      onClick: () => setReply(true)
    }, "\uB2F5\uC7A5\uD558\uAE30"), /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      style: {
        color: 'var(--paper-1)'
      },
      onClick: onReplay
    }, "\uB098\uAC00\uAE30")), /*#__PURE__*/React.createElement("a", {
      href: "../create/index.html",
      style: {
        fontSize: 13,
        color: 'var(--warm-gray)'
      }
    }, "\uC0C8 \uCD95\uD558 \uB9CC\uB4E4\uAE30"), /*#__PURE__*/React.createElement(Dialog, {
      open: reply,
      onClose: () => setReply(false),
      title: data.from + '에게 답장',
      actions: /*#__PURE__*/React.createElement(Button, {
        size: "sm",
        onClick: () => {
          setReply(false);
          flash('답장을 보냈어요');
        }
      }, "\uBCF4\uB0B4\uAE30")
    }, /*#__PURE__*/React.createElement(TextArea, {
      variant: "letter",
      rows: 4,
      placeholder: "\uD55C \uC904\uC774\uC5B4\uB3C4 \uCDA9\uBD84\uD574\uC694."
    })), toast && /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'fixed',
        bottom: 24,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center'
      }
    }, /*#__PURE__*/React.createElement(Toast, {
      message: toast,
      style: {
        background: 'var(--paper-1)',
        color: 'var(--charcoal)'
      }
    })));
  }
  Object.assign(window, {
    Room,
    Board
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/receive/Room.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Closing.jsx
try { (() => {
(() => {
  const {
    Button,
    ProductCard,
    MediaPlaceholder,
    SectionHeader,
    StepIndicator,
    DateStamp,
    Wordmark,
    Badge
  } = window.HumanHoursDesignSystem_479b56;
  const wrap = {
    padding: 'var(--space-10) clamp(20px,4vw,48px)',
    maxWidth: 'var(--container-max)',
    margin: '0 auto'
  };
  function Occasions({
    onPick
  }) {
    const items = [['Birthday', '생일', '나이별 촛불, 소원, 생일 편지'], ['Anniversary', '연애·결혼기념일', '함께한 시간, 두 사람의 사진, 기념 편지'], ['Milestone', '취업·합격·승진', '축하 오브젝트, 전광판, 응원 메시지'], ['New start', '졸업·새로운 시작', '편지, 추억, 앞으로의 응원'], ['Thanks', '감사·응원', '맞춤 장면, 메시지, 작은 선물']];
    return /*#__PURE__*/React.createElement("section", {
      id: "objects",
      "data-screen-label": "08 Occasions",
      style: wrap
    }, /*#__PURE__*/React.createElement(SectionHeader, {
      index: "08",
      eyebrow: "Occasions",
      title: "\uC6B0\uB9AC\uC5D0\uAC8C\uB294 \uAE30\uB150\uD560 \uB0A0\uC774 \uB9CE\uC2B5\uB2C8\uB2E4."
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 56,
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fill,minmax(210px,1fr))',
        gap: 16
      }
    }, items.map(([e, t, b]) => /*#__PURE__*/React.createElement(ProductCard, {
      key: e,
      eyebrow: e,
      title: t,
      body: b,
      media: /*#__PURE__*/React.createElement(MediaPlaceholder, {
        label: e + ' 장면'
      }),
      cta: "\uAE30\uB150\uC77C \uC120\uD0DD\uD558\uAE30",
      onClick: () => onPick(t)
    }))));
  }
  function HowTo({
    onCreate
  }) {
    const [step, setStep] = React.useState(0);
    const steps = [['기념일 선택', '생일, 기념일, 합격… 받는 사람의 이름과 날을 고릅니다.'], ['준비', '편지를 쓰고, 케이크나 공간을 기본값으로 빠르게 완성합니다.'], ['링크 전달', '미리보기 후 링크 한 번으로 전합니다. 받는 사람은 가입 없이 열어요.']];
    return /*#__PURE__*/React.createElement("section", {
      id: "howto",
      "data-screen-label": "09 How to",
      style: {
        ...wrap,
        borderTop: '1px solid var(--border-hairline)'
      }
    }, /*#__PURE__*/React.createElement(SectionHeader, {
      index: "09",
      eyebrow: "How to",
      title: "\uACE0\uB974\uACE0, \uC4F0\uACE0, \uC804\uD558\uC138\uC694."
    }), /*#__PURE__*/React.createElement(StepIndicator, {
      steps: steps.map(s => s[0]),
      current: step,
      style: {
        marginTop: 56
      }
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))',
        gap: 24,
        marginTop: 24
      }
    }, steps.map(([t, b], i) => /*#__PURE__*/React.createElement("button", {
      key: t,
      onClick: () => setStep(i),
      style: {
        textAlign: 'left',
        border: 0,
        background: 'transparent',
        padding: 0,
        cursor: 'pointer',
        opacity: i === step ? 1 : .5,
        transition: 'opacity var(--dur-base)',
        fontFamily: 'inherit',
        color: 'inherit'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 20,
        fontWeight: 600
      }
    }, t), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 15,
        color: 'var(--fg-2)',
        marginTop: 8,
        lineHeight: 1.65
      }
    }, b)))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 40
      }
    }, /*#__PURE__*/React.createElement(Button, {
      variant: "accent",
      iconRight: "arrow-right",
      onClick: onCreate
    }, "\uCD95\uD558 \uB9CC\uB4E4\uAE30")));
  }
  function Continuity({
    onCreate
  }) {
    return /*#__PURE__*/React.createElement("section", {
      "data-screen-label": "10 Continuity",
      style: {
        ...wrap,
        textAlign: 'center',
        paddingBlock: 'var(--space-11)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'center',
        gap: 'clamp(16px,4vw,48px)',
        marginBottom: 48,
        flexWrap: 'wrap'
      }
    }, ['2026', '2027', '2028'].map((y, i) => /*#__PURE__*/React.createElement(DateStamp, {
      key: y,
      label: i ? 'Next' : 'This year',
      date: y + '.11.28',
      size: "lg",
      style: {
        opacity: 1 - i * .3
      }
    }))), /*#__PURE__*/React.createElement(SectionHeader, {
      align: "center",
      title: "\uC62C\uD574\uB3C4, \uADF8\uB2E4\uC74C \uD574\uC5D0\uB3C4."
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 32
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      onClick: onCreate
    }, "\uB098\uB9CC\uC758 \uC2DC\uAC04\uC744 \uB9CC\uB4E4\uAE30")));
  }
  function SiteFooter() {
    const cols = [['Objects', ['Calendar', 'Letter']], ['Experiences', ['Moment', 'Room', 'Board']], ['Guide', ['이용 방법', 'FAQ', '마이크·개인정보 안내']]];
    return /*#__PURE__*/React.createElement("footer", {
      "data-screen-label": "11 Footer",
      style: {
        background: 'var(--surface-inverse)',
        color: 'var(--paper-1)',
        padding: 'var(--space-9) clamp(20px,4vw,48px) var(--space-7)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))',
        gap: 40
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Wordmark, {
      tone: "inverse",
      size: 22
    }), /*#__PURE__*/React.createElement("p", {
      style: {
        color: 'var(--warm-gray)',
        fontSize: 14,
        marginTop: 16
      }
    }, "\uAE30\uB150\uD558\uB294 \uBC29\uC2DD\uC740 \uB2E4\uC591\uD558\uAC8C.", /*#__PURE__*/React.createElement("br", null), "\uB9C8\uC74C\uC744 \uC4F0\uB294 \uC2DC\uAC04\uC740 \uC624\uB86F\uC774.")), cols.map(([h, ls]) => /*#__PURE__*/React.createElement("div", {
      key: h
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 11,
        letterSpacing: '.08em',
        color: 'var(--warm-gray)',
        marginBottom: 14
      }
    }, h.toUpperCase()), ls.map(l => /*#__PURE__*/React.createElement("div", {
      key: l,
      style: {
        fontSize: 14,
        marginBottom: 8,
        display: 'flex',
        gap: 8,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#top",
      style: {
        color: 'var(--paper-1)',
        textDecoration: 'none'
      }
    }, l), (l === 'Room' || l === 'Board') && /*#__PURE__*/React.createElement(Badge, {
      tone: "soon",
      style: {
        color: 'var(--warm-gray)'
      }
    }, "\uC900\uBE44 \uC911")))))), /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 'var(--container-max)',
        margin: '64px auto 0',
        paddingTop: 20,
        borderTop: '1px solid rgba(245,243,237,.14)',
        fontSize: 12,
        color: 'var(--stone)',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12
      }
    }, /*#__PURE__*/React.createElement("span", null, "\xA9 2026 Human Hours"), /*#__PURE__*/React.createElement("span", null, "\uBB38\uC758 \xB7 \uC774\uC6A9 \uC548\uB0B4")));
  }
  Object.assign(window, {
    Occasions,
    HowTo,
    Continuity,
    SiteFooter
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Closing.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Experience.jsx
try { (() => {
(() => {
  const {
    Button,
    Candle,
    FlipCard,
    LetterSheet,
    SectionHeader,
    Tabs,
    MediaPlaceholder
  } = window.HumanHoursDesignSystem_479b56;
  function MomentLetter() {
    const [lit, setLit] = React.useState([true, true, true, true, true]);
    const [flipped, setFlipped] = React.useState(false);
    const [read, setRead] = React.useState(false);
    const out = lit.every(l => !l);
    React.useEffect(() => {
      if (out) {
        const t = setTimeout(() => setFlipped(true), 700);
        return () => clearTimeout(t);
      }
    }, [out]);
    const reset = () => {
      setLit([true, true, true, true, true]);
      setFlipped(false);
      setRead(false);
    };
    return /*#__PURE__*/React.createElement("section", {
      id: "moment",
      "data-screen-label": "04 Moment",
      style: {
        padding: 'var(--space-10) clamp(20px,4vw,48px)',
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(300px,1fr))',
        gap: 64,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 28
      }
    }, !flipped ? /*#__PURE__*/React.createElement(SectionHeader, {
      index: "04",
      eyebrow: "Moment",
      title: "\uC18C\uC6D0\uC744 \uBE4C\uACE0, \uD6C4\u2014.",
      body: "\uD654\uBA74 \uB108\uBA38\uC5D0\uC11C\uB3C4 \uD568\uAED8 \uBD88\uC744 \uB04C \uC218 \uC788\uB3C4\uB85D. \uCD1B\uBD88\uC744 \uB20C\uB7EC \uB04C \uC218 \uC788\uC5B4\uC694."
    }) : /*#__PURE__*/React.createElement(SectionHeader, {
      index: "05",
      eyebrow: "Letter",
      title: "\uB2F9\uC2E0\uC5D0\uAC8C \uC628 \uD3B8\uC9C0",
      body: "\uCF00\uC774\uD06C \uCE74\uB4DC\uAC00 \uB4A4\uC9D1\uD788\uBA74, \uCE5C\uAD6C\uAC00 \uC9C1\uC811 \uC4F4 \uD3B8\uC9C0\uAC00 \uB098\uD0C0\uB0A9\uB2C8\uB2E4."
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        flexWrap: 'wrap'
      }
    }, !flipped && /*#__PURE__*/React.createElement(Button, {
      variant: "accent",
      iconLeft: "wind",
      onClick: () => setLit(lit.map(() => false))
    }, "\uCD1B\uBD88 \uB044\uAE30"), flipped && !read && /*#__PURE__*/React.createElement(Button, {
      onClick: () => setRead(true)
    }, "\uD3B8\uC9C0 \uC77D\uAE30"), read && /*#__PURE__*/React.createElement(Button, {
      variant: "accent",
      iconRight: "arrow-right",
      onClick: () => location.hash = 'room'
    }, "\uACF5\uAC04 \uB458\uB7EC\uBCF4\uAE30"), (flipped || lit.some(l => !l)) && /*#__PURE__*/React.createElement(Button, {
      variant: "ghost",
      iconLeft: "rotate-ccw",
      onClick: reset
    }, "\uB2E4\uC2DC"))), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        placeItems: 'center'
      }
    }, read ? /*#__PURE__*/React.createElement(LetterSheet, {
      date: "2026.11.28",
      to: "\uC9C0\uC724\uC5D0\uAC8C,",
      from: "\u2014 \uBBFC\uC11C\uAC00",
      style: {
        width: '100%',
        maxWidth: 440,
        animation: 'hh-fade-up var(--dur-slow) var(--ease-out)'
      }
    }, '올해도 너의 생일을 함께 기억할 수 있어서 기뻐.\n작년 이맘때 우리가 나눈 이야기가 아직도 생각나.\n\n한 줄이어도, 직접 쓴 마음을 보내.') : /*#__PURE__*/React.createElement(FlipCard, {
      flipped: flipped,
      width: 380,
      height: 480,
      front: /*#__PURE__*/React.createElement("div", {
        style: {
          height: '100%',
          background: 'linear-gradient(180deg,var(--paper-0),var(--paper-2))',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          alignItems: 'center',
          paddingBottom: 48
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          display: 'flex',
          gap: 14,
          alignItems: 'flex-end',
          marginBottom: -4,
          position: 'relative',
          zIndex: 1
        }
      }, lit.map((l, i) => /*#__PURE__*/React.createElement(Candle, {
        key: i,
        lit: l,
        height: i % 2 ? 58 : 66,
        onClick: () => setLit(a => a.map((x, j) => j === i ? false : x))
      }))), /*#__PURE__*/React.createElement("div", {
        style: {
          width: '78%',
          height: 150,
          borderRadius: '8px 8px 4px 4px',
          background: 'var(--surface-sheet)',
          boxShadow: 'var(--shadow-lift)',
          display: 'grid',
          placeItems: 'center'
        }
      }, /*#__PURE__*/React.createElement("span", {
        style: {
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          letterSpacing: '.08em',
          color: 'var(--fg-3)'
        }
      }, "3D CAKE"))),
      back: /*#__PURE__*/React.createElement("div", {
        style: {
          height: '100%',
          background: '#fff',
          padding: 36,
          fontFamily: 'var(--font-letter)',
          fontSize: 17,
          lineHeight: 2
        }
      }, /*#__PURE__*/React.createElement("div", {
        style: {
          fontFamily: 'var(--font-mono)',
          fontSize: 11,
          color: 'var(--fg-3)',
          marginBottom: 16
        }
      }, "2026.11.28"), "\uC9C0\uC724\uC5D0\uAC8C,", /*#__PURE__*/React.createElement("br", null), "\uC62C\uD574\uB3C4 \uB108\uC758 \uC0DD\uC77C\uC744\u2026")
    })));
  }
  function RoomSection() {
    const [room, setRoom] = React.useState('quiet');
    const scene = room === 'quiet' ? {
      bg: 'var(--room-quiet-bg)',
      light: 'var(--room-quiet-light)',
      label: 'Quiet Room — 창가 · 테이블 · 작은 케이크 · 편지'
    } : {
      bg: 'var(--room-celebration-bg)',
      light: 'var(--room-celebration-light)',
      label: 'Celebration Room — 풍선 · 스포트라이트 · 가랜드'
    };
    return /*#__PURE__*/React.createElement("section", {
      id: "room",
      "data-screen-label": "06 Room",
      style: {
        background: 'var(--surface-inverse)',
        color: 'var(--paper-1)',
        padding: 'var(--space-10) clamp(20px,4vw,48px)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        display: 'flex',
        flexDirection: 'column',
        gap: 40
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'flex-end',
        gap: 24,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(SectionHeader, {
      index: "06",
      eyebrow: "Room",
      tone: "inverse",
      title: "\uCD95\uD558\uBC1B\uB294 \uBC29\uC2DD\uB3C4 \uC0AC\uB78C\uB9C8\uB2E4 \uB2E4\uB974\uB2C8\uAE4C."
    }), /*#__PURE__*/React.createElement(Tabs, {
      variant: "segmented",
      value: room,
      onChange: setRoom,
      items: [{
        id: 'quiet',
        label: 'Quiet'
      }, {
        id: 'celebration',
        label: 'Celebration'
      }]
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'relative',
        aspectRatio: '16 / 8',
        background: scene.bg,
        borderRadius: 'var(--radius-sheet)',
        overflow: 'hidden',
        transition: 'background var(--dur-slow) var(--ease-paper)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        position: 'absolute',
        left: '50%',
        top: '-30%',
        width: '70%',
        aspectRatio: '1',
        transform: 'translateX(-50%)',
        borderRadius: '50%',
        background: 'radial-gradient(circle, ' + scene.light + ' 0%, transparent 60%)',
        opacity: .35,
        transition: 'background var(--dur-slow)'
      }
    }), /*#__PURE__*/React.createElement(MediaPlaceholder, {
      tone: "dark",
      label: scene.label,
      style: {
        background: 'transparent'
      }
    })), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))',
        gap: 24,
        paddingTop: 24,
        borderTop: '1px solid rgba(245,243,237,.14)'
      }
    }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        letterSpacing: '.08em',
        color: 'var(--warm-gray)'
      }
    }, "07 \u2014 DISCOVERY"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 26,
        fontWeight: 600,
        letterSpacing: '-0.015em',
        marginTop: 12
      }
    }, "\uB2F9\uC2E0\uC744 \uC704\uD574 \uC900\uBE44\uD55C \uC791\uC740 \uBC1C\uACAC.")), [['오브젝트 · 힌트', '두 사람의 기억으로 만든 가벼운 발견'], ['추가 편지 · 선물', '힌트를 찾으면 선물 상자가 나타나요'], ['축하 전광판', '방을 나서는 순간 드러나는 피날레']].map(([t, b]) => /*#__PURE__*/React.createElement("div", {
      key: t
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 16,
        fontWeight: 600
      }
    }, t), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 14,
        color: 'var(--warm-gray)',
        marginTop: 6
      }
    }, b)))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Button, {
      variant: "inverse",
      iconRight: "arrow-right"
    }, "\uBBF8\uB9AC \uCCB4\uD5D8\uD558\uAE30"))));
  }
  Object.assign(window, {
    MomentLetter,
    RoomSection
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Experience.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Header.jsx
try { (() => {
(() => {
  const {
    Wordmark,
    Button
  } = window.HumanHoursDesignSystem_479b56;
  function SiteHeader({
    onCreate
  }) {
    const links = [['About', '#about'], ['Objects', '#objects'], ['Experiences', '#moment'], ['Create', '#howto']];
    return /*#__PURE__*/React.createElement("header", {
      style: {
        position: 'sticky',
        top: 0,
        zIndex: 20,
        height: 'var(--nav-height)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 clamp(20px,4vw,48px)',
        background: 'rgba(245,243,237,.82)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
        borderBottom: '1px solid var(--border-hairline)'
      }
    }, /*#__PURE__*/React.createElement("a", {
      href: "#top",
      style: {
        textDecoration: 'none'
      }
    }, /*#__PURE__*/React.createElement(Wordmark, {
      size: 18
    })), /*#__PURE__*/React.createElement("nav", {
      style: {
        display: 'flex',
        gap: 28,
        alignItems: 'center'
      }
    }, links.map(([l, h]) => /*#__PURE__*/React.createElement("a", {
      key: l,
      href: h,
      className: "hh-nav",
      style: {
        color: 'var(--fg-1)',
        textDecoration: 'none',
        fontSize: 14,
        fontWeight: 500
      }
    }, l)), /*#__PURE__*/React.createElement(Button, {
      size: "sm",
      variant: "accent",
      onClick: onCreate
    }, "\uAE30\uB150\uC77C \uB9CC\uB4E4\uAE30")));
  }
  window.SiteHeader = SiteHeader;
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/website/Hero.jsx
try { (() => {
(() => {
  const {
    Button,
    MediaPlaceholder,
    SectionHeader
  } = window.HumanHoursDesignSystem_479b56;
  function Hero({
    onTry,
    onCreate
  }) {
    return /*#__PURE__*/React.createElement("section", {
      id: "top",
      "data-screen-label": "01 Hero",
      style: {
        padding: 'clamp(56px,9vw,120px) clamp(20px,4vw,48px) 0',
        maxWidth: 'var(--container-max)',
        margin: '0 auto'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 28,
        maxWidth: 820
      }
    }, /*#__PURE__*/React.createElement("h1", {
      style: {
        margin: 0,
        fontSize: 'clamp(40px,7vw,80px)',
        lineHeight: 1.12,
        fontWeight: 600,
        letterSpacing: 'var(--tracking-display)',
        textWrap: 'balance'
      }
    }, "\uBAA8\uB4E0 \uAC8C \uC26C\uC6CC\uC9C4 \uC138\uC0C1\uC5D0\uC11C, \uBB34\uC5C7\uC774 \uADC0\uD574\uC9C8\uAE4C\uC694?"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: 0,
        fontSize: 'var(--text-lg)',
        color: 'var(--fg-2)'
      }
    }, "\uB2EC\uB825\uACFC \uD3B8\uC9C0, 3D \uACF5\uAC04\uC73C\uB85C \uC804\uD558\uB294 \uC0C8\uB85C\uC6B4 \uAE30\uB150\uC77C \uACBD\uD5D8"), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        gap: 12,
        flexWrap: 'wrap'
      }
    }, /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      variant: "secondary",
      onClick: onTry
    }, "\uBBF8\uB9AC \uCCB4\uD5D8\uD558\uAE30"), /*#__PURE__*/React.createElement(Button, {
      size: "lg",
      variant: "accent",
      iconRight: "arrow-right",
      onClick: onCreate
    }, "\uAE30\uB150\uC77C \uB9CC\uB4E4\uAE30"))), /*#__PURE__*/React.createElement("div", {
      style: {
        marginTop: 'clamp(48px,7vw,96px)',
        borderRadius: 'var(--radius-sheet)',
        overflow: 'hidden',
        boxShadow: 'var(--shadow-paper)'
      }
    }, /*#__PURE__*/React.createElement(MediaPlaceholder, {
      ratio: "16 / 8",
      label: "3D \uC815\uBB3C \u2014 \uB2EC\uB825 \xB7 \uBD09\uD22C \xB7 \uCD1B\uBD88"
    })));
  }
  function Context() {
    return /*#__PURE__*/React.createElement("section", {
      "data-screen-label": "02 Context",
      style: {
        padding: 'var(--space-11) clamp(20px,4vw,48px)',
        maxWidth: 'var(--container-max)',
        margin: '0 auto',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))',
        gap: 48,
        alignItems: 'center'
      }
    }, /*#__PURE__*/React.createElement(SectionHeader, {
      index: "02",
      eyebrow: "Context",
      size: "md",
      title: "\uCD95\uD558\uB294 \uC26C\uC6CC\uC84C\uC2B5\uB2C8\uB2E4.",
      body: "\uB9C8\uC74C\uC744 \uC4F0\uB294 \uC2DC\uAC04\uAE4C\uC9C0 \uC904\uC77C \uD544\uC694\uB294 \uC5C6\uC73C\uB2C8\uAE4C\uC694."
    }), /*#__PURE__*/React.createElement("div", {
      style: {
        display: 'flex',
        flexDirection: 'column',
        gap: 6,
        fontFamily: 'var(--font-mono)',
        fontSize: 15,
        color: 'var(--fg-3)'
      }
    }, ['2026.03.14', '2026.05.02', '2026.07.19', '2026.09.08'].map(d => /*#__PURE__*/React.createElement("span", {
      key: d,
      style: {
        opacity: .55
      }
    }, d)), /*#__PURE__*/React.createElement("span", {
      style: {
        color: 'var(--fg-1)',
        fontSize: 28,
        letterSpacing: '-0.02em',
        marginTop: 8
      }
    }, "2026.11.28 \u2014 \uD3B8\uC9C0 \uD55C \uC7A5")));
  }
  function Brand() {
    return /*#__PURE__*/React.createElement("section", {
      id: "about",
      "data-screen-label": "03 Brand",
      style: {
        padding: 'var(--space-11) clamp(20px,4vw,48px)',
        textAlign: 'center',
        borderTop: '1px solid var(--border-hairline)',
        borderBottom: '1px solid var(--border-hairline)'
      }
    }, /*#__PURE__*/React.createElement("div", {
      style: {
        fontFamily: 'var(--font-mono)',
        fontSize: 12,
        letterSpacing: '.08em',
        color: 'var(--fg-3)',
        marginBottom: 24
      }
    }, "03 \u2014 BRAND"), /*#__PURE__*/React.createElement("div", {
      style: {
        fontSize: 'clamp(44px,8vw,96px)',
        fontWeight: 600,
        letterSpacing: '-0.03em',
        lineHeight: 1
      }
    }, "Human Hours"), /*#__PURE__*/React.createElement("p", {
      style: {
        margin: '28px auto 0',
        maxWidth: '30em',
        fontSize: 'var(--text-lg)',
        color: 'var(--fg-2)'
      }
    }, "\uC0AC\uB78C\uC774 \uB4E4\uC778 \uC2DC\uAC04, \uC0AC\uB78C\uC774 \uC11C\uB85C\uC5D0\uAC8C \uB0B4\uC5B4 \uC900 \uC2DC\uAC04."), /*#__PURE__*/React.createElement("a", {
      href: "#about",
      style: {
        display: 'inline-block',
        marginTop: 20,
        fontSize: 14,
        fontWeight: 600,
        color: 'var(--fg-1)'
      }
    }, "About"));
  }
  Object.assign(window, {
    Hero,
    Context,
    Brand
  });
})();
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/website/Hero.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Icon = __ds_scope.Icon;

__ds_ns.IconButton = __ds_scope.IconButton;

__ds_ns.Logo = __ds_scope.Logo;

__ds_ns.Wordmark = __ds_scope.Wordmark;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.MediaPlaceholder = __ds_scope.MediaPlaceholder;

__ds_ns.ProductCard = __ds_scope.ProductCard;

__ds_ns.SectionHeader = __ds_scope.SectionHeader;

__ds_ns.StepIndicator = __ds_scope.StepIndicator;

__ds_ns.Tabs = __ds_scope.Tabs;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Dialog = __ds_scope.Dialog;

__ds_ns.Toast = __ds_scope.Toast;

__ds_ns.Tooltip = __ds_scope.Tooltip;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.ChoiceCard = __ds_scope.ChoiceCard;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.TextArea = __ds_scope.TextArea;

__ds_ns.TextField = __ds_scope.TextField;

__ds_ns.Candle = __ds_scope.Candle;

__ds_ns.DateStamp = __ds_scope.DateStamp;

__ds_ns.FlipCard = __ds_scope.FlipCard;

__ds_ns.LetterSheet = __ds_scope.LetterSheet;

})();
