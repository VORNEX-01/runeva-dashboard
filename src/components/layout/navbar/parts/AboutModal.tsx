import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/common/shadcn/dialog";

import { useModalKeyboardScroll } from "../hooks/useModalKeyboardScroll";
import { AboutModalProps } from "../types";

export const AboutModal = ({ closeModal, returnFocusRef }: AboutModalProps) => {
  const { scrollRef, handleKeyDown, handleOpenAutoFocus } =
    useModalKeyboardScroll();

  return (
    <Dialog open={true} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent
        className="md:w-130 1xl:w-152 px-5 xsm:px-5 sm:px-6 md:px-10 1xl:px-12 pr-0 xsm:pr-0 sm:pr-0 pt-0 sm:pt-0 md:pt-10 1xl:pt-12 pb-0 md:pb-10 1xl:pb-12"
        onOpenAutoFocus={handleOpenAutoFocus}
        onCloseAutoFocus={(e) => {
          if (returnFocusRef?.current) {
            e.preventDefault();
            returnFocusRef.current.focus();
          }
        }}
        onKeyDown={handleKeyDown}
      >
        <div
          ref={scrollRef}
          tabIndex={-1}
          className="w-full h-full max-h-none md:max-h-[65vh] overflow-y-auto pl-1 pr-0 md:pr-4 [&>*]:pr-4 md:[&>*]:pr-0 pt-12 md:pt-0 focus:outline-none focus-visible:outline-none will-change-[scroll-position]"
        >
          <DialogHeader>
            <DialogTitle className="text-primaryText text-3xl md:text-2xl 1xl:text-3xl w-full text-left mb-4">
              About RUNEVA
            </DialogTitle>
          </DialogHeader>

          <DialogDescription asChild>
            <div className="text-primaryText text-base md:text-sm 1xl:text-base w-full text-left">
              <p className="mb-4 text-base md:text-sm 1xl:text-base">
                RUNEVA is a business operations workspace built to give teams a
                clear view of performance, customers, orders, products and
                day-to-day activity from one place.
              </p>
              <p className="mb-4 text-base md:text-sm 1xl:text-base">
                The interface brings analytics, operational tables, team
                management and reusable workflows into one consistent
                experience.
              </p>
            </div>
          </DialogDescription>

          <div className="mt-5 rounded-xl border border-mainBorder p-4">
            <p className="text-primaryText font-semibold mb-2">
              Standalone demo
            </p>
            <p className="text-secondaryText text-sm leading-relaxed">
              This preview uses sample data. Connect a production API and
              authentication provider to enable live business data and
              persistent user access.
            </p>
          </div>

          <div className="text-primaryText text-base md:text-sm 1xl:text-base w-full text-left mt-6">
            <p className="text-left w-full text-xl md:text-lg 1xl:text-xl mb-3">
              Technology
            </p>
            <ul className="list-disc list-inside pl-3 mb-5 space-y-1">
              <li>React 19 and Next.js 16</li>
              <li>TypeScript and Tailwind CSS</li>
              <li>Shadcn UI and Radix UI</li>
              <li>Recharts and TanStack Table</li>
              <li>Zustand and next-intl</li>
              <li>Better Auth integration</li>
              <li>Vitest and React Testing Library</li>
            </ul>
          </div>

          <div className="flex items-center gap-3 mt-6 mb-6 pt-5 border-t border-mainBorder">
            <span className="text-primaryText text-sm font-medium">
              Product identity by RUNEVA · Customized by VORNEX
            </span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
