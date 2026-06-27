function Login() {
  return (
    <>
      <div className="border-2 rounded-2xl w-dvw h-dvh border-red-500 flex justify-center items-center">
        <div
          id="Sign-In"
          className="border-2 border-sky-600 w-3/4 h-3/5 md:w-3/4 md:h-1/2 lg:w-3/5 lg:h-3/4 rounded-3xl flex flex-row"
        >
          <div className="lg:flex hidden">
            <img src="" alt="" />
          </div>
          <div className=""></div>
          {/* SM:W-3/4,h-3/5; MD:w-3/4 With Picture,h-1/2; lg:w-3/5 With Picture,h-3/4 */}
        </div>
        <div
          id="Sign-Up"
          className="border-2 border-purple-600 w-2/3 h-3/4 rounded-3xl hidden"
        ></div>
      </div>
    </>
  );
}
export default Login;
