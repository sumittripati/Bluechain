import { Modal } from "antd";
import styled from "styled-components";

export const StyledBindContainer = styled(Modal)`
  .ant-modal-body > .bind-title {
    margin: 22px 0;
    font-weight: ${(props) => props.theme.fontWeight.bold};
    font-size: ${(props) => props.theme.typography.subTitle1};
    line-height: ${(props) => props.theme.typography.subTitle3};
    color: ${(props) => props.theme.colors.black};
  }
  .ant-modal-content {
    background: ${(props) => props.theme.colors.white};
  }
  .ant-steps .ant-steps-item .ant-steps-item-icon span {
    color: ${(props) => props.theme.colors.black};
  }
  .ant-form-item-control-input-content input {
    color: ${(props) => props.theme.colors.black};
  }
  .ant-modal-content .ant-modal-close .ant-modal-close-x .anticon svg {
    fill: ${(props) => props.theme.colors.black};
  }
  .ant-form-item-control-input-content input::placeholder {
    color: ${(props) => props.theme.colors.grey.semiDark};
  }
  .ant-modal-body > .bind-totp-disclaimer {
    margin-bottom: 11px;
    font-weight: ${(props) => props.theme.fontWeight.semiLight};
    font-size: ${(props) => props.theme.typography.text};
    line-height: ${(props) => props.theme.typography.text1};
    color: ${(props) => props.theme.colors.marketDown};
    background: ${(props) => props.theme.colors.white};
  }
  & .stepper > .ant-steps-item > .ant-steps-item-container {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  &
    .stepper
    > .ant-steps-item
    > .ant-steps-item-container
    > .ant-steps-item-content
    > .ant-steps-item-title {
    font-weight: ${(props) => props.theme.fontWeight.semiLight};
    font-size: ${(props) => props.theme.typography.text};
    line-height: ${(props) => props.theme.typography.text1};
    color: ${(props) => props.theme.colors.black};
  }
`;

export const StepperContent = styled.div`
  margin-top: 40px;
  text-align: left;
  &
    > .ant-form
    > .ant-form-item
    > .ant-row
    > .ant-col
    > .ant-form-item-control-input
    > .ant-form-item-control-input-content
    > input {
    background: ${(props) => props.theme.colors.white} !important;
  }

  & > .instructions {
    display: flex;
    margin: 16px 0;
    flex-direction: column;
    font-weight: ${(props) => props.theme.fontWeight.semiLight};
    font-size: ${(props) => props.theme.typography.text1};
    line-height: ${(props) => props.theme.typography.text2};
    color: ${(props) => props.theme.colors.black};
    gap: 16px;
    align-items: center;
    justify-content: center;
  }
  & > .note {
    text-align: left;
    font-weight: ${(props) => props.theme.fontWeight.semiLight};
    font-size: ${(props) => props.theme.typography.text};
    line-height: 150%;
    color: ${(props) => props.theme.colors.grey.semiDark};
    margin-bottom: 16px;
  }
  & > .toggle-totp-input {
    font-weight: ${(props) => props.theme.fontWeight.semiLight};
    font-size: ${(props) => props.theme.typography.text};
    line-height: ${(props) => props.theme.typography.text2};
    text-align: right;
    cursor: pointer;
    span {
      color: ${(props) => props.theme.colors.black};
    }
    button {
      padding-left: 10px;
      box-shadow: none;
      border: none;
    }
    button > span {
      color: ${(props) => props.theme.colors.blue.dark};
    }
  }
  & > input {
    border: none;
    background: ${(props) => props.theme.colors.blue.light};
    color: ${(props) => props.theme.colors.black};
  }
  & img {
    margin-bottom: 20px;
  }
  & > form > .phone-input {
    display: flex;
    gap: 8px;
    input {
      border: none;
      background: ${(props) => props.theme.colors.blue.light};
    }
  }

  & > .success {
    text-align: center;
    margin-bottom: 50px;
    font-weight: ${(props) => props.theme.fontWeight.bold};
    font-size: ${(props) => props.theme.typography.text1};
    line-height: ${(props) => props.theme.typography.text2};
    color: ${(props) => props.theme.colors.blue.dark};
  }
  & .verification-input-container {
    position: relative;
    input {
      border: none;
      background: ${(props) => props.theme.colors.blue.light};
    }
    .timer-disabled {
      position: absolute;
      top: 50%;
      transform: translate(0, -50%);
      right: 10px;
      font-weight: ${(props) => props.theme.fontWeight.semiLight};
      font-size: ${(props) => props.theme.typography.text};
      line-height: ${(props) => props.theme.typography.text1};
      color: ${(props) => props.theme.colors.grey.dark};
    }
  }
  & button.stepper-next-btn.ant-btn {
    background: ${(props) => props.theme.colors.blue.dark};
    color: white;
    width: 100%;
    border-radius: 500px;
    margin-top: 30px;
    height: 50px;
    font-weight: ${(props) => props.theme.fontWeight.bold};
    letter-spacing: 0.5px;
    transition: background 0.25s ease, transform 0.15s ease;

    &:hover {
      background: ${(props) => props.theme.colors.blue.light};
      transform: translateY(-1px);
    }

    &:active {
      transform: translateY(0);
    }
    
    
  }
`;
