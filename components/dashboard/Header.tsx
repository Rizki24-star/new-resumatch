"use client";
import NotificationIcon from "@/components/icons/NotificationIcon";

const Header = () => {
  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-col">
        <h1 className="font-bold text-2xl">👋 Welcome Rizki</h1>
        <p className="text-lg text-secondary">What do you want to analyze today?</p>
      </div>
      <div className="flex items-center gap-4">
        <button
          type="button"
          className="relative text-secondary cursor-pointer"
          onClick={() => alert("Not implemented yet")}
        >
          <NotificationIcon size={32} />
          <div className="absolute bottom-0 right-0 w-[12px] h-[12px] bg-primary-light border-2 border-white rounded-full"></div>
        </button>
        <div className="w-[48px] h-[48px] rounded-full bg-primary flex items-center justify-center"></div>
      </div>
    </div>
  );
};
export default Header;
