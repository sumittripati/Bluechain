import { useEffect } from "react";

export const GeetestCaptcha = ({ captchaConfig }) => {
  useEffect(() => {
    
    window.initGeetest4(captchaConfig.config, captchaConfig.handler);
  }, [captchaConfig]);
  return <div id="geetest-captcha" className="captcha"></div>;
};
