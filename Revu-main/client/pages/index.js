import Link from 'next/link';

export default function Home({ keycloak }) {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-8">Welcome to REVU</h1>
        <p className="text-xl mb-8">Your media review and management platform</p>
        
        {keycloak?.authenticated ? (
          <div className="space-y-4">
            <p className="text-lg">Hello, {keycloak.tokenParsed?.preferred_username}!</p>
            <div className="flex justify-center space-x-4">
              <Link href="/media" className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded">
                View Media
              </Link>
              <Link href="/upload" className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded">
                Upload Files
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <p className="text-lg mb-4">Please login to access the platform</p>
            <button
              onClick={() => keycloak.login()}
              className="bg-blue-500 hover:bg-blue-600 text-white px-6 py-2 rounded"
            >
              Login
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
