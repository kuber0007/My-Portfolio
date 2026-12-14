import { portfolioData } from '../data';

export function Footer() {
  const { footer } = portfolioData;

  return (
    <footer className="bg-navy border-t border-outline/20 py-gutter-lg md:py-gutter-xl">
      <div className="mx-auto px-gutter-md md:px-gutter-lg flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-gutter-xs sm:gap-gutter-md max-w-[1120px]">
        <p className="font-label text-label-md text-on-navy-muted">
          {footer.left}
        </p>
        <p className="font-label text-label-md text-on-navy-muted">
          {footer.right}
        </p>
      </div>
    </footer>
  );
}
