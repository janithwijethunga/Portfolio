import { useEffect } from "react";
import { createPortal } from "react-dom";
import { MdClose } from "react-icons/md";

const EducationModal = ({ isOpen, onClose, item }) => {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  if (!isOpen || !item) return null;

  // Identification helpers
  const isPCC = item.school?.includes("Poramadulla");
  const isSLIIT = item.school?.includes("SLIIT");

  // Shown directly on the page body, so scroll effects can't move it
  return createPortal(
    <div
      className="fixed inset-0 z-[10000] flex items-center justify-center p-3 sm:p-4 bg-black/70 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={item.school}
        className="relative flex max-h-[calc(100dvh-24px)] w-full max-w-5xl flex-col rounded-2xl border border-neutral-800 bg-neutral-900 shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full bg-black/50 hover:bg-black/70 transition-colors border border-white/10"
        >
          <MdClose className="w-5 h-5 text-white" />
        </button>

        {/* Header Image Section */}
        <div className="relative h-32 w-full shrink-0 sm:h-36">
          <img
            src={item.image}
            alt={item.school}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-neutral-900 via-neutral-900/40 to-transparent" />

          <div className="absolute bottom-3 left-4 right-14 flex items-end gap-3 sm:bottom-6 sm:left-8 sm:right-16 sm:gap-5">
            <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-neutral-900 p-1.5 sm:h-20 sm:w-20 sm:rounded-2xl sm:p-2 shadow-xl border border-neutral-800">
              <img
                src={item.logo}
                alt="logo"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="mb-1 min-w-0">
              <h2 className="text-base font-bold leading-tight tracking-tight text-white sm:text-2xl lg:text-3xl">
                {item.school}
              </h2>
              <p className="text-sm font-medium tracking-wide text-blue-400 sm:text-base">
                {item.program}
              </p>
            </div>
          </div>
        </div>

        {/* Scrollable Content Area */}
        <div
          data-lenis-prevent
          className="custom-scrollbar min-h-0 flex-1 overflow-y-auto overscroll-contain p-4 sm:p-5"
        >
          {/* --- PORAMADULLA CENTRAL COLLEGE SECTION --- */}
          {isPCC && (
            <div className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* A/L Subjects */}
                <div>
                  <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em] mb-4">
                    A/L Subjects
                  </h3>
                  <ul className="grid grid-cols-1 gap-3">
                    {item.subjects?.map((sub, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-3 text-neutral-300"
                      >
                        <span className="h-2 w-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]" />
                        {sub}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Extracurriculars */}
                <div>
                  <h3 className="text-xs font-bold text-neutral-500 uppercase tracking-[0.2em] mb-4">
                    Extracurriculars
                  </h3>
                  <ul className="grid grid-cols-2 gap-2">
                    {item.activities?.map((act, i) => (
                      <li
                        key={i}
                        className="flex items-center gap-2 text-sm text-neutral-400"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                        {act}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-5 border-t border-neutral-800">
                <p className="text-neutral-400 leading-relaxed">
                  {item.detail}
                </p>
              </div>
            </div>
          )}

          {/* --- SLIIT SECTION --- */}
          {isSLIIT && (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {item.curriculum?.map((yearData, idx) => (
                  <div
                    key={idx}
                    className="p-4 rounded-xl border border-neutral-800 bg-neutral-800/30"
                  >
                    <h4 className="text-blue-400 font-bold text-xs uppercase mb-3 tracking-wider">
                      {yearData.year}
                    </h4>
                    <ul className="space-y-1">
                      {yearData.modules.map((mod, i) => (
                        <li
                          key={i}
                          className="text-[13px] text-neutral-400 flex items-start gap-2"
                        >
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-neutral-400" />
                          {mod}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
              <div className="pt-5 border-t border-neutral-800">
                <p className="text-neutral-300 text-sm">{item.detail}</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>,
    document.body,
  );
};

export default EducationModal;
