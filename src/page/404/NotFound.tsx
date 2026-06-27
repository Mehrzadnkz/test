import ICON from "@/assets/images/404.svg";
import { t } from "@/assets/functions/language";
import { Link } from "react-router-dom";
export default function Not_Found() {
  const Logo =
    ICON ||
    "https://user-images.githubusercontent.com/43953425/166269493-acd08ccb-4df3-4474-95c7-ad1034d3c070.svg";
  return (
    <>
      <div className="h-screen w-screen bg-neutral-200 dark:bg-neutral-800 flex items-center">
        <div className="container flex flex-col md:flex-row items-center justify-between px-5 text-neutral-800 dark:text-neutral-200">
          <div className="w-full lg:w-1/2 mx-8">
            <div className="text-7xl text-green-600 dark:text-green-400 font-dark font-extrabold mb-8">
              {" "}
              404
            </div>
            <p className="text-2xl md:text-3xl font-light leading-normal mb-8">
              {t("404.paragraph")}
            </p>

            <Link to="/">
              <button className="px-5 inline py-3 text-sm font-medium leading-5 cursor-pointer shadow-2xl text-neutral-800 dark:text-neutral-200 transition-all duration-400 border border-transparent rounded-lg focus:outline-none bg-green-600 active:bg-red-600 hover:bg-red-700">
                {t("404.button")}
              </button>
            </Link>
          </div>
          <div className="w-full lg:flex lg:justify-end lg:w-1/2 mx-5 my-12">
            <img src={Logo} alt="Page not found" />
          </div>
        </div>
      </div>
    </>
  );
}
