import type {ButtonHTMLAttributes} from 'react';

interface YnnyButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  variant?: 'primary' | 'secondary' | 'white';
}

export function YnnyButton({
  label,
  variant = 'primary',
  className = '',
  type = 'button',
  ...rest
}: YnnyButtonProps) {
  const styles =
    variant === 'primary'
      ? {
          btn: 'bg-[#3C391C] text-white hover:bg-black',
          circle: '#FFFFFF',
          arrow: '#3C391C',
        }
      : variant === 'secondary'
        ? {
            btn: 'bg-[#E8E3BE] text-[#3C391C] hover:bg-[#FFFBDE]',
            circle: '#3C391C',
            arrow: '#FFFFFF',
          }
        : {
            btn: 'bg-white text-[#3C391C] hover:bg-[#FFFBDE]',
            circle: '#3C391C',
            arrow: '#FFFFFF',
          };

  return (
    <button
      type={type}
      className={`group inline-flex min-h-[44px] items-center justify-between gap-4 rounded-[30px] py-[3px] pl-[24px] pr-[3px] text-[15px] font-normal leading-[20px] whitespace-nowrap shrink-0 transition-all duration-150 active:scale-[0.98] cursor-pointer sm:pl-[30px] sm:text-[16px] ${styles.btn} ${className}`}
      {...rest}
    >
      <span>{label}</span>
      <svg
        width="37"
        height="37"
        viewBox="0 0 37 37"
        fill="none"
        aria-hidden="true"
        className="shrink-0 transition-transform duration-200 group-hover:translate-x-0.5"
      >
        <circle cx="18.5" cy="18.5" r="18.5" fill={styles.circle} />
        <path
          d="M20.6667 23C20.6667 22.576 21.0637 21.9429 21.4656 21.4114C21.9824 20.7257 22.5999 20.1274 23.3078 19.6709C23.8387 19.3286 24.4822 19 25 19M25 19C24.4822 19 23.8381 18.6714 23.3078 18.3291C22.5999 17.872 21.9824 17.2737 21.4656 16.5891C21.0637 16.0571 20.6667 15.4229 20.6667 15M25 19L12 19"
          stroke={styles.arrow}
          strokeWidth="1.2"
        />
      </svg>
    </button>
  );
}
