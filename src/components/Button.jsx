/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react";

// สไตล์พื้นฐานที่ปุ่มทุกแบบใช้ร่วมกัน
const baseStyle = css`
  padding: 12px 24px;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s, color 0.2s;
`;

// สไตล์ที่แตกต่างกันในแต่ละแบบ (variant)
const variantStyles = {
  primary: css`
    background-color: #2f5fac;
    color: #ffffff;
    border: 2px solid #2f5fac;

    &:hover {
      background-color: #234781;
      border-color: #234781;
    }
  `,
  secondary: css`
    background-color: #ffffff;
    color: #2f5fac;
    border: 2px solid #2f5fac;

    &:hover {
      background-color: #e7eefa;
    }
  `,
};

function Button({ variant = "primary", children, ...props }) {
  return (
    <button css={[baseStyle, variantStyles[variant]]} {...props}>
      {children}
    </button>
  );
}

export default Button;
