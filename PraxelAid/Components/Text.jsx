import React from "react";
import { useLanguage } from "./LanguageSwitcher";

export default function Text({ en, ta, className = "", ...props }) {
  const { language } = useLanguage();
  
  const text = language === 'tamil' ? ta : en;
  
  return (
    <span className={className} {...props}>
      {text}
    </span>
  );
}