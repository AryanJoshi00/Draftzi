import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const TITLES = {
  "/": "Draftzi - Legal documents from a few questions",
  "/signup": "Get started",
  "/dashboard": "Dashboard",
  "/client-vault": "Client Vault",
  "/documents-overview": "Documents",
  "/compliance-calendar": "Compliance Calendar",
  "/notifications": "Notifications",
  "/profile-settings": "Profile Settings",
  "/upgrade-plan": "Upgrade Plan",
  "/account-settings": "Account Settings",
  "/help": "Help",
  "/drafting": "Draft a document",
  "/features": "Features",
  "/pricing": "Pricing",
  "/about": "About",
  "/contact": "Contact",
};

// New pages start at the top and get their own browser-tab title
export default function RouteEffects() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    const title = TITLES[pathname] || "Page not found";
    document.title = title.startsWith("Draftzi") ? title : `${title} | Draftzi`;
  }, [pathname]);
  return null;
}
