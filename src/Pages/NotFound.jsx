import { Link } from "react-router"
const NotFound = () => {
  return (
  <>
    <section className="min-h-[78vh] flex items-center justify-center bg-gray-50 px-6 border-2">  
      
        <div className="text-center">
             <h1 className="text-8xl font-extrabold text-blue-600">
                 404
              </h1>

                <h2 className="text-4xl font-bold mt-4">
                     Oops! Page Not Found 
                  </h2>
          
                    <p className="text-gray-500 mt-4 max-w-md mx-auto">
                        The page you are looking for doesn't exist
                              or has been moved.
                      </p>

                      <Link 
                          to={"/"}
                      className="inline-block mt-8 bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition">
                          Back To Home
                      </Link>
        </div>
    </section>
  </>
  )
}

export default NotFound