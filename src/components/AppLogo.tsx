import PostifyLogo from "@/assets/logo/postify-logo-512.png";

interface AppLogoProps {
  onlyLogo?: boolean;
}

const AppLogo = ({ onlyLogo = false }: AppLogoProps) => (
  <div className="flex items-center gap-2">
    <img src={PostifyLogo} alt="Postify" className="h-10 w-10 rounded-2xl" />
    {onlyLogo && (
      <span className="text-xl font-semibold tracking-tight">Postify</span>
    )}
  </div>
);

export default AppLogo;
