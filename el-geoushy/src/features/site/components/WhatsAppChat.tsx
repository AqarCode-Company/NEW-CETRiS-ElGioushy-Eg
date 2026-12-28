"use client";

import { useState } from "react";
import { MessageCircle, X, Send } from "lucide-react";
import { getWhatsAppChatUrl } from "@/lib/whatsapp";
import type { Locale } from "@/types/site";
import { Tooltip } from "@/components/ui/Tooltip";

interface WhatsAppChatProps {
  number?: string;
  locale?: Locale;
}

export function WhatsAppChat({
  number = "+201016264326",
  locale = "ar",
}: WhatsAppChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const isAr = locale === "ar";

  const defaultMessage = isAr
    ? "مرحباً، أود الاستفسار عن منتج نيو سيترس وطلب العبوة."
    : "Hello, I would like to inquire about NEW CETRiS and place an order.";

  const chatUrl = getWhatsAppChatUrl(number, defaultMessage);

  return (
    <div className="whatsapp-widget-container fixed bottom-4 sm:bottom-6 end-4 sm:end-6 z-30 flex flex-col items-end gap-3">
      {/* WhatsApp Chat Popup Box */}
      {isOpen && (
        <div
          role="dialog"
          aria-label={isAr ? "محادثة واتساب" : "WhatsApp Chat"}
          className="whatsapp-popup w-[min(340px,calc(100vw-32px))] bg-surface rounded-2xl shadow-2xl border border-border overflow-hidden animate-[toast-in_0.25s_var(--ease-spring)_both]"
          dir={isAr ? "rtl" : "ltr"}
        >
          {/* Header */}
          <div className="bg-[#075E54] text-white p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <span className="w-10 h-10 rounded-2xl bg-white/10 text-white flex items-center justify-center font-bold text-lg border border-white/20">
                  C
                </span>
              </div>
              <div className="leading-tight">
                <h4 className="font-bold text-sm text-white">NEW CETRiS</h4>
                <p className="text-xs text-white/80">
                  {isAr ? "الجيوشي للمنظفات الصناعية" : "El-Gioushy Industrial Detergents"}
                </p>
              </div>
            </div>
            <Tooltip content={isAr ? "إغلاق نافذة المحادثة" : "Close chat"}>
              <button
                onClick={() => setIsOpen(false)}
                aria-label={isAr ? "إغلاق نافذة المحادثة" : "Close chat"}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/80 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={18} />
              </button>
            </Tooltip>
          </div>

          {/* Chat Bubble Body */}
          <div className="p-4 bg-surface-soft/60 flex flex-col gap-3 min-h-[140px] justify-center">
            <div className="bg-surface p-3.5 rounded-2xl rounded-ss-none border border-border shadow-2xs space-y-1.5 self-start max-w-[90%]">
              <p className="text-sm text-ink leading-relaxed">
                {isAr
                  ? "أهلاً بك! 👋 يسعدنا تواصلك معنا مباشرة عبر واتساب لطلب نيو سيترس أو الاستفسار عن الأسعار والعروض."
                  : "Welcome! 👋 Feel free to chat with us directly on WhatsApp for NEW CETRiS orders and inquiries."}
              </p>
              <div className="flex items-center justify-between text-sm text-muted pt-1">
                <span className="text-primary font-bold" dir="ltr">
                  {number}
                </span>
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="p-3 bg-surface border-t border-border">
            <a
              href={chatUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setIsOpen(false)}
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl button-whatsapp font-bold text-sm transition-colors duration-200"
            >
              <Send size={16} />
              <span>{isAr ? "بدء المحادثة على واتساب" : "Start WhatsApp Chat"}</span>
            </a>
          </div>
        </div>
      )}

      {/* Floating Action Button (FAB) */}
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-label={isAr ? "محادثة عبر واتساب" : "Chat on WhatsApp"}
        className="whatsapp-fab group relative flex items-center gap-2.5 button-whatsapp justify-center rounded-full size-14 sm:size-auto sm:px-5 sm:py-3 shadow-lg transition-colors duration-200 cursor-pointer"
      >
        <span className="relative flex items-center justify-center">
          <MessageCircle size={24} />
        </span>
        <span className="hidden sm:inline font-bold text-sm">
          {isOpen
            ? isAr
              ? "إغلاق"
              : "Close"
            : isAr
              ? "راسلنا على واتساب"
              : "Chat on WhatsApp"}
        </span>
      </button>
    </div>
  );
}
