import styled from "styled-components";
import { Input, Button, Checkbox, Select } from "antd";
import { ToastContainer } from "react-toastify";
export const StyledLoginEmailInput = styled(Input)`
  && {
    height: 48px;
    padding: 0 14px;
    border: 1px solid rgba(123, 116, 133, 0.25);
    border-radius: 8px;
    background: ${(props) => props.theme.colors.white};
    color: ${(props) => props.theme.colors.black};
    font-size: ${(props) => props.theme.typography.text1};
    transition: all 0.25s ease;

    &::-webkit-outer-spin-button,
    &::-webkit-inner-spin-button {
      -webkit-appearance: none !important;
      margin: 0;
    }
    &[type='number'] {
      -moz-appearance: textfield !important;
      appearance: textfield !important;
    }

    /* ----- Also handle case where InputNumber/wrapper contains a nested <input> ----- */
    input::-webkit-outer-spin-button,
    input::-webkit-inner-spin-button {
      -webkit-appearance: none !important;
      margin: 0;
    }
    input[type='number'] {
      -moz-appearance: textfield !important;
    }

    &::placeholder {
      color: ${(props) => props.theme.colors.grey.semiDark};
      font-style: italic;
      font-weight: ${(props) => props.theme.fontWeight.light};
      opacity: 0.85;
    }

    &.ant-input {
    box-shadow: none;
    border: none;
    border-bottom: 1px solid rgba(123, 116, 133, 0.3);
    border-radius: 0;
    background: ${(props) => props.theme.colors.white};
    color: ${(props) => props.theme.colors.black};
    }

    &.ant-input:hover {
      background: ${(props) => props.theme.colors.white};
      border-bottom: none;
    }

    &.ant-input:focus {
      border-color: ${(props) => props.theme.colors.blue.dark};
      box-shadow: 0 0 8px rgba(0, 123, 255, 0.25);
      outline: none;
      color: ${(props) => props.theme.colors.black} !important;
      background: ${(props) => props.theme.colors.white} !important;
    }

    :-webkit-autofill,
    :-webkit-autofill:hover,
    :-webkit-autofill:focus,
    :-webkit-autofill:active {
      -webkit-box-shadow: 0 0 0 30px ${(props) => props.theme.colors.white} inset !important;
      -webkit-text-fill-color: ${(props) => props.theme.colors.black} !important;
    }

  
  `;


export const StyledLoginPasswordInput = styled(Input.Password)`
  && {
    height: 48px;
    padding: 0 14px;
    border: 1px solid rgba(123, 116, 133, 0.25);
    border-radius: 8px;
    background: ${(props) => props.theme.colors.white};
    font-size: ${(props) => props.theme.typography.text1};
    transition: all 0.25s ease;
    

    /* Main wrapper (instead of &.ant-input) */
    &.ant-input-affix-wrapper {
      box-shadow: none;
      border: none;
      border-bottom: 1px solid rgba(123, 116, 133, 0.3);
      border-radius: 0;
      background: ${(props) => props.theme.colors.white};
      color: ${(props) => props.theme.colors.black};
      padding: 0 14px;
      height: 48px;
    }

    &.ant-input-affix-wrapper:hover {
      border-bottom: none;
      background: ${(props) => props.theme.colors.white};
    }
    
    // &.ant-input:hover{
    //   border-color: ${(props) => props.theme.colors.blue.light};
    

    // }

    // &.ant-input:focus {
    //   border-color: ${(props) => props.theme.colors.blue.dark};
    //   box-shadow: 0 0 8px rgba(0, 123, 255, 0.25);
    //   outline: none;
    // }

    &.ant-input-affix-wrapper-focused {
      border-color: ${(props) => props.theme.colors.blue.dark};
      box-shadow: 0 0 8px rgba(0, 123, 255, 0.25);
      outline: none;
      color: ${(props) => props.theme.colors.black} !important;
      background: ${(props) => props.theme.colors.white} !important;
    }

    /* Actual input text */
    .ant-input {
      background: ${(props) => props.theme.colors.white};
      color: ${(props) => props.theme.colors.black};
      font-size: ${(props) => props.theme.typography.text1};
      

      &::placeholder {
        color: ${(props) => props.theme.colors.grey.semiDark};
        font-style: italic;
        font-weight: ${(props) => props.theme.fontWeight.light};
        opacity: 0.85;
      }
    }

    /* Eye icon */
    .ant-input-suffix svg {
      color: #aaa;
      transition: color 0.3s ease;
      cursor: pointer;
      &:hover {
        color: ${(props) => props.theme.colors.blue.dark};
      }
    }

    /* Autofill fix */
    input:-webkit-autofill {
      box-shadow: 0 0 0 1000px ${(props) => props.theme.colors.white} inset;
      -webkit-text-fill-color: ${(props) => props.theme.colors.black};
      transition: background-color 5000s ease-in-out 0s;
    }
  }
`;



export const StyledLoginButton = styled(Button)`
  && {
    background: ${(props) => props.theme.colors.blue.dark};
    color: white;
    width: 100%;
    border-radius: 500px;
    margin-top: 30px;
    height:50px;
    font-weight: ${(props) => props.theme.fontWeight.bold};
    letter-spacing: 0.5px;
    transition: background 0.25s ease, transform 0.15s ease;

    &:hover {
      background: ${(props) => props.theme.colors.blue.light} !important;
      color: ${(props) => props.theme.colors.blue.dark} !important;
      transform: translateY(-1px);
      border:1px solid ${(props) => props.theme.colors.blue.dark};
    }

    &:active {
      transform: translateY(0);
    }
    &:disabled,
    &.Mui-disabled {
      background: ${(props) => props.theme.colors.white} !important;
      color: #666 !important;
      cursor: not-allowed;
      transform: none;
      border: none;
      box-shadow: none;
    }
  
  }
`;



export const StyledCheckbox = styled(Checkbox)`
  margin-top: ${(props) => props.margintop};
  color: ${(props) => props.theme.colors.black};
  font-size: ${(props) => props.theme.typography.text1};
  .terms {
    color: ${(props) => props.theme.colors.blue.dark};
    font-weight: ${(props) => props.theme.fontWeight.medium};
  }
`;

export const SendCodeButton = styled(Button)`
  position: absolute;
  right: ${(props) => (props.right ? props.right : "0")};
  border: none;
  padding: 0;
  color: ${(props) => props.theme.colors.blue.dark};
  top: ${(props) => (props?.error ? "30%" : "20%")};
  transform: ${(props) => props.isTranslate && !props.error && "translate(0, -50%)"};
`;

export const SendCodeSignUp = styled(Button)`
  position: absolute;
  right: ${(props) => (props.right ? props.right : "0")};
  border: none;
  // padding: 10px;
  color: ${(props) => props.theme.colors.blue.dark};
  top: 10%;
  transform: ${(props) => props.isTranslate && !props.error && "translate(0, -50%)"};
`;

export const StyledTableSpan = styled.span`
  color: ${(props) => {
    let color =
      Number(props.item) > 0
        ? props.theme.colors.marketUp
        : Number(props.item) < 0
          ? props.theme.colors.marketDown
          : props.theme.colors.black;
    return color;
  }};
  font-weight: ${(props) => props.theme.fontWeight.bold};
  font-size: ${(props) => props.theme.typography.text};
  line-height: ${(props) => props.theme.typography.text2};
`;

export const StyledGraphSelect = styled(Select)`
  &.ant-select > .ant-select-arrow {
    color: ${(props) => props.theme.colors.black};
  }
  &.ant-select {
    ${(props) => props.position && `position: ${props.position}`};
    ${(props) => props.top && `top: ${props.top}`};
    ${(props) => props.left && `left: ${props.left}`};
  }
  &.ant-select > .ant-select-selector {
    background: ${(props) => props.theme.colors.grey.semiLight};
    border-radius: 4px;
  }
`;

export const StyledToastContainer = styled(ToastContainer)`
  /* Your toast container styles here */
`;