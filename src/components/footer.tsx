import Link from "next/link";
import Image from "next/image";

export function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
      <div className="max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-center space-y-4">
          <div className="text-center">
            <p className="text-gray-600 dark:text-gray-400 text-sm">
              Made with ❤️ by Ashish
            </p>
          </div>
          {/* <div className="flex items-center space-x-2">
            <span className="text-gray-600 dark:text-gray-400 text-sm">
              Support via
            </span>
            <Link
              href="https://www.buymeacoffee.com/ashishagrawal"
              target="_blank"
              rel="noopener noreferrer"
              className="transition-transform hover:scale-105"
            >
              <Image
                src="/buy-me-coffee.png"
                alt="Buy Me a Coffee"
                width={100}
                height={33}
                className="h-6 w-auto"
              />
            </Link>
          </div> */}
        </div>
      </div>
    </footer>
  );
}
