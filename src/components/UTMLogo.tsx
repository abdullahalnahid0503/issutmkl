import issLogo from '@/assets/iss-utmkl-logo.png';

export const UTMLogo = ({ className = '' }: { className?: string }) => (
  <div className={`flex items-center ${className}`}>
    <img 
      src={issLogo} 
      alt="ISS UTMKL Logo" 
      className="h-12 md:h-14 w-auto"
    />
  </div>
);

export default UTMLogo;
