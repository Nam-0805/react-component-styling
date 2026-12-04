/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

// ไอคอนของแต่ละแบบ (ถ้า Export SVG จาก Figma มาแล้ว สามารถ import ไฟล์มาแทนได้)
function SuccessIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="M7 12.5l3 3 7-7" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="M12 11v6" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="7.5" r="1.25" fill="#fff" />
    </svg>
  );
}

function WarningIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <path d="M12 2.5L22.5 21H1.5L12 2.5z" fill="currentColor" />
      <path d="M12 9v5" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="17.5" r="1.25" fill="#fff" />
    </svg>
  );
}

function ErrorIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="10" fill="currentColor" />
      <path d="M8.5 8.5l7 7M15.5 8.5l-7 7" stroke="#fff" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

// ข้อมูลของแต่ละแบบ: สี + ไอคอน + หัวข้อเริ่มต้น
const variants = {
  success: { color: "#1e7b3c", bg: "#e6f6ec", Icon: SuccessIcon, title: "Success" },
  info: { color: "#2f5fac", bg: "#e7eefa", Icon: InfoIcon, title: "Info" },
  warning: { color: "#b26a00", bg: "#fff4e0", Icon: WarningIcon, title: "Warning" },
  error: { color: "#c0262d", bg: "#fdeaea", Icon: ErrorIcon, title: "Error" },
};

function Alert({ variant = "info", title, children }) {
  const { color, bg, Icon, title: defaultTitle } = variants[variant];

  return (
    <div
      role="alert"
      css={css`
        display: flex;
        align-items: flex-start;
        gap: 12px;
        width: 100%;
        max-width: 480px;
        margin: 12px auto;
        padding: 16px;
        border-radius: 8px;
        border-left: 6px solid ${color};
        background-color: ${bg};
        color: ${color};
        text-align: left;
        box-sizing: border-box;
      `}
    >
      <Icon />
      <div>
        <h4
          css={css`
            margin: 0 0 4px;
            font-size: 16px;
          `}
        >
          {title ?? defaultTitle}
        </h4>
        <p
          css={css`
            margin: 0;
            color: #333333;
            font-size: 14px;
          `}
        >
          {children}
        </p>
      </div>
    </div>
  );
}

export default Alert;
