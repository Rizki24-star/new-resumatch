import type { IconProps } from "@/types/icon";

const DocumentIcon = ({ size = 24, ...props }: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Document Icon</title>
      <path d="M6.66637 22.7679H17.3335C19.4129 22.7679 20.4475 21.7131 20.4475 19.6239V10.5034H13.1751C11.8894 10.5034 11.2868 9.89058 11.2868 8.60486V1.23215H6.66637C4.59723 1.23215 3.55237 2.29672 3.55237 4.38643V19.6239C3.55237 21.723 4.59723 22.7679 6.66637 22.7679ZM13.2055 9.12729H20.3369C20.2667 8.71543 19.9752 8.31343 19.5034 7.82143L13.9585 2.18658C13.4965 1.70443 13.0748 1.413 12.6527 1.34229V8.58515C12.6527 8.94643 12.8438 9.12729 13.2055 9.12729Z" />
    </svg>
  );
};

export default DocumentIcon;
