function TerminalContact() {
  return (
    <div className="bg-[#101010] border border-green-500/20 rounded-2xl p-8 font-mono">

      <p className="text-green-400 mb-4">
        {">"} whoami
      </p>

      <p className="mb-8">
        PRINCE VIDYARTHI
      </p>

      <p className="text-green-400 mb-4">
        {">"} social --all
      </p>

      <div className="space-y-3 mb-8">

        <a
          href="https://github.com/PRINCE3264"
          target="_blank"
          rel="noreferrer"
          className="block text-gray-300 hover:text-green-400"
        >
          GitHub → github.com/PRINCE3264
        </a>

        <a
          href="https://www.linkedin.com/in/prince-kumar-vidyarthi-a8586a319"
          target="_blank"
          rel="noreferrer"
          className="block text-gray-300 hover:text-green-400"
        >
          LinkedIn → https://www.linkedin.com/in/prince-kumar-vidyarthi-a8586a319
        </a>

        <a
          href="mailto:adityavawhal000@gmail.com"
          className="block text-gray-300 hover:text-green-400"
        >
          Email → vidyarthiprince@gmail.com
        </a>

      </div>

      <p className="text-green-400">
        {">"} download resume
      </p>

    </div>
  );
}

export default TerminalContact;