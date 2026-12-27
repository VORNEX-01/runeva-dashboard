import Link from "next/link";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/common/shadcn/dialog";

import { useModalKeyboardScroll } from "../hooks/useModalKeyboardScroll";
import { AboutModalProps } from "../types";

export const ContributingModal = ({
  closeModal,
  returnFocusRef,
}: AboutModalProps) => {
  const { scrollRef, handleKeyDown, handleOpenAutoFocus } =
    useModalKeyboardScroll();

  return (
    <Dialog open={true} onOpenChange={(open) => !open && closeModal()}>
      <DialogContent
        className="md:max-w-130 md:w-130 1xl:w-152 1xl:max-w-152 px-5 xsm:px-5 sm:px-6 md:px-10 1xl:px-12 pr-0 xsm:pr-0 sm:pr-0 pt-0 sm:pt-0 md:pt-10 1xl:pt-12 pb-0 md:pb-10 1xl:pb-12"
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
          className="w-full h-full max-h-none md:max-h-[65vh] overflow-y-auto pl-1 pr-0 md:pr-4 [&>*]:pr-4 md:[&>*]:pr-0 pt-12 md:pt-0 focus:outline-none focus-visible:outline-none"
        >
          <DialogHeader>
            <DialogTitle className="text-primaryText text-3xl md:text-2xl 1xl:text-3xl w-full text-left mb-4">
              Project information
            </DialogTitle>
          </DialogHeader>
          <DialogDescription asChild>
            <div className="text-primaryText text-base md:text-sm 1xl:text-base w-full text-left">
              <p className="mb-4">
                RUNEVA is a product-focused dashboard experience customized by
                VORNEX. It demonstrates practical workflows for business
                operations, analytics and team management.
              </p>
              <p className="mb-4">
                This version builds on an MIT-licensed open-source foundation.
                The upstream license and attribution are retained in the project
                repository.
              </p>
              <h3 className="text-xl md:text-lg 1xl:text-xl font-semibold mt-6 mb-3">
                Project scope
              </h3>
              <ul className="list-disc list-inside mb-4 pl-3 text-primaryText">
                <li className="mb-2">
                  Responsive dashboard and analytics interface
                </li>
                <li className="mb-2">
                  Customer, order and product management views
                </li>
                <li className="mb-2">
                  Tables, charts, calendar and reusable UI components
                </li>
                <li>
                  Demo data by default; live services require API integration
                </li>
              </ul>
              <p className="mb-4">
                For project updates and other work by the developer, visit the
                <Link
                  href="https://github.com/VORNEX-01/runeva-dashboard"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-coloredLinkText hover:underline ml-1"
                >
                  RUNEVA GitHub repository
                </Link>
                .
              </p>
              <p className="mb-4">
                Third-party licensing details are documented in the repository.
              </p>
            </div>
          </DialogDescription>
        </div>
      </DialogContent>
    </Dialog>
  );
};
