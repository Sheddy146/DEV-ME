

const Header = () => {
  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="shrink-0 flex items-center">
            <h1 className="text-2xl font-bold text-indigo-600">DevMee</h1>
          </div>
          <div className="flex items-center">
            <a
              href="#"
              className="text-gray-800 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
            >
              Home
            </a>
            <a
              href="#"
              className="text-gray-800 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
            >
              Profiles
            </a>
            <a
              href="#"
              className="text-gray-800 hover:text-indigo-600 px-3 py-2 rounded-md text-sm font-medium"
            >
              About
            </a>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Header
