import { Link, useRouteError } from "react-router";

const ErrorPage = () => {
  const error = useRouteError();
  console.error(error);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-base-100 px-4">
      <div className="text-center max-w-lg">
        <div className="mb-8">
          <h1 className="text-[150px] leading-none font-black text-gray-200">404</h1>
        </div>
        <h2 className="text-4xl font-bold text-gray-800 mb-4">Lost in the Library!</h2>
        <p className="text-lg text-gray-500 mb-8 font-medium">
          Oops! The page you are looking for does not exist. It might have been moved or deleted.
        </p>
        <Link 
          to="/" 
          className="btn bg-[#23BE0A] hover:bg-green-600 text-white font-bold px-8 py-3 rounded-full shadow-md transition-transform hover:scale-105"
        >
          Go Back Home
        </Link>
      </div>
    </div>
  );
};

export default ErrorPage;
