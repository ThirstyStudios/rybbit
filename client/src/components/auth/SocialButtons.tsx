"use client";

import { Button } from "@/components/ui/button";
import { SiGithub } from "@icons-pack/react-simple-icons";
import { authClient } from "@/lib/auth";
import { IS_CLOUD } from "@/lib/const";
import { useExtracted } from "next-intl";
import Image from "next/image";

interface SocialButtonsProps {
  onError: (error: string) => void;
  callbackURL?: string;
  mode?: "signin" | "signup";
  className?: string;
}

export function SocialButtons({ onError, callbackURL, mode = "signin", className = "" }: SocialButtonsProps) {
  const t = useExtracted();

  const handleSocialAuth = async (provider: "google" | "github" | "twitter" | "microsoft") => {
    try {
      await authClient.signIn.social({
        provider,
        ...(callbackURL ? { callbackURL } : {}),
        // For signup flow, new users should also be redirected to the callbackURL
        ...(mode === "signup" && callbackURL ? { newUserCallbackURL: callbackURL } : {}),
      });
    } catch (error) {
      onError(String(error));
    }
  };

  const divider = (
    <div className="relative flex items-center text-xs uppercase">
      <div className="flex-1 border-t border-neutral-200 dark:border-neutral-800" />
      <span className="px-3 text-muted-foreground">{t("Or continue with email")}</span>
      <div className="flex-1 border-t border-neutral-200 dark:border-neutral-800" />
    </div>
  );

  // XBert: self-hosted sign-in with the company's Microsoft account.
  if (!IS_CLOUD) {
    return (
      <>
        <div className={`flex flex-col gap-2 ${className}`}>
          <Button type="button" onClick={() => handleSocialAuth("microsoft")} className="h-11">
            <svg width="16" height="16" viewBox="0 0 21 21" aria-hidden="true">
              <rect x="1" y="1" width="9" height="9" fill="#f25022" />
              <rect x="11" y="1" width="9" height="9" fill="#7fba00" />
              <rect x="1" y="11" width="9" height="9" fill="#00a4ef" />
              <rect x="11" y="11" width="9" height="9" fill="#ffb900" />
            </svg>
            Continue with Microsoft
          </Button>
        </div>
        {divider}
      </>
    );
  }

  return (
    <>
      <div className={`flex flex-col gap-2 ${className}`}>
        <Button type="button" onClick={() => handleSocialAuth("google")} className="h-11">
          <Image src="/crawlers/Google.svg" alt="Google" width={16} height={16} />
          {t("Continue with Google")}
        </Button>
        <Button type="button" onClick={() => handleSocialAuth("github")} className="h-11">
          <SiGithub />
          {t("Continue with GitHub")}
        </Button>
      </div>
      {divider}
    </>
  );
}
