function Header() {
  return (
    <header className="pt-5">
      <div className="flex flex-col items-center">
        <h1
          className="
            text-4xl
            font-black
            text-center
            leading-tight
          "
        >
          <span className="bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            SQL Assistant
          </span>
        </h1>
      </div>
    </header>
  );
}

export default Header;