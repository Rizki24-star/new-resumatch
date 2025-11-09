import type { IconProps } from "@/types/icon";

const NotificationIcon = ({ size = 24, ...props }: IconProps) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 40"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <title>Notification Icon</title>
      <path d="M0 34V30H4V16C4 13.2333 4.83333 10.7753 6.5 8.62601C8.16667 6.47667 10.3333 5.068 13 4.4V3C13 2.16667 13.292 1.45867 13.876 0.876004C14.46 0.293338 15.168 0.00133788 16 4.54546e-06C16.832 -0.00132879 17.5407 0.290671 18.126 0.876004C18.7113 1.46134 19.0027 2.16934 19 3V4.4C21.6667 5.06667 23.8333 6.47534 25.5 8.62601C27.1667 10.7767 28 13.2347 28 16V30H32V34H0ZM16 40C14.9 40 13.9587 39.6087 13.176 38.826C12.3933 38.0433 12.0013 37.1013 12 36H20C20 37.1 19.6087 38.042 18.826 38.826C18.0433 39.61 17.1013 40.0013 16 40Z" />
    </svg>
  );
};

export default NotificationIcon;
