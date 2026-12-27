import { whatsappHref } from "@/data/content";

/**
 * Floating WhatsApp click-to-chat launcher, fixed to the bottom-right corner of every page
 * like a conventional live-chat button. Mounted once in the root layout.
 */
export function WhatsAppWidget() {
  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with Skoorite on WhatsApp"
      data-whatsapp-widget
      className="group fixed bottom-5 right-5 z-40 inline-flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_14px_30px_-10px_rgb(18_140_70_/_0.65),0_4px_10px_-4px_rgb(26_16_34_/_0.35)] transition-[transform,background-color] duration-200 hover:scale-105 hover:bg-[#1EBE5D] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-forest motion-reduce:transition-none sm:bottom-6 sm:right-6"
    >
      <svg viewBox="0 0 32 32" className="size-7" fill="currentColor" aria-hidden="true" focusable="false">
        <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.46 1.71 6.4L3.2 28.8l6.56-1.68a12.76 12.76 0 0 0 6.24 1.6h.005c7.058 0 12.795-5.74 12.795-12.8 0-3.42-1.33-6.634-3.748-9.05A12.72 12.72 0 0 0 16.004 3.2Zm0 23.36h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-3.893.997 1.04-3.795-.253-.39a10.6 10.6 0 0 1-1.626-5.662c0-5.862 4.77-10.63 10.633-10.63 2.84 0 5.508 1.107 7.515 3.116a10.56 10.56 0 0 1 3.11 7.52c-.003 5.862-4.772 10.554-10.63 10.554Zm5.83-7.963c-.32-.16-1.89-.933-2.183-1.04-.293-.106-.506-.16-.72.16-.213.32-.826 1.04-1.013 1.253-.186.213-.373.24-.693.08-.32-.16-1.35-.497-2.572-1.586-.95-.848-1.592-1.895-1.778-2.215-.187-.32-.02-.493.14-.652.144-.143.32-.373.48-.56.16-.186.213-.32.32-.533.107-.213.053-.4-.027-.56-.08-.16-.72-1.734-.986-2.374-.26-.623-.523-.538-.72-.548l-.613-.01a1.18 1.18 0 0 0-.853.4c-.293.32-1.12 1.093-1.12 2.667s1.147 3.093 1.307 3.306c.16.213 2.256 3.444 5.466 4.83.764.33 1.36.527 1.825.674.767.244 1.465.21 2.017.127.615-.092 1.89-.773 2.157-1.52.266-.746.266-1.386.186-1.52-.08-.133-.293-.213-.613-.373Z" />
      </svg>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-paper opacity-0 shadow-lg transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100 sm:block"
      >
        Chat on WhatsApp
      </span>
    </a>
  );
}
