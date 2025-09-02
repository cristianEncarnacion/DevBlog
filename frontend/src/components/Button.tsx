import React from 'react';
import { ButtonComponent } from './ui/buttonComponent';

type ButtonCustomVariant = 'blue' | 'white' | 'orange'| null;
type ButtonVariant="link" | "default" | "destructive" | "outline" | "secondary" | "ghost" | null | undefined
type ButtonSize= "default" | "sm" | "lg" | "icon" | null | undefined;

type Props = {
  onClick?: () => void;
  customVariant?: ButtonCustomVariant;
  icons?: React.ReactNode;
  className?: string;
  children:React.ReactNode;
  variant?:ButtonVariant;
  size?:ButtonSize;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const buttons = {
  blue: "bg-slate-900 hover:bg-slate-800 text-white shadow-lg",
  white: "bg-white hover:bg-gray-100 text-black shadow-lg",
  orange: "bg-orange-600 hover:bg-orange-700 text-white shadow-xl"
};

const Button= ({
  onClick,
  customVariant = null,
  icons,
  className = '',
  children,
  variant,
  size="default",
  ...rest
} : Props) => {
  return (
    <ButtonComponent
    size={size}
    variant={variant}
      className={`${customVariant && buttons[customVariant]} ${className}`} 
      onClick={onClick}
      style={{cursor:"pointer"}}
      {...rest}
    >
      {icons}
      {children}
    </ButtonComponent>
  );
};

export default Button;