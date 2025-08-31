// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="text-center py-4 mt-12 border-t text-gray-600 dark:text-gray-400">
      © {new Date().getFullYear()} My Portfolio. All rights reserved.
    </footer>
  );
}
