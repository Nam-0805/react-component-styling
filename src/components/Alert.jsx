/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

// ไอคอนแบบเส้น (outline) ของแต่ละแบบ
const iconProps = {
  width: 20,
  height: 20,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

function ErrorIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 16s1.5-2 4-2 4 2 4 2" />
      <line x1="9" y1="9" x2="9.01" y2="9" />
      <line x1="15" y1="9" x2="15.01" y2="9" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg {...iconProps}>
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="10" />
      <line x1="12" y1="8" x2="12" y2="12" />
      <line x1="12" y1="16" x2="12.01" y2="16" />
    </svg>
  );
}

function SuccessIcon() {
  return (
    <svg {...iconProps}>
      <circle cx="12" cy="12" r="10" />
      <path d="M8 12.5l2.5 2.5L16 9.5" />
    </svg>
  );
}

// สีพื้นหลัง + ไอคอนของแต่ละแบบ
const variants = {
  error: { bg: "#f8c4c2", Icon: ErrorIcon },
  warning: { bg: "#f8d0b8", Icon: WarningIcon },
  info: { bg: "#f5e6c0", Icon: InfoIcon },
  success: { bg: "#c6f2c6", Icon: SuccessIcon },
};

function Alert({ variant = "info", children }) {
  const { bg, Icon } = variants[variant];

  return (
    <div
      role="alert"
      css={css`
        display: flex;
        align-items: center;
        gap: 16px;
        width: 100%;
        max-width: 600px;
        margin: 12px auto;
        padding: 20px 16px;
        border-radius: 6px;
        background-color: ${bg};
        color: #333333;
        font-size: 16px;
        font-weight: 700;
        text-align: left;
        box-shadow: 0 1px 4px rgba(0, 0, 0, 0.12);
        box-sizing: border-box;
      `}
    >
      <Icon />
      <span>{children}</span>
    </div>
  );
}

export default Alert;
