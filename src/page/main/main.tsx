import { t } from "@/assets/functions/language";
import { Button } from "@/components/ui/button";
import { useCheckToken } from "@/utils/account";
import { Link } from "react-router-dom";

export default function Main() {
  const Login = useCheckToken();
  console.log(Login);

  return (
    <>
      <main className="w-full h-dvh flex flex-col gap-5 justify-center items-center m-auto bg-neutral-200 dark:bg-neutral-800 sm:text-sm">
        <h1 className="lg:text-2xl font-bold text-blue-600 dark:text-sky-500">
          {t("landing.ghost.text1")}
        </h1>
        <div className={Login === "ghost" ? "flex" : "hidden"}>
          <h1 className="lg:text-lg sm:text-xs font-bold">
            {t("landing.ghost.text2")}
          </h1>
        </div>
        <Link to={Login === "ghost" ? "/login" : "/dashboard"}>
          <Button className="p-5 rounded-lg">
            {Login === "ghost"
              ? t("landing.ghost.button")
              : t("landing.user.button")}
          </Button>
        </Link>
      </main>
    </>
  );
}
